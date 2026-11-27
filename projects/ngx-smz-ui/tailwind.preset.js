/**
 * Preset Tailwind do `@ngx-smz/core`. Use junto com o preset do `@ngx-smz/ui-kit`, que traz os utilitários do tema
 * (`bg-ui-*`, `text-ui-*`, `rounded-control`...) e a escala `surface-50`...`surface-900`.
 *
 * - `important: true`: todos os utilitários saem com `!important`. Os componentes das libs foram escritos e conferidos
 *   assim; a opção sai na 22.0, junto com o vocabulário abaixo (ver o guia de migração).
 * - `colors`: vocabulário herdado do PrimeNG (`bg-surface-a`, `text-text-color`, `bg-primary-color`...), que aponta para
 *   as variáveis legadas (`--surface-a`, `--text-color`...). @deprecated: use os utilitários do tema do kit. Sai na 22.0.
 */
module.exports = {
  prefix: '',
  important: true,
  safelist: ['opacity-50', 'opacity-100'],
  theme: {
    extend: {
      colors: {
        "surface-a": "var(--surface-a)",
        "surface-b": "var(--surface-b)",
        "surface-c": "var(--surface-c)",
        "surface-d": "var(--surface-d)",
        "surface-e": "var(--surface-e)",
        "surface-f": "var(--surface-f)",
        "text-color": "var(--text-color)",
        "text-color-secondary": "var(--text-color-secondary)",
        "primary-color": "var(--primary-color)",
        "primary-color-text": "var(--primary-color-text)",
        "secondary-color": "var(--secondary-color)",
        "secondary-color-text": "var(--secondary-color-text)",
        "surface-ground": "var(--surface-ground)",
        "surface-section": "var(--surface-section)",
        "surface-card": "var(--surface-card)",
        "surface-overlay": "var(--surface-overlay)",
        "surface-border": "var(--surface-border)",
        "surface-hover": "var(--surface-hover)",
      },
      backgroundImage: {
        'gradient-radial-to-tr': 'radial-gradient(115% 90% at 0% 100%, var(--tw-gradient-stops))',
        'gradient-radial-to-tl': 'radial-gradient(115% 90% at 100% 100%, var(--tw-gradient-stops))',
        'gradient-radial-to-br': 'radial-gradient(90% 115% at 0% 0%, var(--tw-gradient-stops))',
        'gradient-radial-to-bl': 'radial-gradient(90% 115% at 100% 0%, var(--tw-gradient-stops))',
      }
    },
  },
}