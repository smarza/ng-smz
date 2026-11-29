import { SmzThemeDefinition, defineSmzTheme } from '@ngx-smz/ui-kit';

/**
 * O que o demos muda nos componentes, sobre qualquer preset. Fica separado para o seletor de preset do cabeçalho
 * reaplicar a mesma sobrescrita quando troca o preset de base (`theme-preset.service.ts`).
 */
export const demosThemeComponents: NonNullable<SmzThemeDefinition['components']> = {
  notifications: {
    // O sino do cabeçalho do demos usa a cor do texto, não a cor atenuada do padrão.
    bell: { color: '{color.fg.default}' },
  },
};

/**
 * Arquivo de tema do app de demos: o contrato de aparência das libs `@ngx-smz/*` neste app.
 * O que o demos quiser mudar de aparência muda aqui, e só aqui.
 */
export const demosTheme = defineSmzTheme({
  name: 'demos',
  components: demosThemeComponents,
});
