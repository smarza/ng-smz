import { SmzCheckBoxControl, SmzCheckBoxLabelPosition } from './control-types';

/** Padrões do formulário que o tema pode definir (`defaults.form` do arquivo de tema). */
export interface SmzFormDefaults {
  checkbox?: {
    /** Posição do nome de um checkbox avulso: `'inline'` (padrão, ao lado da caixa) ou `'above'` (em cima). */
    labelPosition?: SmzCheckBoxLabelPosition;
  };
}

/** Resultado de `smzResolveCheckboxLabel`. */
export interface SmzCheckBoxLabelLayout {
  /** O nome do campo (com `*`, ajuda e aviso) fica em cima da caixa; falso: fica ao lado dela. */
  nameAbove: boolean;
  /** Texto próprio ao lado da caixa (`useLabel`), só quando o nome está em cima. */
  sideText: string | null;
}

const SMZ_CHECKBOX_LABEL_POSITIONS: readonly SmzCheckBoxLabelPosition[] = ['inline', 'above'];

/**
 * Posição do rótulo de um checkbox avulso do formulário. O nome aparece uma vez só. Precedência:
 * 1. `useLabel(texto)` (`showLabel`): nome em cima e o texto próprio ao lado da caixa;
 * 2. `hideLabel()`: nome ao lado da caixa;
 * 3. `labelPosition` do campo;
 * 4. `defaults.form.checkbox.labelPosition` do tema;
 * 5. `'inline'`: nome ao lado da caixa.
 * Um valor desconhecido no campo ou no tema é ignorado.
 */
export function smzResolveCheckboxLabel(input: SmzCheckBoxControl, themePosition?: unknown): SmzCheckBoxLabelLayout {
  if (input.showLabel === true) return { nameAbove: true, sideText: input.label ?? input.name };

  if (input.hideLabel === true) return { nameAbove: false, sideText: null };

  const position = [input.labelPosition, themePosition].find((value): value is SmzCheckBoxLabelPosition =>
    SMZ_CHECKBOX_LABEL_POSITIONS.includes(value as SmzCheckBoxLabelPosition)) ?? 'inline';

  return { nameAbove: position === 'above', sideText: null };
}
