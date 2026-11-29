import '@angular/compiler';
import { describe, expect, it } from 'vitest';
import { SmzThemeEditorInspectorNode, smzThemeEditorComponentLabel, smzThemeEditorFindPart, smzThemeEditorInspect } from './theme-editor-inspector';

/** Builds a DOM chain from the outermost element to the innermost and returns the innermost. */
function chain(...html: string[]): Element {
  let parent: Element = document.createElement('div');
  for (const markup of html) {
    const holder = document.createElement('div');
    holder.innerHTML = markup;
    const child = holder.firstElementChild as Element;
    parent.appendChild(child);
    parent = child;
  }

  return parent;
}

describe('theme editor inspector', () => {
  it('finds the nearest data-smz-part', () => {
    const inner = chain('<ui-select></ui-select>', '<li data-smz-part="option"></li>', '<span></span>');
    expect(smzThemeEditorFindPart(inner)?.getAttribute('data-smz-part')).toBe('option');
    expect(smzThemeEditorFindPart(chain('<div></div>'))).toBeNull();
    expect(smzThemeEditorInspect(chain('<div></div>'))).toBeNull();
  });

  it('resolves a part of a kit component to its tokens', () => {
    const result = smzThemeEditorInspect(chain('<ui-select></ui-select>', '<li data-smz-part="option"></li>', '<span></span>'));
    expect(result?.component).toBe('select');
    expect(result?.part).toBe('option');
    expect(result?.matchedPart).toBe(true);
    expect(result?.groups.map((group) => group.prefix)).toEqual(['select.option']);
    expect(result?.count).toBeGreaterThan(0);
    for (const item of result?.groups[0].tokens ?? []) expect(item.path.startsWith('select.option.')).toBe(true);
  });

  it('reads the component from a directive attribute and lists it whole for a part without tokens', () => {
    const result = smzThemeEditorInspect(chain('<button smzButton smzTooltip="x" data-smz-part="no-such-part"></button>'));
    expect(result?.component).toBe('button');
    expect(result?.matchedPart).toBe(false);
    expect(result?.groups.length).toBeGreaterThan(1);
    expect(result?.groups.every((group) => group.prefix === 'button' || group.prefix.startsWith('button.'))).toBe(true);
  });

  it('prefers the component that has tokens of the part', () => {
    const result = smzThemeEditorInspect(chain('<ui-drawer></ui-drawer>', '<button smzButton data-smz-part="close"></button>'));
    expect(result?.scope).toBe('drawer');
    expect(result?.groups.map((group) => group.prefix)).toEqual(['drawer.close']);
  });

  it('treats root as the whole component', () => {
    const result = smzThemeEditorInspect(chain('<ui-card data-smz-part="root"></ui-card>'));
    expect(result?.component).toBe('card');
    expect(result?.matchedPart).toBe(true);
    expect(result?.groups[0].prefix).toBe('card');
  });

  it('maps the layout shell elements to the layout group', () => {
    const result = smzThemeEditorInspect(chain('<app-topbar></app-topbar>', '<div data-smz-part="root"></div>'));
    expect(result?.component).toBe('layout');
    expect(result?.scope).toBe('layout.topbar');
    expect(result?.groups.every((group) => group.prefix.startsWith('layout.topbar'))).toBe(true);
  });

  it('ignores native elements and unknown components', () => {
    expect(smzThemeEditorInspect(chain('<form></form>', '<button data-smz-part="cell"></button>'))).toBeNull();
    const fake: SmzThemeEditorInspectorNode = { tagName: 'X-UNKNOWN', parentElement: null, getAttribute: (name) => (name === 'data-smz-part' ? 'root' : null), getAttributeNames: () => ['data-smz-part'] };
    expect(smzThemeEditorInspect(fake)).toBeNull();
  });

  it('labels a group in kebab-case', () => {
    expect(smzThemeEditorComponentLabel('datePicker')).toBe('date-picker');
  });
});
