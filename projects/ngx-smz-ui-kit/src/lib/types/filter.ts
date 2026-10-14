/** Substitui o `FilterMatchMode` do PrimeNG. Os valores sao os mesmos para facilitar a migracao. */
export const SmzFilterMatchMode = {
  STARTS_WITH: 'startsWith',
  CONTAINS: 'contains',
  NOT_CONTAINS: 'notContains',
  ENDS_WITH: 'endsWith',
  EQUALS: 'equals',
  NOT_EQUALS: 'notEquals',
  IN: 'in',
  LESS_THAN: 'lt',
  LESS_THAN_OR_EQUAL_TO: 'lte',
  GREATER_THAN: 'gt',
  GREATER_THAN_OR_EQUAL_TO: 'gte',
  BETWEEN: 'between',
  IS: 'is',
  IS_NOT: 'isNot',
  BEFORE: 'before',
  AFTER: 'after',
  DATE_IS: 'dateIs',
  DATE_IS_NOT: 'dateIsNot',
  DATE_BEFORE: 'dateBefore',
  DATE_AFTER: 'dateAfter',
} as const;

export type SmzFilterMatchModeValue = (typeof SmzFilterMatchMode)[keyof typeof SmzFilterMatchMode];

/** Substitui o `FilterOperator` do PrimeNG. */
export const SmzFilterOperator = {
  AND: 'and',
  OR: 'or',
} as const;

export type SmzFilterOperatorValue = (typeof SmzFilterOperator)[keyof typeof SmzFilterOperator];

/** Substitui o `FilterMetadata` do PrimeNG. */
export interface SmzFilterMetadata {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- valor livre do filtro
  value?: any;
  matchMode?: SmzFilterMatchModeValue | string;
  operator?: SmzFilterOperatorValue | string;
}
