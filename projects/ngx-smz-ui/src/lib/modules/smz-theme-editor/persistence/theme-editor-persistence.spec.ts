import '@angular/compiler';
import { describe, expect, it } from 'vitest';
import { SmzThemeEditorDraft } from '../theme-editor.models';
import { SmzThemeEditorStorageLike, smzCreateDraftStorage, smzThemeEditorDraftKey } from './theme-editor-draft-storage';
import { SmzThemeFileHandle, smzSaveThemeDraft, smzThemeApplyCommand, smzThemeFileAccessSupported } from './theme-editor-file-writer';

const DRAFT: SmzThemeEditorDraft = { overrides: { 'radius.control': { light: '0', dark: '0' } }, density: 'compact' };
const NOW = (): Date => new Date('2026-03-10T12:00:00Z');

function memoryStorage(initial: Record<string, string> = {}): SmzThemeEditorStorageLike & { data: Record<string, string> } {
  const data = { ...initial };

  return {
    data,
    getItem: (key) => data[key] ?? null,
    setItem: (key, value): void => {
      data[key] = value;
    },
    removeItem: (key): void => {
      delete data[key];
    },
  };
}

const throwing: SmzThemeEditorStorageLike = {
  getItem: () => {
    throw new Error('blocked');
  },
  setItem: () => {
    throw new Error('quota');
  },
  removeItem: () => {
    throw new Error('blocked');
  },
};

describe('theme editor draft storage', () => {
  const key = smzThemeEditorDraftKey('demos');

  it('uses a versioned key', () => {
    expect(key).toBe('smz-theme-editor:draft:v1:demos');
  });

  it('writes and reads the draft back', () => {
    const memory = memoryStorage();
    const storage = smzCreateDraftStorage(key, memory, NOW);
    expect(storage.read()).toBeNull();
    expect(storage.write(DRAFT)).toBe(true);
    expect(storage.read()).toEqual({ version: 1, savedAt: '2026-03-10T12:00:00.000Z', draft: DRAFT, saved: false });
    expect(storage.write(DRAFT, true)).toBe(true);
    expect(storage.read()?.saved).toBe(true);
  });

  it('clears the key for an empty draft', () => {
    const memory = memoryStorage();
    const storage = smzCreateDraftStorage(key, memory, NOW);
    storage.write(DRAFT);
    storage.write({ overrides: {} });
    expect(memory.data).toEqual({});
  });

  it('ignores corrupt, outdated and foreign values', () => {
    const read = (value: string): unknown => smzCreateDraftStorage(key, memoryStorage({ [key]: value }), NOW).read();
    expect(read('{ not json')).toBeNull();
    expect(read('null')).toBeNull();
    expect(read('"text"')).toBeNull();
    expect(read(JSON.stringify({ version: 0, draft: DRAFT }))).toBeNull();
    expect(read(JSON.stringify({ version: 1 }))).toBeNull();
    expect(read(JSON.stringify({ version: 1, draft: { overrides: 'x' } }))).toBeNull();
    expect(read(JSON.stringify({ version: 1, draft: { overrides: { 'radius.control': { light: 7, dark: {} } } } }))).toBeNull();
  });

  it('drops stored tokens that are no longer in the catalog', () => {
    const stored = JSON.stringify({ version: 1, savedAt: 'x', draft: { overrides: { 'gone.token': { light: '1px' }, 'radius.control': { light: '0' } } } });
    expect(smzCreateDraftStorage(key, memoryStorage({ [key]: stored }), NOW).read()?.draft).toEqual({ overrides: { 'radius.control': { light: '0' } } });
  });

  it('tolerates a blocked or missing storage', () => {
    for (const storage of [smzCreateDraftStorage(key, throwing, NOW), smzCreateDraftStorage(key, null, NOW)]) {
      expect(storage.read()).toBeNull();
      expect(storage.write(DRAFT)).toBe(false);
      expect(() => storage.clear()).not.toThrow();
    }
  });
});

describe('theme editor file writer', () => {
  const SOURCE = 'export const appTheme = defineSmzTheme({\n  name: \'app\',\n});\n';

  function fakeHandle(source: string, failWrite?: string): SmzThemeFileHandle & { written: string | null } {
    const handle = {
      name: 'app.theme.ts',
      written: null as string | null,
      getFile: (): Promise<{ text(): Promise<string> }> => Promise.resolve({ text: () => Promise.resolve(source) }),
      createWritable: (): Promise<{ write(data: string): Promise<void>; close(): Promise<void> }> => (failWrite != null
        ? Promise.reject(Object.assign(new Error('no'), { name: failWrite }))
        : Promise.resolve({
          write: (data: string) => {
            handle.written = data;

            return Promise.resolve();
          },
          close: () => Promise.resolve(),
        })),
    };

    return handle;
  }

  it('builds the CLI command', () => {
    expect(smzThemeApplyCommand()).toBe('npx smz-theme apply tema.json src/app/app.theme.ts');
    expect(smzThemeApplyCommand('src/my app/app.theme.ts')).toBe('npx smz-theme apply tema.json "src/my app/app.theme.ts"');
  });

  it('falls back to the CLI when the browser has no file access', async () => {
    expect(smzThemeFileAccessSupported({})).toBe(false);
    const result = await smzSaveThemeDraft({ draft: DRAFT, host: {}, themeFile: 'src/theme.ts' });
    expect(result).toMatchObject({ status: 'unsupported', fallback: { command: 'npx smz-theme apply tema.json src/theme.ts', jsonFileName: 'tema.json' } });
    expect(result.status === 'unsupported' && JSON.parse(result.fallback.json)).toEqual({ overrides: { 'radius.control': '0' }, density: 'compact' });
  });

  it('writes the theme file through the picked handle', async () => {
    const handle = fakeHandle(SOURCE);
    const result = await smzSaveThemeDraft({ draft: DRAFT, host: { showOpenFilePicker: () => Promise.resolve([handle]) } });
    expect(result).toMatchObject({ status: 'written', fileName: 'app.theme.ts' });
    expect(handle.written).toBe('export const appTheme = defineSmzTheme({\n  name: \'app\',\n  semantic: {\n    radius: {\n      control: \'0\',\n    },\n  },\n  density: \'compact\',\n});\n');
  });

  it('reuses a handle without opening the picker', async () => {
    const handle = fakeHandle(SOURCE);
    expect((await smzSaveThemeDraft({ draft: DRAFT, handle, host: {} })).status).toBe('written');
  });

  it('reports cancel, denial, refusal and failure as statuses', async () => {
    const reject = (name: string) => (): Promise<never> => Promise.reject(Object.assign(new Error(name), { name }));
    expect((await smzSaveThemeDraft({ draft: DRAFT, host: { showOpenFilePicker: reject('AbortError') } })).status).toBe('cancelled');
    expect((await smzSaveThemeDraft({ draft: DRAFT, host: { showOpenFilePicker: reject('NotAllowedError') } })).status).toBe('denied');
    expect((await smzSaveThemeDraft({ draft: DRAFT, host: { showOpenFilePicker: reject('TypeError') } })).status).toBe('failed');
    expect((await smzSaveThemeDraft({ draft: DRAFT, handle: fakeHandle(SOURCE, 'NotAllowedError'), host: {} })).status).toBe('denied');
    const refused = fakeHandle('export const x = 1;');
    expect(await smzSaveThemeDraft({ draft: DRAFT, handle: refused, host: {} })).toMatchObject({ status: 'refused', fileName: 'app.theme.ts' });
    expect(refused.written).toBeNull();
  });
});
