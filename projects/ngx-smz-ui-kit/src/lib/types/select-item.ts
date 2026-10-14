/** Item simples de selecao (`label` + `value`). Substitui o `SelectItem` do PrimeNG. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- valor livre do consumidor
export interface SmzSelectItem<T = any> {
  label?: string;
  value: T;
  title?: string;
  icon?: string;
  disabled?: boolean;
}

/** Criterio de ordenacao por campo. Substitui o `SortMeta` do PrimeNG. */
export interface SmzSortMeta {
  field: string;
  order: number;
}
