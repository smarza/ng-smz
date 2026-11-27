import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SmzSeverity } from '../core/severity';
import { smzCx } from '../core/variants';
import { smzComponentDefaults } from '../theme/component-defaults';

export type SmzMessageSeverity = 'info' | 'success' | 'warn' | 'error' | 'secondary';

const SEVERITY_TONE: Record<SmzMessageSeverity, SmzSeverity> = {
  info: 'primary',
  success: 'success',
  warn: 'warning',
  error: 'danger',
  secondary: 'secondary',
};

/** Borda, fundo suave e texto da mensagem por severidade. Strings literais para o Tailwind encontrar no scan. */
const MESSAGE_TONE: Record<SmzSeverity, string> = {
  primary: 'border-ui-message-primary bg-ui-message-primary text-ui-message-primary',
  secondary: 'border-ui-message-secondary bg-ui-message-secondary text-ui-message-secondary',
  success: 'border-ui-message-success bg-ui-message-success text-ui-message-success',
  warning: 'border-ui-message-warning bg-ui-message-warning text-ui-message-warning',
  danger: 'border-ui-message-danger bg-ui-message-danger text-ui-message-danger',
};

/** Mensagem inline. Substitui o `p-message` do PrimeNG. */
@Component({
  selector: 'ui-message',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'alert', '[class]': 'classes()' },
  template: `
    @if (icon()) {
      <i data-smz-part="icon" [class]="icon()" aria-hidden="true"></i>
    }
    <span data-smz-part="text">{{ text() }}<ng-content /></span>
  `,
})
export class SmzMessageComponent {
  public readonly severity = input<SmzMessageSeverity | string | null | undefined>(undefined);
  public readonly text = input<string | null | undefined>('');
  public readonly icon = input<string | null | undefined>('');

  private readonly defaults = smzComponentDefaults<{ severity: SmzMessageSeverity }>('message', { severity: 'info' });

  /** Severidade aplicada: o input, senão o padrão do tema; valor desconhecido cai em `info`. */
  private readonly tone = computed<SmzMessageSeverity>(() => {
    const severity = (this.severity() ?? this.defaults.severity) as SmzMessageSeverity;

    return severity in SEVERITY_TONE ? severity : 'info';
  });

  protected readonly classes = computed(() =>
    smzCx(
      'flex items-start gap-ui-message rounded-ui-message border-ui-message-width px-ui-message-x py-ui-message-y font-ui text-ui-message-size',
      MESSAGE_TONE[SEVERITY_TONE[this.tone()]],
    ),
  );
}
