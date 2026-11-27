import { Directive, ElementRef, OnDestroy, Renderer2, effect, inject, input } from '@angular/core';
import { SmzLegacySeverity, SmzSeverity, smzNormalizeSeverity } from '../core/severity';
import { smzComponentDefaults } from '../theme/component-defaults';

/** Fundo e texto do badge por severidade. Strings literais para o Tailwind encontrar no scan. */
const BADGE_TONE: Record<SmzSeverity, string> = {
  primary: 'bg-ui-badge-primary text-ui-badge-primary',
  secondary: 'bg-ui-badge-secondary text-ui-badge-secondary',
  success: 'bg-ui-badge-success text-ui-badge-success',
  warning: 'bg-ui-badge-warning text-ui-badge-warning',
  danger: 'bg-ui-badge-danger text-ui-badge-danger',
};

/**
 * Badge sobreposto a um elemento (canto superior direito). Substitui o `pBadge` do PrimeNG.
 *
 * <i class="fa-solid fa-bell" smzBadge [value]="count"></i>
 */
@Directive({
  selector: '[smzBadge]',
  host: { class: 'relative inline-block' },
})
export class SmzBadgeDirective implements OnDestroy {
  public readonly value = input<string | number | null | undefined>('');
  public readonly severity = input<SmzSeverity | SmzLegacySeverity | null | undefined>(undefined);

  private readonly defaults = smzComponentDefaults<{ severity: SmzSeverity | SmzLegacySeverity }>('badge', { severity: 'primary' });

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private badge?: HTMLElement;

  constructor() {
    effect(() => {
      const value = this.value();
      if (value === '' || value === null || value === undefined) {
        this.removeBadge();
        return;
      }

      if (!this.badge) {
        this.badge = this.renderer.createElement('span') as HTMLElement;
        this.badge.setAttribute('data-smz-part', 'overlay');
        this.renderer.appendChild(this.host.nativeElement, this.badge);
      }
      this.badge.className =
        'absolute -right-2 -top-2 inline-flex h-ui-badge-overlay min-w-ui-badge-overlay-min items-center justify-center ' +
        'rounded-ui-badge px-ui-badge-overlay-x font-ui text-ui-badge-size font-ui-badge ' +
        BADGE_TONE[smzNormalizeSeverity(this.severity() ?? this.defaults.severity)];
      this.badge.textContent = String(value);
    });
  }

  public ngOnDestroy(): void {
    this.removeBadge();
  }

  private removeBadge(): void {
    if (!this.badge) return;
    this.renderer.removeChild(this.host.nativeElement, this.badge);
    this.badge = undefined;
  }
}
