import { ChangeDetectionStrategy, Component, booleanAttribute, computed, input } from '@angular/core';
import { smzMergeClasses, smzStaticHostClass } from '../core/merge';
import { smzVariants } from '../core/variants';

export type SmzButtonSeverity = 'primary' | 'secondary' | 'danger' | 'success' | 'warning';
export type SmzButtonVariant = 'solid' | 'outlined' | 'text';
export type SmzButtonSize = 'sm' | 'md' | 'lg';
export type SmzButtonIconPosition = 'left' | 'right';

/** Severidades aceitas por compatibilidade com o vocabulario antigo (PrimeNG). */
export type SmzButtonLegacySeverity = 'info' | 'warn' | 'help' | 'error' | 'contrast' | 'plain' | 'ghost';

const LEGACY_SEVERITY: Record<SmzButtonLegacySeverity, { severity: SmzButtonSeverity; variant?: SmzButtonVariant }> = {
  info: { severity: 'primary' },
  warn: { severity: 'warning' },
  help: { severity: 'secondary' },
  error: { severity: 'danger' },
  contrast: { severity: 'secondary' },
  plain: { severity: 'secondary', variant: 'text' },
  ghost: { severity: 'secondary', variant: 'text' },
};

const SEVERITIES: SmzButtonSeverity[] = ['primary', 'secondary', 'danger', 'success', 'warning'];

interface ParsedStyleClass {
  severity?: SmzButtonSeverity;
  variant?: SmzButtonVariant;
  size?: SmzButtonSize;
  rounded?: boolean;
  extra: string;
}

/**
 * Interpreta strings de classe no vocabulario antigo (`p-button-outlined p-button-sm px-3`).
 * Tokens `p-button-*` viram props; os demais seguem como classes extras.
 */
export type SmzStyleClass = string | SmzStyleClass[] | Record<string, unknown> | null | undefined;

export function smzNormalizeStyleClass(value: SmzStyleClass): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.map((entry) => smzNormalizeStyleClass(entry)).filter(Boolean).join(' ');
  return Object.entries(value).filter(([, enabled]) => !!enabled).map(([name]) => name).join(' ');
}

export function smzParseButtonStyleClass(styleClass: SmzStyleClass): ParsedStyleClass {
  const parsed: ParsedStyleClass = { extra: '' };
  const extra: string[] = [];

  for (const token of smzNormalizeStyleClass(styleClass).split(/\s+/).filter(Boolean)) {
    if (token === 'p-button' || token === 'p-button-icon-only' || token === 'p-button-raised') continue;
    if (!token.startsWith('p-button-')) {
      extra.push(token);
      continue;
    }

    const name = token.slice('p-button-'.length);
    if (name === 'text' || name === 'link') parsed.variant = 'text';
    else if (name === 'outlined') parsed.variant = 'outlined';
    else if (name === 'rounded') parsed.rounded = true;
    else if (name === 'sm' || name === 'small') parsed.size = 'sm';
    else if (name === 'lg' || name === 'large') parsed.size = 'lg';
    else if (SEVERITIES.includes(name as SmzButtonSeverity)) parsed.severity = name as SmzButtonSeverity;
    else if (name in LEGACY_SEVERITY) {
      const legacy = LEGACY_SEVERITY[name as SmzButtonLegacySeverity];
      parsed.severity = legacy.severity;
      if (legacy.variant) parsed.variant = parsed.variant ?? legacy.variant;
    }
  }

  parsed.extra = extra.join(' ');
  return parsed;
}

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
    iconOnly: { true: 'aspect-square !px-0', false: '' },
  },
  defaults: { size: 'md', variant: 'solid', severity: 'primary', rounded: 'false', loading: 'false', iconOnly: 'false' },
  compound: [
    { when: { iconOnly: 'true', size: 'sm' }, class: 'w-[var(--smz-control-h-sm)]' },
    { when: { iconOnly: 'true', size: 'md' }, class: 'w-[var(--smz-control-h)]' },
    { when: { iconOnly: 'true', size: 'lg' }, class: 'w-[var(--smz-control-h-lg)]' },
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
 * <button smzButton label="Excluir" icon="fa-solid fa-trash" severity="danger" variant="outlined"></button>
 *
 * `styleClass` aceita o vocabulario antigo (`p-button-outlined p-button-sm`) alem de classes livres.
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
  public readonly severity = input<SmzButtonSeverity | SmzButtonLegacySeverity | null | undefined>(undefined);
  public readonly variant = input<SmzButtonVariant | null | undefined>(undefined);
  public readonly size = input<SmzButtonSize | null | undefined>(undefined);
  /** Atalhos do vocabulario antigo: equivalem a `variant="text"` e `variant="outlined"`. */
  public readonly text = input(false, { transform: booleanAttribute });
  public readonly outlined = input(false, { transform: booleanAttribute });
  public readonly rounded = input(false, { transform: booleanAttribute });
  public readonly loading = input(false, { transform: booleanAttribute });
  public readonly styleClass = input<SmzStyleClass>('');

  private readonly staticClass = smzStaticHostClass();

  protected readonly classes = computed(() => {
    const parsed = smzParseButtonStyleClass(this.styleClass());

    const legacy = this.severity() && this.severity() in LEGACY_SEVERITY
      ? LEGACY_SEVERITY[this.severity() as SmzButtonLegacySeverity]
      : undefined;
    const severity = (legacy?.severity ?? (this.severity() as SmzButtonSeverity | undefined)) ?? parsed.severity ?? 'primary';
    const variant =
      this.variant() ??
      (this.text() ? 'text' : this.outlined() ? 'outlined' : undefined) ??
      parsed.variant ??
      legacy?.variant ??
      'solid';

    const base = buttonClasses({
      severity,
      variant,
      size: this.size() ?? parsed.size ?? 'md',
      rounded: String(this.rounded() || !!parsed.rounded) as 'true' | 'false',
      loading: String(this.loading()) as 'true' | 'false',
      iconOnly: String(!this.label() && !!this.icon()) as 'true' | 'false',
    });

    return smzMergeClasses(base, `${parsed.extra} ${this.staticClass}`);
  });
}
