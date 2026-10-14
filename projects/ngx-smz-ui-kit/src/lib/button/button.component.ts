import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { smzVariants } from '../core/variants';

export type SmzButtonSeverity = 'primary' | 'secondary' | 'danger' | 'success' | 'warning';
export type SmzButtonVariant = 'solid' | 'outlined' | 'text';
export type SmzButtonSize = 'sm' | 'md' | 'lg';
export type SmzButtonIconPosition = 'left' | 'right';

const buttonClasses = smzVariants({
  base:
    'inline-flex items-center justify-center gap-2 border font-ui font-medium whitespace-nowrap select-none cursor-pointer ' +
    'transition-colors duration-ui ' +
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-focus ' +
    'disabled:opacity-50 disabled:pointer-events-none',
  variants: {
    size: {
      sm: 'h-control-sm px-control-x-sm text-ui-sm',
      md: 'h-control px-control-x text-ui-md',
      lg: 'h-control-lg px-control-x-lg text-ui-lg',
    },
    variant: { solid: 'border-transparent', outlined: '', text: 'border-transparent' },
    severity: { primary: '', secondary: '', danger: '', success: '', warning: '' },
    rounded: { true: 'rounded-full', false: 'rounded-control' },
    loading: { true: 'pointer-events-none opacity-75', false: '' },
  },
  defaults: { size: 'md', variant: 'solid', severity: 'primary', rounded: 'false', loading: 'false' },
  compound: [
    { when: { variant: 'solid', severity: 'primary' }, class: 'bg-ui-primary text-ui-on-primary hover:bg-ui-primary-hover active:bg-ui-primary-active' },
    { when: { variant: 'solid', severity: 'secondary' }, class: 'bg-ui-surface-3 text-ui-fg hover:bg-ui-line active:bg-ui-line-strong' },
    { when: { variant: 'solid', severity: 'danger' }, class: 'bg-ui-danger text-ui-on-danger hover:bg-ui-danger-hover active:bg-ui-danger-active' },
    { when: { variant: 'solid', severity: 'success' }, class: 'bg-ui-success text-ui-on-success hover:bg-ui-success-hover active:bg-ui-success-active' },
    { when: { variant: 'solid', severity: 'warning' }, class: 'bg-ui-warning text-ui-on-warning hover:bg-ui-warning-hover active:bg-ui-warning-active' },

    { when: { variant: 'outlined', severity: 'primary' }, class: 'border-ui-primary text-ui-primary hover:bg-ui-primary/10' },
    { when: { variant: 'outlined', severity: 'secondary' }, class: 'border-ui-line-strong text-ui-fg hover:bg-ui-surface-3' },
    { when: { variant: 'outlined', severity: 'danger' }, class: 'border-ui-danger text-ui-danger hover:bg-ui-danger/10' },
    { when: { variant: 'outlined', severity: 'success' }, class: 'border-ui-success text-ui-success hover:bg-ui-success/10' },
    { when: { variant: 'outlined', severity: 'warning' }, class: 'border-ui-warning text-ui-warning hover:bg-ui-warning/10' },

    { when: { variant: 'text', severity: 'primary' }, class: 'text-ui-primary hover:bg-ui-primary/10' },
    { when: { variant: 'text', severity: 'secondary' }, class: 'text-ui-fg hover:bg-ui-surface-3' },
    { when: { variant: 'text', severity: 'danger' }, class: 'text-ui-danger hover:bg-ui-danger/10' },
    { when: { variant: 'text', severity: 'success' }, class: 'text-ui-success hover:bg-ui-success/10' },
    { when: { variant: 'text', severity: 'warning' }, class: 'text-ui-warning hover:bg-ui-warning/10' },
  ],
});

/**
 * Botao do ui-kit. Substitui o `pButton` / `p-button` do PrimeNG.
 *
 * <button smzButton label="Excluir" icon="pi pi-trash" severity="danger" variant="outlined"></button>
 */
@Component({
  selector: 'button[smzButton], a[smzButton]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'classes()',
    '[attr.aria-busy]': 'loading() || null',
  },
  template: `
    @if (loading()) {
      <svg class="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="3" class="opacity-25" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
      </svg>
    }
    @else if (icon() && iconPosition() === 'left') {
      <i [class]="icon()" aria-hidden="true"></i>
    }
    @if (label()) {
      <span>{{ label() }}</span>
    }
    <ng-content />
    @if (icon() && iconPosition() === 'right' && !loading()) {
      <i [class]="icon()" aria-hidden="true"></i>
    }
  `,
})
export class SmzButtonComponent {
  public readonly label = input<string | null | undefined>('');
  public readonly icon = input<string | null | undefined>('');
  public readonly iconPosition = input<SmzButtonIconPosition>('left');
  public readonly severity = input<SmzButtonSeverity>('primary');
  public readonly variant = input<SmzButtonVariant>('solid');
  public readonly size = input<SmzButtonSize>('md');
  public readonly rounded = input(false);
  public readonly loading = input(false);

  protected readonly classes = computed(() =>
    buttonClasses({
      severity: this.severity(),
      variant: this.variant(),
      size: this.size(),
      rounded: String(this.rounded()) as 'true' | 'false',
      loading: String(this.loading()) as 'true' | 'false',
    }),
  );
}
