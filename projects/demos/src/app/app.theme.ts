import { defineSmzTheme } from '@ngx-smz/ui-kit';

/**
 * Arquivo de tema do app de demos: o contrato de aparência das libs `@ngx-smz/*` neste app.
 * O que o demos quiser mudar de aparência muda aqui, e só aqui.
 */
export const demosTheme = defineSmzTheme({
  name: 'demos',
  components: {
    notifications: {
      // O sino do cabeçalho do demos usa a cor do texto, não a cor atenuada do padrão.
      bell: { color: '{color.fg.default}' },
    },
  },
});
