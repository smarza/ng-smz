// O tsconfig dos specs só carrega os tipos do vitest; estes testes leem arquivos do pacote.
/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SMZ_TOKENS, smzFindToken } from '../catalog/catalog';
import { SMZ_LEGACY_CHANNELS_PREFIX, SMZ_LEGACY_SELECTORS, SMZ_LEGACY_VARIABLES } from '../generated/migration-map';

interface MigrationMap {
  variables: Record<string, { token: string; kind: 'alias' | 'fixed' | 'channels'; note?: string }>;
  selectors: { selector: string; match: string[]; property: string; tokens: string[]; note: string }[];
  utilityColors: Record<string, string>;
  utilities: Record<string, string>;
}

const kit = join(__dirname, '..', '..', '..', '..');
const map = JSON.parse(readFileSync(join(kit, 'tokens', 'migration-map.json'), 'utf8')) as MigrationMap;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const tailwind = require(join(kit, 'tokens', 'tailwind-tokens.cjs')) as { colors: Record<string, string> };

describe('tokens/migration-map.json', () => {
  it('só aponta para tokens que existem no catálogo', () => {
    const paths = [...Object.values(map.variables).map((item) => item.token), ...map.selectors.flatMap((item) => item.tokens)];
    expect(paths.filter((path) => smzFindToken(path) == null)).toEqual([]);
  });

  it('cobre todos os aliases em canais do catálogo', () => {
    const channels = SMZ_TOKENS.filter((item) => item.$legacyChannels != null).map((item) => [item.$legacyChannels, item.path]);
    expect(Object.entries(map.variables).filter(([, item]) => item.kind === 'channels').map(([name, item]) => [name, item.token])).toEqual(channels);
    expect(Object.entries(map.variables).every(([name, item]) => (item.kind === 'channels') === name.startsWith(SMZ_LEGACY_CHANNELS_PREFIX))).toBe(true);
  });

  it('descreve cada seletor por inteiro e sem repetição', () => {
    for (const item of map.selectors) {
      expect(item.selector, JSON.stringify(item)).toBeTruthy();
      expect(item.match.length, item.selector).toBeGreaterThan(0);
      expect(item.tokens.length, item.selector).toBeGreaterThan(0);
      expect(item.note, item.selector).toBeTruthy();
    }
    const keys = map.selectors.map((item) => `${item.match.join(' ')}|${item.property}`);
    expect(keys.filter((key, index) => keys.indexOf(key) !== index)).toEqual([]);
  });

  it('só sugere utilitários que o preset Tailwind do kit gera', () => {
    expect(Object.values(map.utilityColors).filter((name) => !(name in tailwind.colors))).toEqual([]);
    for (const [legacy, next] of Object.entries(map.utilities)) {
      const prefix = legacy.slice(0, legacy.indexOf('-'));
      expect(next, legacy).toBe(`${prefix}-${map.utilityColors[legacy.slice(prefix.length + 1)]}`);
    }
  });

  it('está espelhado em generated/migration-map.ts (edite os dois juntos)', () => {
    expect(SMZ_LEGACY_VARIABLES).toEqual(Object.fromEntries(Object.entries(map.variables).map(([name, item]) => [name, item.token])));
    expect(SMZ_LEGACY_SELECTORS).toEqual(map.selectors.map((item) => ({ match: item.match, property: item.property, tokens: item.tokens })));
  });
});
