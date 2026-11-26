// Entradas geradas do catalogo de tokens (src/lib/theme/catalog): cores, alturas, paddings, raios, sombras, duracoes.
const tokens = require('./tokens/tailwind-tokens.cjs');

/**
 * Vocabulario herdado do `tailwindcss-primeui` (bg-primary, text-color, text-muted-color, bg-surface-100, border-surface,
 * rounded-border), mantido para os apps e layouts existentes. Mapeia para os mesmos tokens do tema; a escala `surface-N` e fixa.
 */
const surfaceScale = {
  0: '#ffffff', 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8',
  500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a', 950: '#020617',
};
const ui = (name) => tokens.colors[`ui-${name}`];
const legacyColors = {
  primary: { DEFAULT: ui('primary'), contrast: ui('on-primary'), hover: ui('primary-hover'), active: ui('primary-active') },
  surface: { DEFAULT: ui('line'), ...surfaceScale },
  color: ui('fg'),
  'muted-color': ui('fg-muted'),
  'surface-border': ui('line'),
};

/**
 * Preset do @ngx-smz/ui-kit. Mapeia os tokens do tema (variaveis CSS --smz-*)
 * para utilitarios semanticos do Tailwind (bg-ui-primary, rounded-control, h-control...).
 * Cores levam o prefixo `ui-` (bg-ui-primary, text-ui-fg) para nao colidir com plugins ou temas do app.
 * Os valores vivem no tema (arquivo de tema do app ou themes/default.css), nunca aqui.
 */
module.exports = {
  // Classes de layout que @ngx-smz/core monta em runtime (row: N dos templates de formulario/dialog): o scanner do
  // Tailwind do app nao as ve nos templates, entao precisam estar na safelist.
  safelist: [
    { pattern: /^col-span-(1[0-2]|[1-9]|full)$/, variants: ['sm', 'md', 'lg', 'xl'] },
    { pattern: /^w-((1[01]|[1-9])\/12|full)$/, variants: ['sm', 'md', 'lg', 'xl'] },
  ],
  theme: {
    extend: {
      ...tokens,
      colors: { ...tokens.colors, ...legacyColors },
      // Tamanho de fonte e altura de linha andam juntos, o que o catalogo nao expressa em um token so.
      fontSize: {
        ...tokens.fontSize,
        'ui-xs': ['var(--smz-text-xs)', 'var(--smz-leading)'],
        'ui-sm': ['var(--smz-text-sm)', 'var(--smz-leading)'],
        'ui-md': ['var(--smz-text-md)', 'var(--smz-leading)'],
        'ui-lg': ['var(--smz-text-lg)', 'var(--smz-leading)'],
        'ui-xl': ['var(--smz-text-xl)', 'var(--smz-leading)'],
      },
    },
  },
};
