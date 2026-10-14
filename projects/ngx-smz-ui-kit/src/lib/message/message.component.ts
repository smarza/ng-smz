import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SMZ_SOFT_TONE, SmzSeverity } from '../core/severity';
import { smzCx } from '../core/variants';

export type SmzMessageSeverity = 'info' | 'success' | 'warn' | 'error' | 'secondary';

const SEVERITY_TONE: Record<SmzMessageSeverity, SmzSeverity> = {
  info: 'primary',
  success: 'success',
  warn: 'warning',
  error: 'danger',
  secondary: 'secondary',
};

/** Mensagem inline. Substitui o `p-message` do PrimeNG. */
@Component({
  selector: 'ui-message',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'alert', '[class]': 'classes()' },
  template: `
    @if (icon()) {
      <i [class]="icon()" aria-hidden="true"></i>
    }
    <span>{{ text() }}<ng-content /></span>
  `,
})
export class SmzMessageComponent {
  public readonly severity = input<SmzMessageSeverity | string | null | undefined>('info');
  public readonly text = input<string | null | undefined>('');
  public readonly icon = input<string | null | undefined>('');

  protected readonly classes = computed(() =>
    smzCx(
      'flex items-start gap-2 rounded-control border px-3 py-2 font-ui text-ui-md',
      SMZ_SOFT_TONE[SEVERITY_TONE[(this.severity() as SmzMessageSeverity) in SEVERITY_TONE ? (this.severity() as SmzMessageSeverity) : 'info']],
    ),
  );
}
