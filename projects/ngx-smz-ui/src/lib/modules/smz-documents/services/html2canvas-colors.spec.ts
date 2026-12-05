import '@angular/compiler';
import { describe, expect, it, vi } from 'vitest';
import {
  smzNormalizeColorsForHtml2Canvas,
  smzParseSrgbColorFunction,
  smzToHtml2CanvasColors,
  smzWithHtml2CanvasColorFix,
} from './html2canvas-colors';

describe('html2canvas colour normalization', () => {
  it('converts color(srgb …) as reported for color-mix() utilities', () => {
    expect(smzParseSrgbColorFunction('color(srgb 1 1 1)')).toBe('rgb(255, 255, 255)');
    expect(smzParseSrgbColorFunction('color(srgb 0.266667 0.25098 0.235294)')).toBe('rgb(68, 64, 60)');
    expect(smzParseSrgbColorFunction('color(srgb 0 0.5 1 / 0.25)')).toBe('rgba(0, 128, 255, 0.25)');
    expect(smzParseSrgbColorFunction('color(srgb 100% 0% 50%)')).toBe('rgb(255, 0, 128)');
    expect(smzParseSrgbColorFunction('color(display-p3 1 0 0)')).toBeNull();
  });

  it('replaces colour functions inside shadows and gradients and leaves supported values alone', () => {
    expect(smzToHtml2CanvasColors('color(srgb 0 0 0 / 0.1) 0px 1px 2px 0px, rgb(1, 2, 3) 0px 0px 0px 1px'))
      .toBe('rgba(0, 0, 0, 0.1) 0px 1px 2px 0px, rgb(1, 2, 3) 0px 0px 0px 1px');
    expect(smzToHtml2CanvasColors('linear-gradient(color(srgb 1 0 0), color(srgb 0 0 1))'))
      .toBe('linear-gradient(rgb(255, 0, 0), rgb(0, 0, 255))');
    expect(smzToHtml2CanvasColors('rgb(10, 20, 30)')).toBe('rgb(10, 20, 30)');
    expect(smzToHtml2CanvasColors('none')).toBe('none');
  });

  it('uses the resolver for other functions and keeps the value when it cannot convert', () => {
    const resolve = vi.fn((color: string) => (color.startsWith('oklch') ? [12, 34, 56, 1] as [number, number, number, number] : null));
    expect(smzToHtml2CanvasColors('oklch(0.6 0.1 200)', resolve)).toBe('rgb(12, 34, 56)');
    expect(smzToHtml2CanvasColors('lab(50 0 0)', resolve)).toBe('lab(50 0 0)');
  });

  it('writes the converted colours as inline !important declarations on the clone', () => {
    const root = document.createElement('div');
    const child = document.createElement('span');
    root.appendChild(child);
    document.body.appendChild(root);

    const computed: Record<string, string> = { 'background-color': 'color(srgb 1 1 1)', color: 'rgb(1, 2, 3)' };
    const spy = vi.spyOn(window, 'getComputedStyle').mockImplementation(
      () => ({ getPropertyValue: (property: string) => computed[property] ?? '' }) as unknown as CSSStyleDeclaration,
    );

    smzNormalizeColorsForHtml2Canvas(root, () => null);
    spy.mockRestore();

    expect(child.style.getPropertyValue('background-color')).toBe('rgb(255, 255, 255)');
    expect(child.style.getPropertyPriority('background-color')).toBe('important');
    expect(child.style.getPropertyValue('color')).toBe('');
    expect(document.body.style.getPropertyValue('background-color')).toBe('rgb(255, 255, 255)');

    root.remove();
    document.body.removeAttribute('style');
  });

  it('chains the onclone the app passed', () => {
    const previous = vi.fn();
    const clone = document.implementation.createHTMLDocument('clone');
    const element = clone.createElement('div');
    smzWithHtml2CanvasColorFix(previous)(clone, element);
    expect(previous).toHaveBeenCalledWith(clone, element);
  });

  it('puts the cloned document in light mode before the app onclone runs (smarza/ng-smz#138)', () => {
    const clone = document.implementation.createHTMLDocument('clone');
    clone.documentElement.classList.add('app-dark', 'dark', 'keep');
    clone.documentElement.setAttribute('data-smz-mode', 'dark');
    let seen: { classes: string; mode: string | null; scheme: string } | null = null;
    const previous = vi.fn((doc: Document) => {
      seen = { classes: doc.documentElement.className, mode: doc.documentElement.getAttribute('data-smz-mode'), scheme: doc.documentElement.style.getPropertyValue('color-scheme') };
    });

    smzWithHtml2CanvasColorFix(previous)(clone, clone.body);

    expect(seen).toEqual({ classes: 'keep', mode: 'light', scheme: 'light' });
    expect(document.documentElement.getAttribute('data-smz-mode')).toBeNull();
  });
});
