import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SmzLegacySeverity, SmzSeverity, smzNormalizeSeverity } from '../core/severity';
import { smzCx } from '../core/variants';
import { smzComponentDefaults } from '../theme/component-defaults';

/** Fundo e texto da tag por severidade. Strings literais para o Tailwind encontrar no scan. */
const TAG_TONE: Record<SmzSeverity, string> = {
  primary: 'bg-ui-tag-primary text-ui-tag-primary',
  secondary: 'bg-ui-tag-secondary text-ui-tag-secondary',
  success: 'bg-ui-tag-success text-ui-tag-success',
  warning: 'bg-ui-tag-warning text-ui-tag-warning',
  danger: 'bg-ui-tag-danger text-ui-tag-danger',
};

/** Etiqueta de status. Substitui o `p-tag` do PrimeNG. */
@Component({
  selector: 'ui-tag',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'classes()' },
  template: `
    @if (icon()) {
      <i data-smz-part="icon" [class]="icon()" aria-hidden="true"></i>
    }
    {{ value() }}<ng-content />
  `,
})
export class SmzTagComponent {
  public readonly value = input<string | number | null | undefined>('');
  public readonly severity = input<SmzSeverity | SmzLegacySeverity | null | undefined>(undefined);
  public readonly icon = input<string | null | undefined>('');
  public readonly rounded = input<boolean | null | undefined>(undefined);

  private readonly defaults = smzComponentDefaults<{ severity: SmzSeverity | SmzLegacySeverity; rounded: boolean }>('tag', { severity: 'primary', rounded: false });

  protected readonly classes = computed(() =>
    smzCx(
      'inline-flex items-center gap-ui-tag px-ui-tag-x py-ui-tag-y font-ui text-ui-tag-size font-ui-tag',
      (this.rounded() ?? this.defaults.rounded) ? 'rounded-ui-tag-rounded' : 'rounded-ui-tag',
      TAG_TONE[smzNormalizeSeverity(this.severity() ?? this.defaults.severity)],
    ),
  );
}
