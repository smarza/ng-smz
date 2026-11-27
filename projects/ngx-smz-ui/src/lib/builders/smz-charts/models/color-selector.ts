import { SMZ_DEFAULT_THEME, SmzThemeService, smzFindToken, smzLiteralTokenValue } from '@ngx-smz/ui-kit';
import { GlobalInjector } from '../../../common/services/global-injector';
import { ColorPallete } from './color-pallete';

/** Cada paleta de gráfico tem cinco cores: `chart.<paleta>.1` a `chart.<paleta>.5` na camada primitiva do catálogo. */
const PALETTE_SIZE = 5;

function activeTheme(): SmzThemeService | null {
  try {
    return GlobalInjector.instance?.get(SmzThemeService, null) ?? null;
  }
  catch {
    return null;
  }
}

/**
 * Paletas dos gráficos. As cores moram no catálogo de tokens do Design System (`primitive.chart.*`), e não mais
 * neste arquivo: o tema do app troca uma cor em `defineSmzTheme({ primitive: { chart: { vivid1: { 1: '#…' } } } })`.
 */
export class ChartColorSelector {
  /** Caminho, no catálogo de tokens, da cor `position` (1 a 5) de uma paleta: `chart.vivid1.1`. */
  public static TokenPath(pallete: ColorPallete, position: number): string {
    const name = ColorPallete[pallete];

    return `chart.${name.charAt(0).toLowerCase()}${name.slice(1)}.${position}`;
  }

  /** As cinco cores de uma paleta, no tema aplicado (ou no preset padrão, fora de um app Angular). */
  public static GetPalette(pallete: ColorPallete): string[] {
    const theme = activeTheme();
    const colors: string[] = [];
    for (let position = 1; position <= PALETTE_SIZE; position++) {
      const path = ChartColorSelector.TokenPath(pallete, position);
      if (smzFindToken(path) == null) throw new Error(`Unknown chart color pallete: ${String(pallete)}`);
      colors.push(theme != null ? theme.resolve(path) : smzLiteralTokenValue(SMZ_DEFAULT_THEME, path, 'light'));
    }

    return colors;
  }

  public static GetColors(palletes: ColorPallete[]): string[] {
    if (palletes.length === 0) {
      throw new Error('You need to specify ate least one color pallete');
    }

    const colors: string[] = [];

    palletes.forEach((palleteItem: ColorPallete) => {
      void palleteItem;
      // TODO: traduzir lógica. Enquanto não for traduzida, `theme()` não aplica cor nenhuma (o Chart.js usa as dele).
      // Quando for: colors.push(...ChartColorSelector.GetPalette(palleteItem));
    });

    return colors;
  }
}
