/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types */
import { SmzObjectUtils } from './object-utils';

export type SmzFilterMode = 'contains' | 'startsWith' | 'endsWith' | 'equals' | 'notContains' | 'notEquals' | string;

/** Configuracao de como ler label/valor de uma opcao (usada por select, multiselect, listbox, selectbutton, autocomplete). */
export interface SmzOptionConfig {
  optionLabel?: string | null;
  optionValue?: string | null;
  optionDisabled?: string | null;
  dataKey?: string | null;
}

/**
 * Texto da opcao. Sem `optionLabel`, opcoes-objeto com `label` usam esse campo (como o `p-select` do PrimeNG);
 * primitivos sao usados como estao.
 */
export function optionLabel(option: any, config: SmzOptionConfig): string {
  let value = option;
  if (config.optionLabel) value = SmzObjectUtils.resolveFieldData(option, config.optionLabel);
  else if (option !== null && typeof option === 'object' && option.label !== undefined) value = option.label;
  return value === null || value === undefined ? '' : String(value);
}

/**
 * Valor da opcao. Sem `optionValue` (e sem `optionLabel`), opcoes-objeto com `value` usam esse campo
 * (como o `p-select` do PrimeNG); caso contrario o proprio objeto e o valor.
 */
export function optionValue(option: any, config: SmzOptionConfig): any {
  if (config.optionValue) return SmzObjectUtils.resolveFieldData(option, config.optionValue);
  if (!config.optionLabel && option !== null && typeof option === 'object' && option.value !== undefined) return option.value;
  return option;
}

export function optionDisabled(option: any, config: SmzOptionConfig): boolean {
  return config.optionDisabled ? !!SmzObjectUtils.resolveFieldData(option, config.optionDisabled) : false;
}

/** Igualdade de valores: por `dataKey` quando ha, senao comparacao profunda. */
export function sameValue(first: any, second: any, dataKey?: string | null): boolean {
  if (first === second) return true;
  if (first === null || first === undefined || second === null || second === undefined) return false;
  if (dataKey && typeof first === 'object' && typeof second === 'object') {
    return SmzObjectUtils.resolveFieldData(first, dataKey) === SmzObjectUtils.resolveFieldData(second, dataKey);
  }
  return SmzObjectUtils.deepEquals(first, second);
}

function normalize(text: string): string {
  return SmzObjectUtils.removeAccents(text).toLocaleLowerCase();
}

/** Filtra `options` por texto digitado, no modo informado (padrao: contains), ignorando acentos e caixa. */
export function filterOptions<T>(options: readonly T[], text: string, config: SmzOptionConfig & { filterBy?: string | null; mode?: SmzFilterMode }): T[] {
  const query = normalize(text.trim());
  if (!query) return [...options];

  const fields = (config.filterBy ?? config.optionLabel ?? '').split(',').map((entry) => entry.trim()).filter(Boolean);

  return options.filter((option) => {
    const candidates = fields.length > 0
      ? fields.map((field) => String(SmzObjectUtils.resolveFieldData(option, field) ?? ''))
      : [String(option ?? '')];

    return candidates.some((candidate) => {
      const target = normalize(candidate);
      switch (config.mode ?? 'contains') {
      case 'startsWith': return target.startsWith(query);
      case 'endsWith': return target.endsWith(query);
      case 'equals': return target === query;
      case 'notEquals': return target !== query;
      case 'notContains': return !target.includes(query);
      default: return target.includes(query);
      }
    });
  });
}
