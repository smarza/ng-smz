import { ChangeDetectionStrategy, Component, booleanAttribute, computed, input } from '@angular/core';
import { smzMergeClasses, smzStaticHostClass } from '../core/merge';
import { smzVariants } from '../core/variants';
import { smzComponentDefaults } from '../theme/component-defaults';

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
    if (token === 'p-button' || token === 'p-button-icon-only') continue;
    if (!token.startsWith('p-button-')) {
      extra.push(token);
      continue;
    }

    const name = token.slice('p-button-'.length);
    if (name === 'text' || name === 'link') parsed.variant = 'text';
    else if (name === 'outlined') parsed.variant = 'outlined';
    else if (name === 'rounded') parsed.rounded = true;
    // `p-button-raised` é descartada: a variante elevada só liga pelo input `raised`, para quem migrou do PrimeNG não ganhar sombra sem pedir.
    else if (name === 'raised') continue;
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

/** Props que o tema pode definir como padrão do botão (`defaults.button` do arquivo de tema). */
export interface SmzButtonDefaults {
  severity: SmzButtonSeverity | SmzButtonLegacySeverity;
  variant: SmzButtonVariant;
  size: SmzButtonSize;
  rounded: boolean;
}

export const SMZ_BUTTON_DEFAULTS: SmzButtonDefaults = { severity: 'primary', variant: 'solid', size: 'md', rounded: false };

/** O que o botão recebeu: inputs não informados chegam como `undefined` (ou `null`). */
export interface SmzButtonInputs {
  severity?: SmzButtonSeverity | SmzButtonLegacySeverity | null;
  variant?: SmzButtonVariant | null;
  size?: SmzButtonSize | null;
  text?: boolean;
  outlined?: boolean;
  rounded?: boolean | null;
  raised?: boolean | null;
  styleClass?: SmzStyleClass;
}

export interface SmzResolvedButtonProps {
  severity: SmzButtonSeverity;
  variant: SmzButtonVariant;
  size: SmzButtonSize;
  rounded: boolean;
  /** Variante elevada (sombra `button.raised.shadow`): só pelo input `raised`; `p-button-raised` em `styleClass` é descartada. */
  raised: boolean;
  /** Classes livres de `styleClass` (o que não é `p-button-*`). */
  extra: string;
}

function normalizeSeverity(value: string | null | undefined): { severity?: SmzButtonSeverity; variant?: SmzButtonVariant } {
  if (!value) return {};
  return value in LEGACY_SEVERITY ? LEGACY_SEVERITY[value as SmzButtonLegacySeverity] : { severity: value as SmzButtonSeverity };
}

/**
 * Resolve as props do botão. Precedência: input explícito, atalhos `text`/`outlined`, vocabulário antigo em
 * `styleClass`, padrão do tema (`defaults`), padrão do componente.
 */
export function smzResolveButtonProps(inputs: SmzButtonInputs, defaults: Partial<SmzButtonDefaults> = SMZ_BUTTON_DEFAULTS): SmzResolvedButtonProps {
  const parsed = smzParseButtonStyleClass(inputs.styleClass);
  const own = normalizeSeverity(inputs.severity);
  const fallback = normalizeSeverity(defaults.severity);

  return {
    severity: own.severity ?? parsed.severity ?? fallback.severity ?? SMZ_BUTTON_DEFAULTS.severity as SmzButtonSeverity,
    variant:
      inputs.variant ??
      (inputs.text ? 'text' : inputs.outlined ? 'outlined' : undefined) ??
      parsed.variant ??
      own.variant ??
      defaults.variant ??
      SMZ_BUTTON_DEFAULTS.variant,
    size: inputs.size ?? parsed.size ?? defaults.size ?? SMZ_BUTTON_DEFAULTS.size,
    // `p-button-rounded` em `styleClass` sempre arredonda, como antes; fora isso vale o input e, sem ele, o padrão.
    rounded: inputs.rounded || !!parsed.rounded || ((inputs.rounded ?? defaults.rounded ?? SMZ_BUTTON_DEFAULTS.rounded) === true),
    raised: !!inputs.raised,
    extra: parsed.extra,
  };
}

