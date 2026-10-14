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
 * Preset do @ngx-smz/ui-kit. Mapeia os tokens do tema (variaveis CSS --smz-*)
 * para utilitarios semanticos do Tailwind (bg-ui-primary, rounded-control, h-control...).
 * Cores levam o prefixo `ui-` (bg-ui-primary, text-ui-fg) para nao colidir com plugins ou temas do app
 * (ex.: tailwindcss-primeui define `primary`). Os valores vivem no arquivo de tema (themes/*.css), nunca aqui.
 */
module.exports = {
  theme: {
    extend: {
      colors,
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
      },
      borderRadius: {
        control: 'var(--smz-radius-control)',
        card: 'var(--smz-radius-card)',
        overlay: 'var(--smz-radius-overlay)',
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
