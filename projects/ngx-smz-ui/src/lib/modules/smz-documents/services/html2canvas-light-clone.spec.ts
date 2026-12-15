import '@angular/compiler';
import html2canvas from 'html2canvas';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { smzWithHtml2CanvasLightClone } from './html2canvas-colors';

const DARK = 'rgb(245, 245, 244)';
const LIGHT = 'rgb(68, 64, 60)';

/**
 * Goes through the real html2canvas up to `onclone` (jsdom has no canvas, so the rendering after it is not exercised;
 * `e2e/documents/document-pdf-dark.spec.ts` covers the whole export in the browser).
 */
describe('html2canvas clone in light mode (smarza/ng-smz#175)', () => {
  const root = document.documentElement;
  let sheet: HTMLStyleElement;
  let paper: HTMLElement;

  beforeEach(() => {
    sheet = document.createElement('style');
    sheet.textContent = `smz-document-table, smz-document-table td { color: ${LIGHT}; } `
      + `:root.app-dark smz-document-table, :root.app-dark smz-document-table td { color: ${DARK}; }`;
    document.head.appendChild(sheet);
    paper = document.createElement('div');
    paper.innerHTML = '<smz-document-table><table><tbody><tr><td>cell</td></tr></tbody></table></smz-document-table>';
    document.body.appendChild(paper);
    root.className = 'app-dark keep';
    root.setAttribute('data-smz-mode', 'dark');
    root.style.setProperty('color-scheme', 'dark');
  });

  afterEach(() => {
    sheet.remove();
    paper.remove();
    document.querySelectorAll('iframe').forEach((frame) => frame.remove());
    root.removeAttribute('class');
    root.removeAttribute('data-smz-mode');
    root.removeAttribute('style');
  });

  const expectDarkPage = (): void => {
    expect(root.className).toBe('app-dark keep');
    expect(root.getAttribute('data-smz-mode')).toBe('dark');
    expect(root.style.getPropertyValue('color-scheme')).toBe('dark');
    expect(document.querySelectorAll('style')).toHaveLength(1);
  };

  /** Runs html2canvas until `onclone` and returns the colour of the cloned cell. */
  const clonedCellColor = (options: object, afterCall: () => void = () => undefined): Promise<string> =>
    new Promise((resolve, reject) => {
      const onclone = (clone: Document): never => {
        resolve((clone.querySelector('td') as HTMLElement).style.color);
        throw new Error('stop before rendering');
      };
      html2canvas(paper, { ...options, logging: false, onclone }).catch(reject);
      afterCall();
    });

  it('html2canvas alone writes the dark colours inline under a custom element', async () => {
    expect(await clonedCellColor({})).toBe(DARK);
  });

  it('copies the light colours and gives the page its mode back before the next task', async () => {
    let restored: Promise<void> | undefined;
    const color = await clonedCellColor(smzWithHtml2CanvasLightClone({}), () => {
      restored = Promise.resolve().then(expectDarkPage);
    });
    await restored;
    expect(color).toBe(LIGHT);
    expectDarkPage();
  });

  it('gives the page its mode back when the clone fails', async () => {
    const failing = smzWithHtml2CanvasLightClone({ ignoreElements: () => { throw new Error('clone failed'); } });
    await expect(html2canvas(paper, { ...failing, logging: false })).rejects.toThrow('clone failed');
    expectDarkPage();
  });

  it('keeps the options and the ignoreElements of the app', () => {
    const ignoreElements = vi.fn((element: Element) => element.tagName === 'TABLE');
    const options = smzWithHtml2CanvasLightClone({ scale: 2, ignoreElements });
    expect(options.scale).toBe(2);
    expect(options.ignoreElements(paper)).toBe(false);
    expect(options.ignoreElements(paper.querySelector('table') as Element)).toBe(true);
    expect(ignoreElements).toHaveBeenCalledTimes(2);
  });

  it('does not touch a page that is already light', () => {
    root.className = 'keep';
    root.removeAttribute('data-smz-mode');
    smzWithHtml2CanvasLightClone({}).ignoreElements(paper);
    expect(root.getAttribute('data-smz-mode')).toBeNull();
    expect(document.querySelectorAll('style')).toHaveLength(1);
  });
});