/** `booleanAttribute` que preserva "não informado", para o padrão do tema valer só nesse caso. */
function optionalBoolean(value: unknown): boolean | undefined {
  return value === undefined || value === null ? undefined : booleanAttribute(value);
}

const buttonClasses = smzVariants({
  base:
    'inline-flex items-center justify-center gap-ui-button border font-ui font-ui-button whitespace-nowrap select-none cursor-pointer ' +
    'transition-colors duration-ui-button ' +
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ui-button-focus ' +
    'disabled:opacity-ui-button-disabled disabled:pointer-events-none',
  variants: {
    size: {
      sm: 'text-ui-button-sm-size',
      md: 'text-ui-button-md-size',
      lg: 'text-ui-button-lg-size',
    },
    variant: { solid: '', outlined: '', text: 'border-transparent' },
    severity: { primary: '', secondary: '', danger: '', success: '', warning: '' },
    rounded: { true: 'rounded-ui-button-rounded', false: 'rounded-ui-button' },
    loading: { true: 'pointer-events-none opacity-ui-button-loading', false: '' },
    iconOnly: { true: 'aspect-square px-0', false: '' },
    raised: { true: 'shadow-ui-button-raised', false: '' },
  },
  defaults: { size: 'md', variant: 'solid', severity: 'primary', rounded: 'false', loading: 'false', iconOnly: 'false', raised: 'false' },
  compound: [
    // O padding horizontal só entra no botão com rótulo: no botão só com ícone a largura vem do token próprio.
    // A altura também: o botão só com ícone tem token próprio, que por padrão é a do tamanho; o arredondado só com
    // ícone tem outro (`iconOnly.rounded.height`), que por padrão é a do quadrado.
    { when: { iconOnly: 'false', size: 'sm' }, class: 'h-ui-button-sm px-ui-button-sm-x' },
    { when: { iconOnly: 'false', size: 'md' }, class: 'h-ui-button-md px-ui-button-md-x' },
    { when: { iconOnly: 'false', size: 'lg' }, class: 'h-ui-button-lg px-ui-button-lg-x' },
    { when: { iconOnly: 'true', size: 'sm' }, class: 'w-ui-button-sm-icon-only' },
    { when: { iconOnly: 'true', size: 'md' }, class: 'w-ui-button-md-icon-only' },
    { when: { iconOnly: 'true', size: 'lg' }, class: 'w-ui-button-lg-icon-only' },
    { when: { iconOnly: 'true', rounded: 'false', size: 'sm' }, class: 'h-ui-button-sm-icon-only' },
    { when: { iconOnly: 'true', rounded: 'false', size: 'md' }, class: 'h-ui-button-md-icon-only' },
    { when: { iconOnly: 'true', rounded: 'false', size: 'lg' }, class: 'h-ui-button-lg-icon-only' },
    { when: { iconOnly: 'true', rounded: 'true', size: 'sm' }, class: 'h-ui-button-sm-icon-only-rounded' },
    { when: { iconOnly: 'true', rounded: 'true', size: 'md' }, class: 'h-ui-button-md-icon-only-rounded' },
    { when: { iconOnly: 'true', rounded: 'true', size: 'lg' }, class: 'h-ui-button-lg-icon-only-rounded' },
    {
      when: { variant: 'solid', severity: 'primary' },
      class: 'border-ui-button-solid-primary bg-ui-button-solid-primary text-ui-button-solid-primary ' +
        'hover:bg-ui-button-solid-primary-hover active:bg-ui-button-solid-primary-active',
    },
    {
      when: { variant: 'solid', severity: 'secondary' },
      class: 'border-ui-button-solid-secondary bg-ui-button-solid-secondary text-ui-button-solid-secondary ' +
        'hover:bg-ui-button-solid-secondary-hover active:bg-ui-button-solid-secondary-active',
    },
    {
      when: { variant: 'solid', severity: 'danger' },
      class: 'border-ui-button-solid-danger bg-ui-button-solid-danger text-ui-button-solid-danger ' +
        'hover:bg-ui-button-solid-danger-hover active:bg-ui-button-solid-danger-active',
    },
    {
      when: { variant: 'solid', severity: 'success' },
      class: 'border-ui-button-solid-success bg-ui-button-solid-success text-ui-button-solid-success ' +
        'hover:bg-ui-button-solid-success-hover active:bg-ui-button-solid-success-active',
    },
    {
      when: { variant: 'solid', severity: 'warning' },
      class: 'border-ui-button-solid-warning bg-ui-button-solid-warning text-ui-button-solid-warning ' +
        'hover:bg-ui-button-solid-warning-hover active:bg-ui-button-solid-warning-active',
    },

    { when: { variant: 'outlined', severity: 'primary' }, class: 'border-ui-button-outlined-primary text-ui-button-outlined-primary hover:bg-ui-button-outlined-primary-hover' },
    { when: { variant: 'outlined', severity: 'secondary' }, class: 'border-ui-button-outlined-secondary text-ui-button-outlined-secondary hover:bg-ui-button-outlined-secondary-hover' },
    { when: { variant: 'outlined', severity: 'danger' }, class: 'border-ui-button-outlined-danger text-ui-button-outlined-danger hover:bg-ui-button-outlined-danger-hover' },
    { when: { variant: 'outlined', severity: 'success' }, class: 'border-ui-button-outlined-success text-ui-button-outlined-success hover:bg-ui-button-outlined-success-hover' },
    { when: { variant: 'outlined', severity: 'warning' }, class: 'border-ui-button-outlined-warning text-ui-button-outlined-warning hover:bg-ui-button-outlined-warning-hover' },

    { when: { variant: 'text', severity: 'primary' }, class: 'text-ui-button-text-primary hover:bg-ui-button-text-primary-hover' },
    { when: { variant: 'text', severity: 'secondary' }, class: 'text-ui-button-text-secondary hover:bg-ui-button-text-secondary-hover' },
    { when: { variant: 'text', severity: 'danger' }, class: 'text-ui-button-text-danger hover:bg-ui-button-text-danger-hover' },
    { when: { variant: 'text', severity: 'success' }, class: 'text-ui-button-text-success hover:bg-ui-button-text-success-hover' },
    { when: { variant: 'text', severity: 'warning' }, class: 'text-ui-button-text-warning hover:bg-ui-button-text-warning-hover' },
  ],
});

