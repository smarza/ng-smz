import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SMZ_SOLID_TONE, SmzLegacySeverity, SmzSeverity, smzNormalizeSeverity } from '../core/severity';
import { smzCx } from '../core/variants';

/** Contador/etiqueta pequena. Substitui o `p-badge` do PrimeNG. */
@Component({
  selector: 'ui-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'classes()' },
  template: '{{ value() }}<ng-content />',
})
export class SmzBadgeComponent {
  public readonly value = input<string | number | null | undefined>('');
  public readonly severity = input<SmzSeverity | SmzLegacySeverity | null | undefined>('primary');

  protected readonly classes = computed(() =>
    smzCx(
      'inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 font-ui text-ui-xs font-medium',
      SMZ_SOLID_TONE[smzNormalizeSeverity(this.severity())],
    ),
  );
}
