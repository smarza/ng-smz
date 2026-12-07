/** @type {import('tailwindcss').Config} */

export default {
  presets: [
    require('../../dist/ngx-smz-ui/tailwind.preset.js'),
    require('../ngx-smz-ui-kit/tailwind.preset.js'),
  ],
  content: [
    'projects/demos/src/**/*.{html,ts,tsx,js,jsx,mjs}',
    'projects/ngx-smz-ui-layout/src/**/*.{html,ts,tsx,js,jsx,mjs}',
    'projects/ngx-smz-ui/src/**/*.{html,ts,tsx,js,jsx,mjs}',
    'projects/ngx-smz-ui-kit/src/**/*.{html,ts}',
    // Os testes citam utilitários do vocabulário legado como dado (smz-theme migrate): fora do scan, como no pacote
    // publicado (o consumidor varre `fesm2022`, sem testes). Sem isso o verificador de tema acusa o demos (smarza/ng-smz#161).
    '!projects/**/*.spec.ts',
  ],
  plugins: [],
  theme: {
    screens: {
      sm: '576px',
      md: '768px',
      lg: '992px',
      xl: '1200px',
      '2xl': '1920px'
    },
    extend: {
      colors: {
        'surface-border': 'var(--surface-border)'
      },
      borderRadius: {
        '2xl': '1.5rem',
      },
      boxShadow: {
        'inset': 'inset 0px 0px 12px 0px rgba(0,0,0,0.15)',
      },
    },
  }
};