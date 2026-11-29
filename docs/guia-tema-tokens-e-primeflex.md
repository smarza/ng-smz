# Guia: tema por tokens e migração PrimeFlex → Tailwind

Complemento do `docs/prompt-migracao-sem-primeng.md`, a partir da validação do app Comercial.

## 1. Escala tipográfica e de controle (apps com raiz 14px / `line-height` 1.2)

Os tokens do kit usam `rem` e assumem raiz 16px e `line-height` 1.5. Um app com outra base redefine os tokens no `theme.css`; nada mais precisa mudar:

```css
:root {
  --smz-font-sans: 'Source Sans 3', system-ui, sans-serif;
  --smz-leading: 1.2;
  --smz-text-xs: 0.75rem;  --smz-text-sm: 0.8125rem;  --smz-text-md: 0.875rem;
  --smz-text-lg: 1rem;     --smz-text-xl: 1.125rem;
  --smz-control-h-sm: 2rem; --smz-control-h: 2.25rem; --smz-control-h-lg: 2.75rem;
  --smz-control-px-sm: 0.625rem; --smz-control-px: 0.75rem; --smz-control-px-lg: 1.25rem;
}
```

`--smz-control-px` (padding horizontal de botões) e `--smz-input-px` (campos de formulário; padrão = `--smz-control-px`, ajuste só ele para aproximar do Aura, ex.: `0.625rem`) e `--smz-control-h*` (altura) controlam o "tamanho" de todos os campos de uma vez.

## 2. Cores semânticas (`success`, `warning`, `danger`)

Também são tokens (canais RGB). Para aproximar de outro design system, sobrescreva no `theme.css`, por exemplo (verde/laranja/vermelho 500 do Tailwind): `--smz-color-success: 34 197 94;` `--smz-color-warning: 249 115 22;` `--smz-color-danger: 239 68 68;` (e os `-hover`/`-active` correspondentes).

## 3. Variáveis legadas (`--surface-*`, `--gray-*`, `--text-color`, `--surface-border`…)

O `layout.scss` da `@ngx-smz/layout` define essas variáveis a partir dos tokens `--smz-*`. Se o app as redefine, o `theme.css` deve ser carregado **depois** de `styles.scss` no `angular.json` (ou, melhor, sobrescrever apenas os `--smz-*`, que as variáveis legadas já seguem).

## 4. PrimeFlex → Tailwind

Classes com o mesmo nome têm escalas diferentes. Espaçamento (`m*`, `p*`, `gap*`):

| PrimeFlex | valor | Tailwind equivalente |
|---|---|---|
| `*-1` | 0.25rem | `*-1` |
| `*-2` | 0.5rem | `*-2` |
| `*-3` | 1rem | `*-4` |
| `*-4` | 1.5rem | `*-6` |
| `*-5` | 3rem | `*-12` |
| `*-6` | 4rem | `*-16` |
| `*-7` | 5rem | `*-20` |
| `*-8` | 6rem | `*-24` |

Flex/grid: `flex-column` → `flex-col`; `justify-content-between` → `justify-between`; `justify-content-center` → `justify-center`; `align-items-center` → `items-center`; `flex-wrap`, `gap-*` iguais (aplicar a escala acima); `col-6` etc. → `grid` + `grid-cols-12` com `col-span-6`.

O app não pode sobrescrever `spacing` no Tailwind sem afetar o kit (que usa a escala padrão), por isso a reescrita das classes nos templates é necessária.
