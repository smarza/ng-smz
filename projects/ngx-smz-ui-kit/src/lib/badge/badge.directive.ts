import { Directive, ElementRef, OnDestroy, Renderer2, effect, inject, input } from '@angular/core';
import { SMZ_SOLID_TONE, SmzLegacySeverity, SmzSeverity, smzNormalizeSeverity } from '../core/severity';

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
  public readonly severity = input<SmzSeverity | SmzLegacySeverity | null | undefined>('primary');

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
        this.renderer.appendChild(this.host.nativeElement, this.badge);
      }
      this.badge.className =
        'absolute -right-2 -top-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 font-ui text-ui-xs font-medium ' +
        SMZ_SOLID_TONE[smzNormalizeSeverity(this.severity())];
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
