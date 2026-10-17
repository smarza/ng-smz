const channel = (name) => `rgb(var(--smz-color-${name}) / <alpha-value>)`;

const colorNames = [
  'primary', 'primary-hover', 'primary-active', 'on-primary',
  'danger', 'danger-hover', 'danger-active', 'on-danger',
  'success', 'success-hover', 'success-active', 'on-success',
  'warning', 'warning-hover', 'warning-active', 'on-warning',
  'surface-0', 'surface-1', 'surface-2', 'surface-3',
  'fg', 'fg-muted', 'fg-subtle',
  'line', 'line-strong',
  'focus',
];

const colors = Object.fromEntries(colorNames.map((name) => [`ui-${name}`, channel(name)]));

/**
 * Vocabulario herdado do `tailwindcss-primeui` (bg-primary, text-color, text-muted-color, bg-surface-100, border-surface,
 * rounded-border), mantido para os apps e layouts existentes. Mapeia para os mesmos tokens do tema; a escala `surface-N` e fixa.
 */
const surfaceScale = {
  0: '#ffffff', 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8',
  500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a', 950: '#020617',
};
const legacyColors = {
  primary: { DEFAULT: channel('primary'), contrast: channel('on-primary'), hover: channel('primary-hover'), active: channel('primary-active') },
  surface: { DEFAULT: channel('line'), ...surfaceScale },
  color: channel('fg'),
  'muted-color': channel('fg-muted'),
  'surface-border': channel('line'),
};

/**
 * Preset do @ngx-smz/ui-kit. Mapeia os tokens do tema (variaveis CSS --smz-*)
 * para utilitarios semanticos do Tailwind (bg-ui-primary, rounded-control, h-control...).
 * Cores levam o prefixo `ui-` (bg-ui-primary, text-ui-fg) para nao colidir com plugins ou temas do app
 * Os valores vivem no arquivo de tema (themes/*.css), nunca aqui.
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
      colors: { ...colors, ...legacyColors },
      fontFamily: {
        ui: 'var(--smz-font-sans)',
        'ui-mono': 'var(--smz-font-mono)',
      },
      fontSize: {
        'ui-xs': ['var(--smz-text-xs)', 'var(--smz-leading)'],
        'ui-sm': ['var(--smz-text-sm)', 'var(--smz-leading)'],
        'ui-md': ['var(--smz-text-md)', 'var(--smz-leading)'],
        'ui-lg': ['var(--smz-text-lg)', 'var(--smz-leading)'],
        'ui-xl': ['var(--smz-text-xl)', 'var(--smz-leading)'],
      },
      height: {
        'control-sm': 'var(--smz-control-h-sm)',
        control: 'var(--smz-control-h)',
        'control-lg': 'var(--smz-control-h-lg)',
      },
      minHeight: {
        'control-sm': 'var(--smz-control-h-sm)',
        control: 'var(--smz-control-h)',
        'control-lg': 'var(--smz-control-h-lg)',
      },
      padding: {
        'control-x-sm': 'var(--smz-control-px-sm)',
        'control-x': 'var(--smz-control-px)',
        'control-x-lg': 'var(--smz-control-px-lg)',
        'input-x-sm': 'var(--smz-input-px-sm)',
        'input-x': 'var(--smz-input-px)',
      },
      borderRadius: {
        control: 'var(--smz-radius-control)',
        card: 'var(--smz-radius-card)',
        overlay: 'var(--smz-radius-overlay)',
        border: 'var(--smz-radius-control)',
      },
      boxShadow: {
        card: 'var(--smz-shadow-card)',
        overlay: 'var(--smz-shadow-overlay)',
      },
      transitionDuration: {
        ui: 'var(--smz-duration)',
      },
    },
  },
};
