import { SMZ_TOKENS } from '../catalog/catalog';
import { SMZ_CONTRAST_AA, smzContrastRatio, smzParseColor } from '../engine/color';
import { SMZ_DEFAULT_THEME } from '../engine/define';
import { SMZ_THEME_MODES, SmzTheme } from '../engine/theme.models';
import { smzLiteralTokenValue } from '../engine/to-css';
import { SmzThemeMode } from '../catalog/token.models';

/** Um par de texto e fundo declarado no catálogo que ficou abaixo de AA em um tema. */
export interface SmzContrastFailure {
  /** Token do texto. */
  token: string;
  /** Token do fundo contra o qual o texto é conferido. */
  background: string;
  mode: SmzThemeMode;
  ratio: number;
}

/**
 * Pares de texto e fundo declarados no catálogo (`$contrast`) que ficam abaixo de WCAG AA (4,5:1) no tema.
 * Um valor que não é cor literal resolvível (por exemplo `color-mix(…)`) fica fora da conferência.
 */
export function smzThemeContrastFailures(theme: SmzTheme): SmzContrastFailure[] {
  const failures: SmzContrastFailure[] = [];
  for (const item of SMZ_TOKENS) {
    if (item.$contrast == null) continue;
    for (const mode of SMZ_THEME_MODES) {
      const text = smzParseColor(smzLiteralTokenValue(theme, item.path, mode));
      const background = smzParseColor(smzLiteralTokenValue(theme, item.$contrast, mode));
      if (text == null || background == null) continue;
      const ratio = smzContrastRatio(text, background);
      if (ratio < SMZ_CONTRAST_AA) failures.push({ token: item.path, background: item.$contrast, mode, ratio });
    }
  }

  return failures;
}

const key = (failure: SmzContrastFailure): string => `${failure.token}|${failure.background}|${failure.mode}`;

/**
 * Pares abaixo de AA que o tema do app introduziu ou piorou em relação ao preset padrão. O que o preset padrão já
 * traz abaixo de AA (documentado no CHANGELOG) não entra, para o aviso apontar só o que o app mudou.
 */
export function smzThemeContrastRegressions(theme: SmzTheme): SmzContrastFailure[] {
  const baseline = new Map(smzThemeContrastFailures(SMZ_DEFAULT_THEME).map((failure) => [key(failure), failure.ratio]));

  return smzThemeContrastFailures(theme).filter((failure) => {
    const before = baseline.get(key(failure));

    return before == null || failure.ratio < before - 0.005;
  });
}

/** Mensagens do aviso de contraste, uma por par. */
export function smzContrastMessages(failures: readonly SmzContrastFailure[]): string[] {
  return failures.map((failure) =>
    `contraste abaixo de AA (${failure.ratio.toFixed(2)}:1, mínimo ${SMZ_CONTRAST_AA}:1) no modo ${failure.mode === 'dark' ? 'escuro' : 'claro'}: `
    + `"${failure.token}" sobre "${failure.background}".`);
}

let lastReported = '';

/** Avisa no console, uma vez por combinação, os pares que o tema deixou abaixo de AA. Quem chama confere `isDevMode()`. */
export function smzReportThemeContrast(theme: SmzTheme): void {
  const messages = smzContrastMessages(smzThemeContrastRegressions(theme));
  const signature = messages.join('\n');
  if (messages.length === 0 || signature === lastReported) return;
  lastReported = signature;
  // eslint-disable-next-line no-console
  for (const message of messages) console.warn(`[smz-theme] ${message}`);
}
