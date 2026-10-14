import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SMZ_SOLID_TONE, SmzSeverity } from '../core/severity';
import { smzCx } from '../core/variants';

/** Etiqueta de status. Substitui o `p-tag` do PrimeNG. */
@Component({
  selector: 'smz-tag',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'classes()' },
  template: `
    @if (icon()) {
      <i [class]="icon()" aria-hidden="true"></i>
    }
    {{ value() }}<ng-content />
  `,
})
export class SmzTagComponent {
  public readonly value = input<string | number | null | undefined>('');
  public readonly severity = input<SmzSeverity>('primary');
  public readonly icon = input<string | null | undefined>('');
  public readonly rounded = input(false);

  protected readonly classes = computed(() =>
    smzCx(
      'inline-flex items-center gap-1 px-2 py-0.5 font-ui text-ui-xs font-medium',
      this.rounded() ? 'rounded-full' : 'rounded-control',
      SMZ_SOLID_TONE[this.severity()],
    ),
  );
}
