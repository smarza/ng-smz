import { DOCUMENT } from '@angular/common';
import { Directive, ElementRef, OnDestroy, effect, inject, input } from '@angular/core';
import { SmzDensity, SmzThemeMode } from './catalog/token.models';
import { defineSmzTheme } from './engine/define';
import { SmzTheme, SmzThemeDefinition } from './engine/theme.models';
import { smzThemeToCss } from './engine/to-css';
import { SMZ_THEME_SCOPE_ATTRIBUTE } from './theme-scope';

let nextScopeId = 0;

/**
 * Aplica um tema, ou uma sobrescrita parcial, a um contêiner e a tudo dentro dele, inclusive aos overlays
 * (select, menu, diálogo, tooltip) abertos a partir dele.
 *
 * ```html
 * <section [smzTheme]="{ semantic: { radius: { control: '0' } } }" smzThemeMode="dark">…</section>
 * ```
 */
@Directive({
  selector: '[smzTheme]',
  host: {
    '[attr.data-smz-theme-scope]': 'scopeId',
    '[attr.data-smz-mode]': 'smzThemeMode() ?? null',
    '[attr.data-smz-density]': 'density()',
  },
})
export class SmzThemeDirective implements OnDestroy {
  /** Tema pronto (`defineSmzTheme`) ou definição parcial, aplicada sobre o preset padrão. */
  public readonly smzTheme = input.required<SmzTheme | SmzThemeDefinition | null | undefined>();
  /** Força o modo dentro do escopo, independentemente do modo do app. */
  public readonly smzThemeMode = input<SmzThemeMode | null | undefined>(undefined);
  public readonly smzThemeDensity = input<SmzDensity | null | undefined>(undefined);

  protected readonly scopeId = `smz-scope-${(nextScopeId += 1)}`;

  private readonly document = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private style: HTMLStyleElement | null = null;
  private resolved: SmzTheme | null = null;

  constructor() {
    effect(() => {
      const value = this.smzTheme();
      this.resolved = value == null ? null : 'overrides' in value ? value : defineSmzTheme(value);
      const css = this.resolved == null ? '' : smzThemeToCss(this.resolved, { scope: `[${SMZ_THEME_SCOPE_ATTRIBUTE}="${this.scopeId}"]` });
      this.styleElement().textContent = css;
    });
  }

  public ngOnDestroy(): void {
    this.style?.remove();
  }

  protected density(): string | null {
    const density = this.smzThemeDensity() ?? this.resolved?.density ?? 'normal';

    return density === 'normal' ? null : density;
  }

  private styleElement(): HTMLStyleElement {
    if (this.style == null) {
      this.style = this.document.createElement('style');
      this.style.setAttribute('data-smz-theme-scope-style', this.scopeId);
      this.document.head.appendChild(this.style);
    }

    return this.style;
  }
}
