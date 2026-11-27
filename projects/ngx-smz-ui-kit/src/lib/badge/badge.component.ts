import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SmzLegacySeverity, SmzSeverity, smzNormalizeSeverity } from '../core/severity';
import { smzCx } from '../core/variants';
import { smzComponentDefaults } from '../theme/component-defaults';

/** Fundo e texto do badge por severidade. Strings literais para o Tailwind encontrar no scan. */
const BADGE_TONE: Record<SmzSeverity, string> = {
  primary: 'bg-ui-badge-primary text-ui-badge-primary',
  secondary: 'bg-ui-badge-secondary text-ui-badge-secondary',
  success: 'bg-ui-badge-success text-ui-badge-success',
  warning: 'bg-ui-badge-warning text-ui-badge-warning',
  danger: 'bg-ui-badge-danger text-ui-badge-danger',
};

/** Contador/etiqueta pequena. Substitui o `p-badge` do PrimeNG. */
@Component({
  selector: 'ui-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'classes()' },
  template: '{{ value() }}<ng-content />',
})
export class SmzBadgeComponent {
  public readonly value = input<string | number | null | undefined>('');
  public readonly severity = input<SmzSeverity | SmzLegacySeverity | null | undefined>(undefined);

  private readonly defaults = smzComponentDefaults<{ severity: SmzSeverity | SmzLegacySeverity }>('badge', { severity: 'primary' });

  protected readonly classes = computed(() =>
    smzCx(
      'inline-flex h-ui-badge min-w-ui-badge-min items-center justify-center rounded-ui-badge px-ui-badge-x font-ui text-ui-badge-size font-ui-badge',
      BADGE_TONE[smzNormalizeSeverity(this.severity() ?? this.defaults.severity)],
    ),
  );
}
