export type SmzClassValue = string | false | null | undefined;

type VariantGroups = Record<string, Record<string, string>>;

export type SmzVariantProps<V extends VariantGroups> = {
  [K in keyof V]?: keyof V[K] & string;
};

export interface SmzVariantsConfig<V extends VariantGroups> {
  /** Classes aplicadas sempre. */
  base: string;
  /** Grupos de variantes mutuamente exclusivos (ex.: size, severity). */
  variants: V;
  /** Valor usado quando a prop nao e informada. */
  defaults?: SmzVariantProps<V>;
  /** Classes que dependem da combinacao de duas ou mais variantes. */
  compound?: Array<{ when: SmzVariantProps<V>; class: string }>;
}

export function smzCx(...parts: SmzClassValue[]): string {
  return parts.filter(Boolean).join(' ');
}

/**
 * Combina classes por variante. As strings de classe devem ser literais completas
 * (nunca montadas por concatenacao), senao o Tailwind nao as encontra no scan.
 * Nao resolve conflitos entre utilitarios: mantenha as variantes mutuamente exclusivas.
 */
export function smzVariants<V extends VariantGroups>(
  config: SmzVariantsConfig<V>,
): (props?: SmzVariantProps<V>) => string {
  return (props = {}) => {
    const resolved: Record<string, string | undefined> = { ...config.defaults, ...stripUndefined(props) };

    const fromGroups = Object.keys(config.variants).map((group) => {
      const value = resolved[group];
      return value === undefined ? undefined : config.variants[group]?.[value];
    });

    const fromCompound = (config.compound ?? [])
      .filter((rule) => Object.entries(rule.when).every(([group, value]) => resolved[group] === value))
      .map((rule) => rule.class);

    return smzCx(config.base, ...fromGroups, ...fromCompound);
  };
}

function stripUndefined<T extends object>(value: T): Partial<T> {
  return Object.fromEntries(Object.entries(value).filter(([, v]) => v !== undefined)) as Partial<T>;
}
