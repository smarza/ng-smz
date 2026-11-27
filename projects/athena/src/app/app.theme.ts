import { defineSmzTheme, smzAthenaPreset } from '@ngx-smz/ui-kit';

/** Vinho da marca: fundo da topbar e da barra do menu horizontal, nos dois modos. */
const WINE = '#970c10';
/** Texto e ícones sobre o vinho. */
const ON_WINE = '{white}';
/** Realce (ponteiro, separador) sobre o vinho. */
const ON_WINE_SOFT = 'rgb(255 255 255 / 0.16)';

/**
 * Arquivo de tema do Athena: parte do preset `smzAthenaPreset` e pinta a casca de vinho com texto claro.
 * Substitui o antigo `theme.css` e as regras de `styles/_custom-theme.scss` que sobrescreviam seletores internos
 * do layout (`.layout-wrapper .topbar …`). O que o app quiser mudar de aparência das libs muda aqui.
 */
export const athenaTheme = defineSmzTheme({
  name: 'athena-app',
  extends: smzAthenaPreset,
  components: {
    layout: {
      topbar: {
        background: WINE,
        brand: { color: ON_WINE },
        separator: { borderColor: ON_WINE_SOFT },
        action: {
          color: ON_WINE,
          hover: { background: ON_WINE_SOFT },
        },
        profile: { color: ON_WINE },
        title: { color: ON_WINE },
      },
      // A barra do menu horizontal (antigo `.topbar-menu`) e a gaveta em telas pequenas leem os tokens da sidebar.
      sidebar: {
        background: WINE,
      },
      menu: {
        group: { color: ON_WINE },
        item: {
          color: ON_WINE,
          hover: { background: ON_WINE_SOFT },
          active: { color: ON_WINE },
        },
      },
    },
    notifications: {
      // Sino sobre a topbar vinho (antigo `smz-ui-notifications .badge-color`).
      bell: { color: ON_WINE },
    },
    button: {
      // Antigo `.p-button:disabled { opacity: .25 }`.
      disabled: { opacity: '0.25' },
    },
  },
});