/**
 * Botao do ui-kit. Substitui o `pButton` / `p-button` do PrimeNG.
 *
 * <button smzButton label="Excluir" icon="fa-solid fa-trash" severity="danger" variant="outlined"></button>
 *
 * `styleClass` aceita o vocabulario antigo (`p-button-outlined p-button-sm`) alem de classes livres; `p-button-raised` e descartada (use `[raised]`).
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
        <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="3" class="opacity-ui-button-spinner-track" />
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
  public readonly rounded = input<boolean | undefined, unknown>(undefined, { transform: optionalBoolean });
  public readonly loading = input(false, { transform: booleanAttribute });
  /** Variante elevada: sombra `button.raised.shadow`. Equivale ao `[raised]` do `p-button`. */
  public readonly raised = input(false, { transform: booleanAttribute });
  public readonly styleClass = input<SmzStyleClass>('');

  private readonly staticClass = smzStaticHostClass();

  private readonly defaults = smzComponentDefaults<SmzButtonDefaults>('button', SMZ_BUTTON_DEFAULTS);

  protected readonly classes = computed(() => {
    const props = smzResolveButtonProps(
      {
        severity: this.severity(),
        variant: this.variant(),
        size: this.size(),
        text: this.text(),
        outlined: this.outlined(),
        rounded: this.rounded(),
        raised: this.raised(),
        styleClass: this.styleClass(),
      },
      this.defaults,
    );

    const base = buttonClasses({
      severity: props.severity,
      variant: props.variant,
      size: props.size,
      rounded: String(props.rounded) as 'true' | 'false',
      loading: String(this.loading()) as 'true' | 'false',
      iconOnly: String(!this.label() && !!this.icon()) as 'true' | 'false',
      raised: String(props.raised) as 'true' | 'false',
    });

    return smzMergeClasses(base, `${props.extra} ${this.staticClass}`);
  });
}
