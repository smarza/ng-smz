# Catálogo de tokens

<!-- ARQUIVO GERADO: não edite. Fonte: projects/ngx-smz-ui-kit/tokens/tokens.json. Gere de novo com `node scripts/build-token-catalog-doc.mjs`. -->

Lista de todos os tokens do contrato de tema, gerada de `projects/ngx-smz-ui-kit/tokens/tokens.json` (o mesmo arquivo publicado em `@ngx-smz/ui-kit/tokens/tokens.json`). Não edite este arquivo: altere o catálogo em `projects/ngx-smz-ui-kit/src/lib/theme/catalog`, rode `npm run build:design-tokens` e depois `node scripts/build-token-catalog-doc.mjs`.

Como ler:

- **Caminho** é o que se escreve no arquivo de tema, dentro da camada: `semantic.radius.control`, `components.button.fontWeight`. Em uma referência o caminho vai sem a camada: `'{radius.control}'`.
- **Variável CSS** é o que o motor emite. Primitivos não viram variável. Cores semânticas têm também a variável em canais RGB, mantida como alias na linha 21.x.
- **Padrão** é o valor do preset padrão. Quando o valor muda com o modo, aparecem o claro e o escuro.
- **Galeria** é o id da entrada da galeria de referência que mostra o componente (`design-system/gallery/<id>`).

## Resumo

| Camada | Tokens | Grupos |
|---|---|---|
| Primitivo | 592 | 28 |
| Semântico | 50 | 9 |
| Componente | 1696 | 72 |
| Total | 2338 | |

Versão do formato do catálogo (`$schemaVersion`): 1.

### Componentes

| Componente | Tokens | Galeria |
|---|---|---|
| [`access`](#c-access) | 20 | sem entrada na galeria |
| [`accordion`](#c-accordion) | 17 | `accordion` |
| [`autoComplete`](#c-auto-complete) | 37 | `auto-complete` |
| [`badge`](#c-badge) | 19 | `badge` |
| [`blockUi`](#c-block-ui) | 3 | `block-ui` |
| [`button`](#c-button) | 78 | `button` |
| [`card`](#c-card) | 10 | `card` |
| [`cardList`](#c-card-list) | 27 | `smz-cards` |
| [`chart`](#c-chart) | 4 | `smz-charts` |
| [`checkbox`](#c-checkbox) | 16 | `checkbox` |
| [`colorPicker`](#c-color-picker) | 8 | `color-picker` |
| [`comments`](#c-comments) | 1 | `smz-comments` |
| [`configurator`](#c-configurator) | 3 | `layout-configurator` |
| [`dataInfo`](#c-data-info) | 2 | `smz-data-info` |
| [`dataView`](#c-data-view) | 3 | `data-view` |
| [`datePicker`](#c-date-picker) | 74 | `date-picker` |
| [`dialog`](#c-dialog) | 34 | `dialog` |
| [`divider`](#c-divider) | 4 | `divider` |
| [`dock`](#c-dock) | 4 | `smz-dock` |
| [`document`](#c-document) | 29 | `smz-documents` |
| [`drawer`](#c-drawer) | 20 | `drawer` |
| [`dynamicDialog`](#c-dynamic-dialog) | 30 | `smz-dialogs`, `smz-ui-guides`, `smz-export-dialog` |
| [`easyTable`](#c-easy-table) | 22 | `easy-table` |
| [`eventTimeline`](#c-event-timeline) | 2 | `smz-timeline` |
| [`exportDialog`](#c-export-dialog) | 4 | `smz-export-dialog` |
| [`faqs`](#c-faqs) | 19 | `smz-faqs` |
| [`fileUpload`](#c-file-upload) | 32 | `file-upload` |
| [`floatLabel`](#c-float-label) | 6 | `float-label` |
| [`form`](#c-form) | 28 | `smz-forms` |
| [`gauge`](#c-gauge) | 7 | `smz-gauge` |
| [`iconField`](#c-icon-field) | 10 | `icon-field` |
| [`infoDate`](#c-info-date) | 8 | `smz-info-date` |
| [`input`](#c-input) | 24 | `input` |
| [`inputMask`](#c-input-mask) | 16 | `input-mask` |
| [`inputNumber`](#c-input-number) | 25 | `input-number` |
| [`layout`](#c-layout) | 107 | `layout-shell`, `layout-topbar`, `layout-menu`, `layout-footer` |
| [`layoutErrors`](#c-layout-errors) | 22 | `layout-errors` |
| [`listbox`](#c-listbox) | 28 | `listbox` |
| [`login`](#c-login) | 4 | `login` |
| [`menu`](#c-menu) | 29 | `menu` |
| [`message`](#c-message) | 21 | `message` |
| [`messages`](#c-messages) | 30 | `smz-messages` |
| [`multiSelect`](#c-multi-select) | 47 | `multi-select` |
| [`notifications`](#c-notifications) | 26 | `smz-notifications` |
| [`paginator`](#c-paginator) | 17 | `paginator` |
| [`panel`](#c-panel) | 23 | `panel` |
| [`password`](#c-password) | 29 | `password` |
| [`orderList`](#c-order-list) | 29 | `order-list` |
| [`pickList`](#c-pick-list) | 33 | `pick-list` |
| [`popover`](#c-popover) | 7 | `popover` |
| [`progressBar`](#c-progress-bar) | 8 | `progress-bar` |
| [`progressSpinner`](#c-progress-spinner) | 1 | `progress-spinner` |
| [`radioButton`](#c-radio-button) | 17 | `radio-button` |
| [`select`](#c-select) | 40 | `select` |
| [`selectButton`](#c-select-button) | 24 | `select-button` |
| [`skeleton`](#c-skeleton) | 3 | `skeleton` |
| [`splitter`](#c-splitter) | 10 | `splitter` |
| [`svg`](#c-svg) | 3 | `smz-svg` |
| [`table`](#c-table) | 80 | `smz-tables` |
| [`tabs`](#c-tabs) | 21 | `tabs` |
| [`tag`](#c-tag) | 17 | `tag` |
| [`themeEditor`](#c-theme-editor) | 99 | `smz-theme-editor` |
| [`timeline`](#c-timeline) | 9 | `timeline` |
| [`toast`](#c-toast) | 70 | `toast` |
| [`toggleSwitch`](#c-toggle-switch) | 14 | `toggle-switch` |
| [`toolbar`](#c-toolbar) | 6 | `toolbar` |
| [`tooltip`](#c-tooltip) | 41 | `tooltip` |
| [`tree`](#c-tree) | 48 | `tree`, `smz-trees` |
| [`treeSelect`](#c-tree-select) | 37 | `tree-select` |
| [`treeTable`](#c-tree-table) | 42 | `tree-table` |
| [`treeWithDetails`](#c-tree-with-details) | 7 | `smz-tree-with-details` |
| [`tenantSwitch`](#c-tenant-switch) | 1 | sem entrada na galeria |

## Camada primitiva

Paletas e escalas brutas. Não variam por modo e não viram variável CSS: existem para os semânticos e os temas referenciarem.

### Primitivo `white`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `white` | color | `#ffffff` | Branco |

### Primitivo `black`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `black` | color | `#000000` | Preto |

### Primitivo `slate`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `slate.50` | color | `#f8fafc` | Slate 50 |
| `slate.100` | color | `#f1f5f9` | Slate 100 |
| `slate.200` | color | `#e2e8f0` | Slate 200 |
| `slate.300` | color | `#cbd5e1` | Slate 300 |
| `slate.400` | color | `#94a3b8` | Slate 400 |
| `slate.500` | color | `#64748b` | Slate 500 |
| `slate.600` | color | `#475569` | Slate 600 |
| `slate.700` | color | `#334155` | Slate 700 |
| `slate.800` | color | `#1e293b` | Slate 800 |
| `slate.900` | color | `#0f172a` | Slate 900 |
| `slate.950` | color | `#020617` | Slate 950 |

### Primitivo `gray`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `gray.50` | color | `#f9fafb` | Gray 50 |
| `gray.100` | color | `#f3f4f6` | Gray 100 |
| `gray.200` | color | `#e5e7eb` | Gray 200 |
| `gray.300` | color | `#d1d5db` | Gray 300 |
| `gray.400` | color | `#9ca3af` | Gray 400 |
| `gray.500` | color | `#6b7280` | Gray 500 |
| `gray.600` | color | `#4b5563` | Gray 600 |
| `gray.700` | color | `#374151` | Gray 700 |
| `gray.800` | color | `#1f2937` | Gray 800 |
| `gray.900` | color | `#111827` | Gray 900 |
| `gray.950` | color | `#030712` | Gray 950 |

### Primitivo `blue`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `blue.50` | color | `#eff6ff` | Blue 50 |
| `blue.100` | color | `#dbeafe` | Blue 100 |
| `blue.200` | color | `#bfdbfe` | Blue 200 |
| `blue.300` | color | `#93c5fd` | Blue 300 |
| `blue.400` | color | `#60a5fa` | Blue 400 |
| `blue.500` | color | `#3b82f6` | Blue 500 |
| `blue.600` | color | `#2563eb` | Blue 600 |
| `blue.700` | color | `#1d4ed8` | Blue 700 |
| `blue.800` | color | `#1e40af` | Blue 800 |
| `blue.900` | color | `#1e3a8a` | Blue 900 |
| `blue.950` | color | `#172554` | Blue 950 |

### Primitivo `red`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `red.50` | color | `#fef2f2` | Red 50 |
| `red.100` | color | `#fee2e2` | Red 100 |
| `red.200` | color | `#fecaca` | Red 200 |
| `red.300` | color | `#fca5a5` | Red 300 |
| `red.400` | color | `#f87171` | Red 400 |
| `red.500` | color | `#ef4444` | Red 500 |
| `red.600` | color | `#dc2626` | Red 600 |
| `red.700` | color | `#b91c1c` | Red 700 |
| `red.800` | color | `#991b1b` | Red 800 |
| `red.900` | color | `#7f1d1d` | Red 900 |
| `red.950` | color | `#450a0a` | Red 950 |

### Primitivo `green`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `green.50` | color | `#f0fdf4` | Green 50 |
| `green.100` | color | `#dcfce7` | Green 100 |
| `green.200` | color | `#bbf7d0` | Green 200 |
| `green.300` | color | `#86efac` | Green 300 |
| `green.400` | color | `#4ade80` | Green 400 |
| `green.500` | color | `#22c55e` | Green 500 |
| `green.600` | color | `#16a34a` | Green 600 |
| `green.700` | color | `#15803d` | Green 700 |
| `green.800` | color | `#166534` | Green 800 |
| `green.900` | color | `#14532d` | Green 900 |
| `green.950` | color | `#052e16` | Green 950 |

### Primitivo `amber`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `amber.50` | color | `#fffbeb` | Amber 50 |
| `amber.100` | color | `#fef3c7` | Amber 100 |
| `amber.200` | color | `#fde68a` | Amber 200 |
| `amber.300` | color | `#fcd34d` | Amber 300 |
| `amber.400` | color | `#fbbf24` | Amber 400 |
| `amber.500` | color | `#f59e0b` | Amber 500 |
| `amber.600` | color | `#d97706` | Amber 600 |
| `amber.700` | color | `#b45309` | Amber 700 |
| `amber.800` | color | `#92400e` | Amber 800 |
| `amber.900` | color | `#78350f` | Amber 900 |
| `amber.950` | color | `#451a03` | Amber 950 |

### Primitivo `emerald`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `emerald.50` | color | `#ecfdf5` | Emerald 50 |
| `emerald.100` | color | `#d1fae5` | Emerald 100 |
| `emerald.200` | color | `#a7f3d0` | Emerald 200 |
| `emerald.300` | color | `#6ee7b7` | Emerald 300 |
| `emerald.400` | color | `#34d399` | Emerald 400 |
| `emerald.500` | color | `#10b981` | Emerald 500 |
| `emerald.600` | color | `#059669` | Emerald 600 |
| `emerald.700` | color | `#047857` | Emerald 700 |
| `emerald.800` | color | `#065f46` | Emerald 800 |
| `emerald.900` | color | `#064e3b` | Emerald 900 |
| `emerald.950` | color | `#022c22` | Emerald 950 |

### Primitivo `lime`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `lime.50` | color | `#f7fee7` | Lime 50 |
| `lime.100` | color | `#ecfccb` | Lime 100 |
| `lime.200` | color | `#d9f99d` | Lime 200 |
| `lime.300` | color | `#bef264` | Lime 300 |
| `lime.400` | color | `#a3e635` | Lime 400 |
| `lime.500` | color | `#84cc16` | Lime 500 |
| `lime.600` | color | `#65a30d` | Lime 600 |
| `lime.700` | color | `#4d7c0f` | Lime 700 |
| `lime.800` | color | `#3f6212` | Lime 800 |
| `lime.900` | color | `#365314` | Lime 900 |
| `lime.950` | color | `#1a2e05` | Lime 950 |

### Primitivo `orange`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `orange.50` | color | `#fff7ed` | Orange 50 |
| `orange.100` | color | `#ffedd5` | Orange 100 |
| `orange.200` | color | `#fed7aa` | Orange 200 |
| `orange.300` | color | `#fdba74` | Orange 300 |
| `orange.400` | color | `#fb923c` | Orange 400 |
| `orange.500` | color | `#f97316` | Orange 500 |
| `orange.600` | color | `#ea580c` | Orange 600 |
| `orange.700` | color | `#c2410c` | Orange 700 |
| `orange.800` | color | `#9a3412` | Orange 800 |
| `orange.900` | color | `#7c2d12` | Orange 900 |
| `orange.950` | color | `#431407` | Orange 950 |

### Primitivo `yellow`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `yellow.50` | color | `#fefce8` | Yellow 50 |
| `yellow.100` | color | `#fef9c3` | Yellow 100 |
| `yellow.200` | color | `#fef08a` | Yellow 200 |
| `yellow.300` | color | `#fde047` | Yellow 300 |
| `yellow.400` | color | `#facc15` | Yellow 400 |
| `yellow.500` | color | `#eab308` | Yellow 500 |
| `yellow.600` | color | `#ca8a04` | Yellow 600 |
| `yellow.700` | color | `#a16207` | Yellow 700 |
| `yellow.800` | color | `#854d0e` | Yellow 800 |
| `yellow.900` | color | `#713f12` | Yellow 900 |
| `yellow.950` | color | `#422006` | Yellow 950 |

### Primitivo `teal`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `teal.50` | color | `#f0fdfa` | Teal 50 |
| `teal.100` | color | `#ccfbf1` | Teal 100 |
| `teal.200` | color | `#99f6e4` | Teal 200 |
| `teal.300` | color | `#5eead4` | Teal 300 |
| `teal.400` | color | `#2dd4bf` | Teal 400 |
| `teal.500` | color | `#14b8a6` | Teal 500 |
| `teal.600` | color | `#0d9488` | Teal 600 |
| `teal.700` | color | `#0f766e` | Teal 700 |
| `teal.800` | color | `#115e59` | Teal 800 |
| `teal.900` | color | `#134e4a` | Teal 900 |
| `teal.950` | color | `#042f2e` | Teal 950 |

### Primitivo `cyan`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `cyan.50` | color | `#ecfeff` | Cyan 50 |
| `cyan.100` | color | `#cffafe` | Cyan 100 |
| `cyan.200` | color | `#a5f3fc` | Cyan 200 |
| `cyan.300` | color | `#67e8f9` | Cyan 300 |
| `cyan.400` | color | `#22d3ee` | Cyan 400 |
| `cyan.500` | color | `#06b6d4` | Cyan 500 |
| `cyan.600` | color | `#0891b2` | Cyan 600 |
| `cyan.700` | color | `#0e7490` | Cyan 700 |
| `cyan.800` | color | `#155e75` | Cyan 800 |
| `cyan.900` | color | `#164e63` | Cyan 900 |
| `cyan.950` | color | `#083344` | Cyan 950 |

### Primitivo `sky`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `sky.50` | color | `#f0f9ff` | Sky 50 |
| `sky.100` | color | `#e0f2fe` | Sky 100 |
| `sky.200` | color | `#bae6fd` | Sky 200 |
| `sky.300` | color | `#7dd3fc` | Sky 300 |
| `sky.400` | color | `#38bdf8` | Sky 400 |
| `sky.500` | color | `#0ea5e9` | Sky 500 |
| `sky.600` | color | `#0284c7` | Sky 600 |
| `sky.700` | color | `#0369a1` | Sky 700 |
| `sky.800` | color | `#075985` | Sky 800 |
| `sky.900` | color | `#0c4a6e` | Sky 900 |
| `sky.950` | color | `#082f49` | Sky 950 |

### Primitivo `indigo`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `indigo.50` | color | `#eef2ff` | Indigo 50 |
| `indigo.100` | color | `#e0e7ff` | Indigo 100 |
| `indigo.200` | color | `#c7d2fe` | Indigo 200 |
| `indigo.300` | color | `#a5b4fc` | Indigo 300 |
| `indigo.400` | color | `#818cf8` | Indigo 400 |
| `indigo.500` | color | `#6366f1` | Indigo 500 |
| `indigo.600` | color | `#4f46e5` | Indigo 600 |
| `indigo.700` | color | `#4338ca` | Indigo 700 |
| `indigo.800` | color | `#3730a3` | Indigo 800 |
| `indigo.900` | color | `#312e81` | Indigo 900 |
| `indigo.950` | color | `#1e1b4b` | Indigo 950 |

### Primitivo `violet`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `violet.50` | color | `#f5f3ff` | Violet 50 |
| `violet.100` | color | `#ede9fe` | Violet 100 |
| `violet.200` | color | `#ddd6fe` | Violet 200 |
| `violet.300` | color | `#c4b5fd` | Violet 300 |
| `violet.400` | color | `#a78bfa` | Violet 400 |
| `violet.500` | color | `#8b5cf6` | Violet 500 |
| `violet.600` | color | `#7c3aed` | Violet 600 |
| `violet.700` | color | `#6d28d9` | Violet 700 |
| `violet.800` | color | `#5b21b6` | Violet 800 |
| `violet.900` | color | `#4c1d95` | Violet 900 |
| `violet.950` | color | `#2e1065` | Violet 950 |

### Primitivo `purple`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `purple.50` | color | `#faf5ff` | Purple 50 |
| `purple.100` | color | `#f3e8ff` | Purple 100 |
| `purple.200` | color | `#e9d5ff` | Purple 200 |
| `purple.300` | color | `#d8b4fe` | Purple 300 |
| `purple.400` | color | `#c084fc` | Purple 400 |
| `purple.500` | color | `#a855f7` | Purple 500 |
| `purple.600` | color | `#9333ea` | Purple 600 |
| `purple.700` | color | `#7e22ce` | Purple 700 |
| `purple.800` | color | `#6b21a8` | Purple 800 |
| `purple.900` | color | `#581c87` | Purple 900 |
| `purple.950` | color | `#3b0764` | Purple 950 |

### Primitivo `fuchsia`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `fuchsia.50` | color | `#fdf4ff` | Fuchsia 50 |
| `fuchsia.100` | color | `#fae8ff` | Fuchsia 100 |
| `fuchsia.200` | color | `#f5d0fe` | Fuchsia 200 |
| `fuchsia.300` | color | `#f0abfc` | Fuchsia 300 |
| `fuchsia.400` | color | `#e879f9` | Fuchsia 400 |
| `fuchsia.500` | color | `#d946ef` | Fuchsia 500 |
| `fuchsia.600` | color | `#c026d3` | Fuchsia 600 |
| `fuchsia.700` | color | `#a21caf` | Fuchsia 700 |
| `fuchsia.800` | color | `#86198f` | Fuchsia 800 |
| `fuchsia.900` | color | `#701a75` | Fuchsia 900 |
| `fuchsia.950` | color | `#4a044e` | Fuchsia 950 |

### Primitivo `pink`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `pink.50` | color | `#fdf2f8` | Pink 50 |
| `pink.100` | color | `#fce7f3` | Pink 100 |
| `pink.200` | color | `#fbcfe8` | Pink 200 |
| `pink.300` | color | `#f9a8d4` | Pink 300 |
| `pink.400` | color | `#f472b6` | Pink 400 |
| `pink.500` | color | `#ec4899` | Pink 500 |
| `pink.600` | color | `#db2777` | Pink 600 |
| `pink.700` | color | `#be185d` | Pink 700 |
| `pink.800` | color | `#9d174d` | Pink 800 |
| `pink.900` | color | `#831843` | Pink 900 |
| `pink.950` | color | `#500724` | Pink 950 |

### Primitivo `rose`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `rose.50` | color | `#fff1f2` | Rose 50 |
| `rose.100` | color | `#ffe4e6` | Rose 100 |
| `rose.200` | color | `#fecdd3` | Rose 200 |
| `rose.300` | color | `#fda4af` | Rose 300 |
| `rose.400` | color | `#fb7185` | Rose 400 |
| `rose.500` | color | `#f43f5e` | Rose 500 |
| `rose.600` | color | `#e11d48` | Rose 600 |
| `rose.700` | color | `#be123c` | Rose 700 |
| `rose.800` | color | `#9f1239` | Rose 800 |
| `rose.900` | color | `#881337` | Rose 900 |
| `rose.950` | color | `#4c0519` | Rose 950 |

### Primitivo `zinc`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `zinc.50` | color | `#fafafa` | Zinc 50 |
| `zinc.100` | color | `#f4f4f5` | Zinc 100 |
| `zinc.200` | color | `#e4e4e7` | Zinc 200 |
| `zinc.300` | color | `#d4d4d8` | Zinc 300 |
| `zinc.400` | color | `#a1a1aa` | Zinc 400 |
| `zinc.500` | color | `#71717a` | Zinc 500 |
| `zinc.600` | color | `#52525b` | Zinc 600 |
| `zinc.700` | color | `#3f3f46` | Zinc 700 |
| `zinc.800` | color | `#27272a` | Zinc 800 |
| `zinc.900` | color | `#18181b` | Zinc 900 |
| `zinc.950` | color | `#09090b` | Zinc 950 |

### Primitivo `neutral`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `neutral.50` | color | `#fafafa` | Neutral 50 |
| `neutral.100` | color | `#f5f5f5` | Neutral 100 |
| `neutral.200` | color | `#e5e5e5` | Neutral 200 |
| `neutral.300` | color | `#d4d4d4` | Neutral 300 |
| `neutral.400` | color | `#a3a3a3` | Neutral 400 |
| `neutral.500` | color | `#737373` | Neutral 500 |
| `neutral.600` | color | `#525252` | Neutral 600 |
| `neutral.700` | color | `#404040` | Neutral 700 |
| `neutral.800` | color | `#262626` | Neutral 800 |
| `neutral.900` | color | `#171717` | Neutral 900 |
| `neutral.950` | color | `#0a0a0a` | Neutral 950 |

### Primitivo `stone`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `stone.50` | color | `#fafaf9` | Stone 50 |
| `stone.100` | color | `#f5f5f4` | Stone 100 |
| `stone.200` | color | `#e7e5e4` | Stone 200 |
| `stone.300` | color | `#d6d3d1` | Stone 300 |
| `stone.400` | color | `#a8a29e` | Stone 400 |
| `stone.500` | color | `#78716c` | Stone 500 |
| `stone.600` | color | `#57534e` | Stone 600 |
| `stone.700` | color | `#44403c` | Stone 700 |
| `stone.800` | color | `#292524` | Stone 800 |
| `stone.900` | color | `#1c1917` | Stone 900 |
| `stone.950` | color | `#0c0a09` | Stone 950 |

### Primitivo `soho`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `soho.50` | color | `#ececec` | Soho 50 |
| `soho.100` | color | `#dedfdf` | Soho 100 |
| `soho.200` | color | `#c4c4c6` | Soho 200 |
| `soho.300` | color | `#adaeb0` | Soho 300 |
| `soho.400` | color | `#97979b` | Soho 400 |
| `soho.500` | color | `#7f8084` | Soho 500 |
| `soho.600` | color | `#6a6b70` | Soho 600 |
| `soho.700` | color | `#55565b` | Soho 700 |
| `soho.800` | color | `#3f4046` | Soho 800 |
| `soho.900` | color | `#2c2c34` | Soho 900 |
| `soho.950` | color | `#16161d` | Soho 950 |

### Primitivo `viva`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `viva.50` | color | `#f3f3f3` | Viva 50 |
| `viva.100` | color | `#e7e7e8` | Viva 100 |
| `viva.200` | color | `#cfd0d0` | Viva 200 |
| `viva.300` | color | `#b7b8b9` | Viva 300 |
| `viva.400` | color | `#9fa1a1` | Viva 400 |
| `viva.500` | color | `#87898a` | Viva 500 |
| `viva.600` | color | `#6e7173` | Viva 600 |
| `viva.700` | color | `#565a5b` | Viva 700 |
| `viva.800` | color | `#3e4244` | Viva 800 |
| `viva.900` | color | `#262b2c` | Viva 900 |
| `viva.950` | color | `#0e1315` | Viva 950 |

### Primitivo `ocean`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `ocean.50` | color | `#fbfcfc` | Ocean 50 |
| `ocean.100` | color | `#F7F9F8` | Ocean 100 |
| `ocean.200` | color | `#EFF3F2` | Ocean 200 |
| `ocean.300` | color | `#DADEDD` | Ocean 300 |
| `ocean.400` | color | `#B1B7B6` | Ocean 400 |
| `ocean.500` | color | `#828787` | Ocean 500 |
| `ocean.600` | color | `#5F7274` | Ocean 600 |
| `ocean.700` | color | `#415B61` | Ocean 700 |
| `ocean.800` | color | `#29444E` | Ocean 800 |
| `ocean.900` | color | `#183240` | Ocean 900 |
| `ocean.950` | color | `#0c1920` | Ocean 950 |

### Primitivo `chart`

| Caminho | Tipo | Padrão | Descrição |
|---|---|---|---|
| `chart.bright1.1` | color | `#01A5E4` | Paleta de gráfico Bright1, cor 1 |
| `chart.bright1.2` | color | `#8DD7BF` | Paleta de gráfico Bright1, cor 2 |
| `chart.bright1.3` | color | `#FF96C5` | Paleta de gráfico Bright1, cor 3 |
| `chart.bright1.4` | color | `#FF5768` | Paleta de gráfico Bright1, cor 4 |
| `chart.bright1.5` | color | `#FFBF65` | Paleta de gráfico Bright1, cor 5 |
| `chart.bright2.1` | color | `#FC6328` | Paleta de gráfico Bright2, cor 1 |
| `chart.bright2.2` | color | `#FFD872` | Paleta de gráfico Bright2, cor 2 |
| `chart.bright2.3` | color | `#F2D4CC` | Paleta de gráfico Bright2, cor 3 |
| `chart.bright2.4` | color | `#E77577` | Paleta de gráfico Bright2, cor 4 |
| `chart.bright2.5` | color | `#6C88C4` | Paleta de gráfico Bright2, cor 5 |
| `chart.bright3.1` | color | `#C05780` | Paleta de gráfico Bright3, cor 1 |
| `chart.bright3.2` | color | `#FF828B` | Paleta de gráfico Bright3, cor 2 |
| `chart.bright3.3` | color | `#E7C582` | Paleta de gráfico Bright3, cor 3 |
| `chart.bright3.4` | color | `#00B0BA` | Paleta de gráfico Bright3, cor 4 |
| `chart.bright3.5` | color | `#0065A2` | Paleta de gráfico Bright3, cor 5 |
| `chart.bright4.1` | color | `#00CDAC` | Paleta de gráfico Bright4, cor 1 |
| `chart.bright4.2` | color | `#FF6F68` | Paleta de gráfico Bright4, cor 2 |
| `chart.bright4.3` | color | `#FFDACC` | Paleta de gráfico Bright4, cor 3 |
| `chart.bright4.4` | color | `#FF60A8` | Paleta de gráfico Bright4, cor 4 |
| `chart.bright4.5` | color | `#CFF800` | Paleta de gráfico Bright4, cor 5 |
| `chart.bright5.1` | color | `#FF5C77` | Paleta de gráfico Bright5, cor 1 |
| `chart.bright5.2` | color | `#4DD091` | Paleta de gráfico Bright5, cor 2 |
| `chart.bright5.3` | color | `#FFEC59` | Paleta de gráfico Bright5, cor 3 |
| `chart.bright5.4` | color | `#FFA23A` | Paleta de gráfico Bright5, cor 4 |
| `chart.bright5.5` | color | `#74737A` | Paleta de gráfico Bright5, cor 5 |
| `chart.spring1.1` | color | `#AFDDD5` | Paleta de gráfico Spring1, cor 1 |
| `chart.spring1.2` | color | `#FFA700` | Paleta de gráfico Spring1, cor 2 |
| `chart.spring1.3` | color | `#FFCCDD` | Paleta de gráfico Spring1, cor 3 |
| `chart.spring1.4` | color | `#F56093` | Paleta de gráfico Spring1, cor 4 |
| `chart.spring1.5` | color | `#64864A` | Paleta de gráfico Spring1, cor 5 |
| `chart.spring2.1` | color | `#DFE6E6` | Paleta de gráfico Spring2, cor 1 |
| `chart.spring2.2` | color | `#EFDEC0` | Paleta de gráfico Spring2, cor 2 |
| `chart.spring2.3` | color | `#FF7E5A` | Paleta de gráfico Spring2, cor 3 |
| `chart.spring2.4` | color | `#FFBD00` | Paleta de gráfico Spring2, cor 4 |
| `chart.spring2.5` | color | `#7DB954` | Paleta de gráfico Spring2, cor 5 |
| `chart.spring3.1` | color | `#FEDDCB` | Paleta de gráfico Spring3, cor 1 |
| `chart.spring3.2` | color | `#FFC700` | Paleta de gráfico Spring3, cor 2 |
| `chart.spring3.3` | color | `#CEE8E5` | Paleta de gráfico Spring3, cor 3 |
| `chart.spring3.4` | color | `#C6C598` | Paleta de gráfico Spring3, cor 4 |
| `chart.spring3.5` | color | `#FEE100` | Paleta de gráfico Spring3, cor 5 |
| `chart.spring4.1` | color | `#FAC4C4` | Paleta de gráfico Spring4, cor 1 |
| `chart.spring4.2` | color | `#E9E7AD` | Paleta de gráfico Spring4, cor 2 |
| `chart.spring4.3` | color | `#FDBB9F` | Paleta de gráfico Spring4, cor 3 |
| `chart.spring4.4` | color | `#FFFFFF` | Paleta de gráfico Spring4, cor 4 |
| `chart.spring4.5` | color | `#EADCC3` | Paleta de gráfico Spring4, cor 5 |
| `chart.spring5.1` | color | `#EEF3B4` | Paleta de gráfico Spring5, cor 1 |
| `chart.spring5.2` | color | `#FFB27B` | Paleta de gráfico Spring5, cor 2 |
| `chart.spring5.3` | color | `#FF284B` | Paleta de gráfico Spring5, cor 3 |
| `chart.spring5.4` | color | `#7ABAA1` | Paleta de gráfico Spring5, cor 4 |
| `chart.spring5.5` | color | `#CFEAE4` | Paleta de gráfico Spring5, cor 5 |
| `chart.summer1.1` | color | `#53CFDA` | Paleta de gráfico Summer1, cor 1 |
| `chart.summer1.2` | color | `#EFF2E6` | Paleta de gráfico Summer1, cor 2 |
| `chart.summer1.3` | color | `#FF7994` | Paleta de gráfico Summer1, cor 3 |
| `chart.summer1.4` | color | `#FFC900` | Paleta de gráfico Summer1, cor 4 |
| `chart.summer1.5` | color | `#FFED00` | Paleta de gráfico Summer1, cor 5 |
| `chart.summer2.1` | color | `#FF8860` | Paleta de gráfico Summer2, cor 1 |
| `chart.summer2.2` | color | `#F7D635` | Paleta de gráfico Summer2, cor 2 |
| `chart.summer2.3` | color | `#D6E8D9` | Paleta de gráfico Summer2, cor 3 |
| `chart.summer2.4` | color | `#F1C9C2` | Paleta de gráfico Summer2, cor 4 |
| `chart.summer2.5` | color | `#1F3D51` | Paleta de gráfico Summer2, cor 5 |
| `chart.summer3.1` | color | `#FF3747` | Paleta de gráfico Summer3, cor 1 |
| `chart.summer3.2` | color | `#FF8B0F` | Paleta de gráfico Summer3, cor 2 |
| `chart.summer3.3` | color | `#FFD600` | Paleta de gráfico Summer3, cor 3 |
| `chart.summer3.4` | color | `#EAE45F` | Paleta de gráfico Summer3, cor 4 |
| `chart.summer3.5` | color | `#DDF5C2` | Paleta de gráfico Summer3, cor 5 |
| `chart.summer4.1` | color | `#FF458F` | Paleta de gráfico Summer4, cor 1 |
| `chart.summer4.2` | color | `#FF8352` | Paleta de gráfico Summer4, cor 2 |
| `chart.summer4.3` | color | `#DEE500` | Paleta de gráfico Summer4, cor 3 |
| `chart.summer4.4` | color | `#00E1DF` | Paleta de gráfico Summer4, cor 4 |
| `chart.summer4.5` | color | `#00C3AF` | Paleta de gráfico Summer4, cor 5 |
| `chart.summer5.1` | color | `#EDF7DD` | Paleta de gráfico Summer5, cor 1 |
| `chart.summer5.2` | color | `#4FCBBB` | Paleta de gráfico Summer5, cor 2 |
| `chart.summer5.3` | color | `#2494CC` | Paleta de gráfico Summer5, cor 3 |
| `chart.summer5.4` | color | `#EF39A7` | Paleta de gráfico Summer5, cor 4 |
| `chart.summer5.5` | color | `#FFAE90` | Paleta de gráfico Summer5, cor 5 |
| `chart.pastel1.1` | color | `#ABDEE6` | Paleta de gráfico Pastel1, cor 1 |
| `chart.pastel1.2` | color | `#CBAACB` | Paleta de gráfico Pastel1, cor 2 |
| `chart.pastel1.3` | color | `#FFFFB5` | Paleta de gráfico Pastel1, cor 3 |
| `chart.pastel1.4` | color | `#FFCCB6` | Paleta de gráfico Pastel1, cor 4 |
| `chart.pastel1.5` | color | `#F3B0C3` | Paleta de gráfico Pastel1, cor 5 |
| `chart.pastel2.1` | color | `#FF968A` | Paleta de gráfico Pastel2, cor 1 |
| `chart.pastel2.2` | color | `#FFAEA5` | Paleta de gráfico Pastel2, cor 2 |
| `chart.pastel2.3` | color | `#FFC5BF` | Paleta de gráfico Pastel2, cor 3 |
| `chart.pastel2.4` | color | `#F6EAC2` | Paleta de gráfico Pastel2, cor 4 |
| `chart.pastel2.5` | color | `#ECD5E3` | Paleta de gráfico Pastel2, cor 5 |
| `chart.pastel3.1` | color | `#FF968A` | Paleta de gráfico Pastel3, cor 1 |
| `chart.pastel3.2` | color | `#FFAEA5` | Paleta de gráfico Pastel3, cor 2 |
| `chart.pastel3.3` | color | `#FFC5BF` | Paleta de gráfico Pastel3, cor 3 |
| `chart.pastel3.4` | color | `#FFD8BE` | Paleta de gráfico Pastel3, cor 4 |
| `chart.pastel3.5` | color | `#FFC8A2` | Paleta de gráfico Pastel3, cor 5 |
| `chart.pastel4.1` | color | `#D4F0F0` | Paleta de gráfico Pastel4, cor 1 |
| `chart.pastel4.2` | color | `#8FCACA` | Paleta de gráfico Pastel4, cor 2 |
| `chart.pastel4.3` | color | `#CCE2CB` | Paleta de gráfico Pastel4, cor 3 |
| `chart.pastel4.4` | color | `#B6CFB6` | Paleta de gráfico Pastel4, cor 4 |
| `chart.pastel4.5` | color | `#97C1A9` | Paleta de gráfico Pastel4, cor 5 |
| `chart.pastel5.1` | color | `#FCB9AA` | Paleta de gráfico Pastel5, cor 1 |
| `chart.pastel5.2` | color | `#FFDBCC` | Paleta de gráfico Pastel5, cor 2 |
| `chart.pastel5.3` | color | `#ECEAE4` | Paleta de gráfico Pastel5, cor 3 |
| `chart.pastel5.4` | color | `#A2E1DB` | Paleta de gráfico Pastel5, cor 4 |
| `chart.pastel5.5` | color | `#55CBCD` | Paleta de gráfico Pastel5, cor 5 |
| `chart.winter1.1` | color | `#445A67` | Paleta de gráfico Winter1, cor 1 |
| `chart.winter1.2` | color | `#57838D` | Paleta de gráfico Winter1, cor 2 |
| `chart.winter1.3` | color | `#B4C9C7` | Paleta de gráfico Winter1, cor 3 |
| `chart.winter1.4` | color | `#F3BFB3` | Paleta de gráfico Winter1, cor 4 |
| `chart.winter1.5` | color | `#CCADB2` | Paleta de gráfico Winter1, cor 5 |
| `chart.winter2.1` | color | `#FFEFFF` | Paleta de gráfico Winter2, cor 1 |
| `chart.winter2.2` | color | `#F6F7FB` | Paleta de gráfico Winter2, cor 2 |
| `chart.winter2.3` | color | `#E0F8F5` | Paleta de gráfico Winter2, cor 3 |
| `chart.winter2.4` | color | `#BEEDE5` | Paleta de gráfico Winter2, cor 4 |
| `chart.winter2.5` | color | `#A7D9C9` | Paleta de gráfico Winter2, cor 5 |
| `chart.winter3.1` | color | `#50B4D8` | Paleta de gráfico Winter3, cor 1 |
| `chart.winter3.2` | color | `#9EDDEF` | Paleta de gráfico Winter3, cor 2 |
| `chart.winter3.3` | color | `#F7E5D7` | Paleta de gráfico Winter3, cor 3 |
| `chart.winter3.4` | color | `#D7E2EA` | Paleta de gráfico Winter3, cor 4 |
| `chart.winter3.5` | color | `#96B3C2` | Paleta de gráfico Winter3, cor 5 |
| `chart.winter4.1` | color | `#FFDAD1` | Paleta de gráfico Winter4, cor 1 |
| `chart.winter4.2` | color | `#FFEDDA` | Paleta de gráfico Winter4, cor 2 |
| `chart.winter4.3` | color | `#CAB3C1` | Paleta de gráfico Winter4, cor 3 |
| `chart.winter4.4` | color | `#6E7B8F` | Paleta de gráfico Winter4, cor 4 |
| `chart.winter4.5` | color | `#2E3332` | Paleta de gráfico Winter4, cor 5 |
| `chart.winter5.1` | color | `#C29BA3` | Paleta de gráfico Winter5, cor 1 |
| `chart.winter5.2` | color | `#E3BFB7` | Paleta de gráfico Winter5, cor 2 |
| `chart.winter5.3` | color | `#FFE4C9` | Paleta de gráfico Winter5, cor 3 |
| `chart.winter5.4` | color | `#B7EAF7` | Paleta de gráfico Winter5, cor 4 |
| `chart.winter5.5` | color | `#8A9BA7` | Paleta de gráfico Winter5, cor 5 |
| `chart.gemstone1.1` | color | `#53051D` | Paleta de gráfico Gemstone1, cor 1 |
| `chart.gemstone1.2` | color | `#9E1C5C` | Paleta de gráfico Gemstone1, cor 2 |
| `chart.gemstone1.3` | color | `#EF70AA` | Paleta de gráfico Gemstone1, cor 3 |
| `chart.gemstone1.4` | color | `#FF8C94` | Paleta de gráfico Gemstone1, cor 4 |
| `chart.gemstone1.5` | color | `#F12761` | Paleta de gráfico Gemstone1, cor 5 |
| `chart.gemstone2.1` | color | `#00C6C7` | Paleta de gráfico Gemstone2, cor 1 |
| `chart.gemstone2.2` | color | `#96D5E2` | Paleta de gráfico Gemstone2, cor 2 |
| `chart.gemstone2.3` | color | `#00ACA5` | Paleta de gráfico Gemstone2, cor 3 |
| `chart.gemstone2.4` | color | `#006F60` | Paleta de gráfico Gemstone2, cor 4 |
| `chart.gemstone2.5` | color | `#005245` | Paleta de gráfico Gemstone2, cor 5 |
| `chart.gemstone3.1` | color | `#EEAC4D` | Paleta de gráfico Gemstone3, cor 1 |
| `chart.gemstone3.2` | color | `#FFF2C3` | Paleta de gráfico Gemstone3, cor 2 |
| `chart.gemstone3.3` | color | `#EE84B3` | Paleta de gráfico Gemstone3, cor 3 |
| `chart.gemstone3.4` | color | `#740E4C` | Paleta de gráfico Gemstone3, cor 4 |
| `chart.gemstone3.5` | color | `#E2035D` | Paleta de gráfico Gemstone3, cor 5 |
| `chart.gemstone4.1` | color | `#B57E79` | Paleta de gráfico Gemstone4, cor 1 |
| `chart.gemstone4.2` | color | `#FF6F68` | Paleta de gráfico Gemstone4, cor 2 |
| `chart.gemstone4.3` | color | `#00E9E7` | Paleta de gráfico Gemstone4, cor 3 |
| `chart.gemstone4.4` | color | `#006072` | Paleta de gráfico Gemstone4, cor 4 |
| `chart.gemstone4.5` | color | `#5C2A2E` | Paleta de gráfico Gemstone4, cor 5 |
| `chart.gemstone5.1` | color | `#20503E` | Paleta de gráfico Gemstone5, cor 1 |
| `chart.gemstone5.2` | color | `#187B30` | Paleta de gráfico Gemstone5, cor 2 |
| `chart.gemstone5.3` | color | `#75E0B0` | Paleta de gráfico Gemstone5, cor 3 |
| `chart.gemstone5.4` | color | `#2D8498` | Paleta de gráfico Gemstone5, cor 4 |
| `chart.gemstone5.5` | color | `#4CB0A6` | Paleta de gráfico Gemstone5, cor 5 |
| `chart.autumn1.1` | color | `#57291F` | Paleta de gráfico Autumn1, cor 1 |
| `chart.autumn1.2` | color | `#C0413B` | Paleta de gráfico Autumn1, cor 2 |
| `chart.autumn1.3` | color | `#D77B5F` | Paleta de gráfico Autumn1, cor 3 |
| `chart.autumn1.4` | color | `#FF9200` | Paleta de gráfico Autumn1, cor 4 |
| `chart.autumn1.5` | color | `#FFCD73` | Paleta de gráfico Autumn1, cor 5 |
| `chart.autumn2.1` | color | `#F7E5BF` | Paleta de gráfico Autumn2, cor 1 |
| `chart.autumn2.2` | color | `#C87505` | Paleta de gráfico Autumn2, cor 2 |
| `chart.autumn2.3` | color | `#F18E3F` | Paleta de gráfico Autumn2, cor 3 |
| `chart.autumn2.4` | color | `#E59579` | Paleta de gráfico Autumn2, cor 4 |
| `chart.autumn2.5` | color | `#C14C32` | Paleta de gráfico Autumn2, cor 5 |
| `chart.autumn3.1` | color | `#80003A` | Paleta de gráfico Autumn3, cor 1 |
| `chart.autumn3.2` | color | `#8CB5B5` | Paleta de gráfico Autumn3, cor 2 |
| `chart.autumn3.3` | color | `#6C3400` | Paleta de gráfico Autumn3, cor 3 |
| `chart.autumn3.4` | color | `#FFA400` | Paleta de gráfico Autumn3, cor 4 |
| `chart.autumn3.5` | color | `#EC410B` | Paleta de gráfico Autumn3, cor 5 |
| `chart.autumn4.1` | color | `#E63400` | Paleta de gráfico Autumn4, cor 1 |
| `chart.autumn4.2` | color | `#8CB5B5` | Paleta de gráfico Autumn4, cor 2 |
| `chart.autumn4.3` | color | `#6C3400` | Paleta de gráfico Autumn4, cor 3 |
| `chart.autumn4.4` | color | `#FFA400` | Paleta de gráfico Autumn4, cor 4 |
| `chart.autumn4.5` | color | `#41222A` | Paleta de gráfico Autumn4, cor 5 |
| `chart.autumn5.1` | color | `#FFF7C2` | Paleta de gráfico Autumn5, cor 1 |
| `chart.autumn5.2` | color | `#FFB27B` | Paleta de gráfico Autumn5, cor 2 |
| `chart.autumn5.3` | color | `#FF7B80` | Paleta de gráfico Autumn5, cor 3 |
| `chart.autumn5.4` | color | `#BC7576` | Paleta de gráfico Autumn5, cor 4 |
| `chart.autumn5.5` | color | `#696B7E` | Paleta de gráfico Autumn5, cor 5 |
| `chart.vivid1.1` | color | `#FF3784` | Paleta de gráfico Vivid1, cor 1 |
| `chart.vivid1.2` | color | `#36A2EB` | Paleta de gráfico Vivid1, cor 2 |
| `chart.vivid1.3` | color | `#4BC0C0` | Paleta de gráfico Vivid1, cor 3 |
| `chart.vivid1.4` | color | `#F77825` | Paleta de gráfico Vivid1, cor 4 |
| `chart.vivid1.5` | color | `#9966FF` | Paleta de gráfico Vivid1, cor 5 |
| `chart.vivid2.1` | color | `#0074D9` | Paleta de gráfico Vivid2, cor 1 |
| `chart.vivid2.2` | color | `#FF4136` | Paleta de gráfico Vivid2, cor 2 |
| `chart.vivid2.3` | color | `#2ECC40` | Paleta de gráfico Vivid2, cor 3 |
| `chart.vivid2.4` | color | `#FF851B` | Paleta de gráfico Vivid2, cor 4 |
| `chart.vivid2.5` | color | `#7FDBFF` | Paleta de gráfico Vivid2, cor 5 |
| `chart.vivid3.1` | color | `#2D95EC` | Paleta de gráfico Vivid3, cor 1 |
| `chart.vivid3.2` | color | `#F6BA2A` | Paleta de gráfico Vivid3, cor 2 |
| `chart.vivid3.3` | color | `#F64D2A` | Paleta de gráfico Vivid3, cor 3 |
| `chart.vivid3.4` | color | `#8ABB21` | Paleta de gráfico Vivid3, cor 4 |
| `chart.vivid3.5` | color | `#E2711D` | Paleta de gráfico Vivid3, cor 5 |
| `chart.vivid4.1` | color | `#EC1F24` | Paleta de gráfico Vivid4, cor 1 |
| `chart.vivid4.2` | color | `#69BC45` | Paleta de gráfico Vivid4, cor 2 |
| `chart.vivid4.3` | color | `#3651A2` | Paleta de gráfico Vivid4, cor 3 |
| `chart.vivid4.4` | color | `#F3EC1F` | Paleta de gráfico Vivid4, cor 4 |
| `chart.vivid4.5` | color | `#6CCCDE` | Paleta de gráfico Vivid4, cor 5 |
| `chart.vivid5.1` | color | `#EC0F7B` | Paleta de gráfico Vivid5, cor 1 |
| `chart.vivid5.2` | color | `#F6831B` | Paleta de gráfico Vivid5, cor 2 |
| `chart.vivid5.3` | color | `#97C93B` | Paleta de gráfico Vivid5, cor 3 |
| `chart.vivid5.4` | color | `#6CC175` | Paleta de gráfico Vivid5, cor 4 |
| `chart.vivid5.5` | color | `#6950A1` | Paleta de gráfico Vivid5, cor 5 |
| `chart.vivid6.1` | color | `#CD1724` | Paleta de gráfico Vivid6, cor 1 |
| `chart.vivid6.2` | color | `#07B8FF` | Paleta de gráfico Vivid6, cor 2 |
| `chart.vivid6.3` | color | `#34A300` | Paleta de gráfico Vivid6, cor 3 |
| `chart.vivid6.4` | color | `#8D4D00` | Paleta de gráfico Vivid6, cor 4 |
| `chart.vivid6.5` | color | `#FFE700` | Paleta de gráfico Vivid6, cor 5 |
| `chart.general1.1` | color | `#4573A7` | Paleta de gráfico General1, cor 1 |
| `chart.general1.2` | color | `#AA4644` | Paleta de gráfico General1, cor 2 |
| `chart.general1.3` | color | `#89A54E` | Paleta de gráfico General1, cor 3 |
| `chart.general1.4` | color | `#71588F` | Paleta de gráfico General1, cor 4 |
| `chart.general1.5` | color | `#4298AF` | Paleta de gráfico General1, cor 5 |
| `chart.general2.1` | color | `#DB843D` | Paleta de gráfico General2, cor 1 |
| `chart.general2.2` | color | `#93A9D0` | Paleta de gráfico General2, cor 2 |
| `chart.general2.3` | color | `#D09392` | Paleta de gráfico General2, cor 3 |
| `chart.general2.4` | color | `#BACD96` | Paleta de gráfico General2, cor 4 |
| `chart.general2.5` | color | `#A99BBE` | Paleta de gráfico General2, cor 5 |
| `chart.general3.1` | color | `#68D4CD` | Paleta de gráfico General3, cor 1 |
| `chart.general3.2` | color | `#CFF67B` | Paleta de gráfico General3, cor 2 |
| `chart.general3.3` | color | `#94DAFB` | Paleta de gráfico General3, cor 3 |
| `chart.general3.4` | color | `#FD8080` | Paleta de gráfico General3, cor 4 |
| `chart.general3.5` | color | `#6C838D` | Paleta de gráfico General3, cor 5 |
| `chart.general4.1` | color | `#26A0FC` | Paleta de gráfico General4, cor 1 |
| `chart.general4.2` | color | `#26E7A6` | Paleta de gráfico General4, cor 2 |
| `chart.general4.3` | color | `#FEBC3B` | Paleta de gráfico General4, cor 3 |
| `chart.general4.4` | color | `#FAB1B2` | Paleta de gráfico General4, cor 4 |
| `chart.general4.5` | color | `#8B75D7` | Paleta de gráfico General4, cor 5 |
| `chart.general5.1` | color | `#E64345` | Paleta de gráfico General5, cor 1 |
| `chart.general5.2` | color | `#E48F1B` | Paleta de gráfico General5, cor 2 |
| `chart.general5.3` | color | `#F7D027` | Paleta de gráfico General5, cor 3 |
| `chart.general5.4` | color | `#6BA547` | Paleta de gráfico General5, cor 4 |
| `chart.general5.5` | color | `#619ED6` | Paleta de gráfico General5, cor 5 |
| `chart.general6.1` | color | `#60CEED` | Paleta de gráfico General6, cor 1 |
| `chart.general6.2` | color | `#9CF168` | Paleta de gráfico General6, cor 2 |
| `chart.general6.3` | color | `#F7EA4A` | Paleta de gráfico General6, cor 3 |
| `chart.general6.4` | color | `#FBC543` | Paleta de gráfico General6, cor 4 |
| `chart.general6.5` | color | `#FFC9ED` | Paleta de gráfico General6, cor 5 |
| `chart.general7.1` | color | `#64D0DA` | Paleta de gráfico General7, cor 1 |
| `chart.general7.2` | color | `#34B2E4` | Paleta de gráfico General7, cor 2 |
| `chart.general7.3` | color | `#065381` | Paleta de gráfico General7, cor 3 |
| `chart.general7.4` | color | `#8B103E` | Paleta de gráfico General7, cor 4 |
| `chart.general7.5` | color | `#E34856` | Paleta de gráfico General7, cor 5 |
| `chart.general8.1` | color | `#FE912A` | Paleta de gráfico General8, cor 1 |
| `chart.general8.2` | color | `#E6696E` | Paleta de gráfico General8, cor 2 |
| `chart.general8.3` | color | `#B64D8B` | Paleta de gráfico General8, cor 3 |
| `chart.general8.4` | color | `#554D89` | Paleta de gráfico General8, cor 4 |
| `chart.general8.5` | color | `#003E59` | Paleta de gráfico General8, cor 5 |
| `chart.red1.1` | color | `#4F2623` | Paleta de gráfico Red1, cor 1 |
| `chart.red1.2` | color | `#632724` | Paleta de gráfico Red1, cor 2 |
| `chart.red1.3` | color | `#923734` | Paleta de gráfico Red1, cor 3 |
| `chart.red1.4` | color | `#A93F3B` | Paleta de gráfico Red1, cor 4 |
| `chart.red1.5` | color | `#BA5754` | Paleta de gráfico Red1, cor 5 |
| `chart.red2.1` | color | `#D13A2C` | Paleta de gráfico Red2, cor 1 |
| `chart.red2.2` | color | `#E14A3B` | Paleta de gráfico Red2, cor 2 |
| `chart.red2.3` | color | `#F0594B` | Paleta de gráfico Red2, cor 3 |
| `chart.red2.4` | color | `#F76959` | Paleta de gráfico Red2, cor 4 |
| `chart.red2.5` | color | `#F7C6B5` | Paleta de gráfico Red2, cor 5 |
| `chart.blue1.1` | color | `#2244A1` | Paleta de gráfico Blue1, cor 1 |
| `chart.blue1.2` | color | `#345DB3` | Paleta de gráfico Blue1, cor 2 |
| `chart.blue1.3` | color | `#537BD2` | Paleta de gráfico Blue1, cor 3 |
| `chart.blue1.4` | color | `#6A94DD` | Paleta de gráfico Blue1, cor 4 |
| `chart.blue1.5` | color | `#9DC2F7` | Paleta de gráfico Blue1, cor 5 |
| `chart.blue2.1` | color | `#2082CA` | Paleta de gráfico Blue2, cor 1 |
| `chart.blue2.2` | color | `#3797D8` | Paleta de gráfico Blue2, cor 2 |
| `chart.blue2.3` | color | `#44ABE8` | Paleta de gráfico Blue2, cor 3 |
| `chart.blue2.4` | color | `#58C5EF` | Paleta de gráfico Blue2, cor 4 |
| `chart.blue2.5` | color | `#78D8F5` | Paleta de gráfico Blue2, cor 5 |
| `chart.green1.1` | color | `#39590A` | Paleta de gráfico Green1, cor 1 |
| `chart.green1.2` | color | `#51761C` | Paleta de gráfico Green1, cor 2 |
| `chart.green1.3` | color | `#689E2C` | Paleta de gráfico Green1, cor 3 |
| `chart.green1.4` | color | `#91C637` | Paleta de gráfico Green1, cor 4 |
| `chart.green1.5` | color | `#A2D970` | Paleta de gráfico Green1, cor 5 |
| `chart.green2.1` | color | `#005F03` | Paleta de gráfico Green2, cor 1 |
| `chart.green2.2` | color | `#0F8D00` | Paleta de gráfico Green2, cor 2 |
| `chart.green2.3` | color | `#2EC500` | Paleta de gráfico Green2, cor 3 |
| `chart.green2.4` | color | `#48DE48` | Paleta de gráfico Green2, cor 4 |
| `chart.green2.5` | color | `#9FF3A1` | Paleta de gráfico Green2, cor 5 |
| `chart.green3.1` | color | `#CEC358` | Paleta de gráfico Green3, cor 1 |
| `chart.green3.2` | color | `#D7C819` | Paleta de gráfico Green3, cor 2 |
| `chart.green3.3` | color | `#E9DA1E` | Paleta de gráfico Green3, cor 3 |
| `chart.green3.4` | color | `#F0E785` | Paleta de gráfico Green3, cor 4 |
| `chart.green3.5` | color | `#F5F1B7` | Paleta de gráfico Green3, cor 5 |
| `chart.green4.1` | color | `#0D754E` | Paleta de gráfico Green4, cor 1 |
| `chart.green4.2` | color | `#10A86F` | Paleta de gráfico Green4, cor 2 |
| `chart.green4.3` | color | `#46B98C` | Paleta de gráfico Green4, cor 3 |
| `chart.green4.4` | color | `#76CBA8` | Paleta de gráfico Green4, cor 4 |
| `chart.green4.5` | color | `#BBE4D4` | Paleta de gráfico Green4, cor 5 |
| `chart.yellow1.1` | color | `#A07900` | Paleta de gráfico Yellow1, cor 1 |
| `chart.yellow1.2` | color | `#C69A12` | Paleta de gráfico Yellow1, cor 2 |
| `chart.yellow1.3` | color | `#E5B72B` | Paleta de gráfico Yellow1, cor 3 |
| `chart.yellow1.4` | color | `#F1C04C` | Paleta de gráfico Yellow1, cor 4 |
| `chart.yellow1.5` | color | `#F1D185` | Paleta de gráfico Yellow1, cor 5 |
| `chart.pink1.1` | color | `#C75B73` | Paleta de gráfico Pink1, cor 1 |
| `chart.pink1.2` | color | `#DA7B8E` | Paleta de gráfico Pink1, cor 2 |
| `chart.pink1.3` | color | `#E79099` | Paleta de gráfico Pink1, cor 3 |
| `chart.pink1.4` | color | `#E4A2A7` | Paleta de gráfico Pink1, cor 4 |
| `chart.pink1.5` | color | `#ECBCBC` | Paleta de gráfico Pink1, cor 5 |
| `chart.pink2.1` | color | `#F73E3E` | Paleta de gráfico Pink2, cor 1 |
| `chart.pink2.2` | color | `#F75D5D` | Paleta de gráfico Pink2, cor 2 |
| `chart.pink2.3` | color | `#F77C7C` | Paleta de gráfico Pink2, cor 3 |
| `chart.pink2.4` | color | `#F79B9B` | Paleta de gráfico Pink2, cor 4 |
| `chart.pink2.5` | color | `#F7BABA` | Paleta de gráfico Pink2, cor 5 |
| `chart.soft1.1` | color | `#FFCDD2` | Paleta de gráfico Soft1, cor 1 |
| `chart.soft1.2` | color | `#F8BBD0` | Paleta de gráfico Soft1, cor 2 |
| `chart.soft1.3` | color | `#E1BEE7` | Paleta de gráfico Soft1, cor 3 |
| `chart.soft1.4` | color | `#D1C4E9` | Paleta de gráfico Soft1, cor 4 |
| `chart.soft1.5` | color | `#C5CAE9` | Paleta de gráfico Soft1, cor 5 |
| `chart.soft2.1` | color | `#BBDEFB` | Paleta de gráfico Soft2, cor 1 |
| `chart.soft2.2` | color | `#B3E5FC` | Paleta de gráfico Soft2, cor 2 |
| `chart.soft2.3` | color | `#B2EBF2` | Paleta de gráfico Soft2, cor 3 |
| `chart.soft2.4` | color | `#B2DFDB` | Paleta de gráfico Soft2, cor 4 |
| `chart.soft2.5` | color | `#C8E6C9` | Paleta de gráfico Soft2, cor 5 |
| `chart.soft3.1` | color | `#DCEDC8` | Paleta de gráfico Soft3, cor 1 |
| `chart.soft3.2` | color | `#F0F4C3` | Paleta de gráfico Soft3, cor 2 |
| `chart.soft3.3` | color | `#FFECB3` | Paleta de gráfico Soft3, cor 3 |
| `chart.soft3.4` | color | `#FFE0B2` | Paleta de gráfico Soft3, cor 4 |
| `chart.soft3.5` | color | `#FFCCBC` | Paleta de gráfico Soft3, cor 5 |

## Camada semântica

Papéis: superfícies, texto, bordas, primária e severidades, fonte, controle, raios, sombras.

### Semântico `color`

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `color.primary.default` | `--smz-primary`<br>canais: `--smz-color-primary` | color | claro `{blue.600}`<br>escuro `{blue.400}` | Cor primária: fundo de botão sólido, texto e borda de destaque. |
| `color.primary.hover` | `--smz-primary-hover`<br>canais: `--smz-color-primary-hover` | color | claro `{blue.700}`<br>escuro `{blue.300}` | Cor primária sob o ponteiro. |
| `color.primary.active` | `--smz-primary-active`<br>canais: `--smz-color-primary-active` | color | claro `{blue.800}`<br>escuro `{blue.200}` | Cor primária pressionada. |
| `color.primary.contrast` | `--smz-on-primary`<br>canais: `--smz-color-on-primary` | color | claro `{white}`<br>escuro `{slate.900}` | Texto e ícone sobre a cor primária. Contraste AA conferido sobre `color.primary.default`. |
| `color.danger.default` | `--smz-danger`<br>canais: `--smz-color-danger` | color | `{red.600}` | Cor de perigo: fundo de botão sólido, texto e borda de destaque. |
| `color.danger.hover` | `--smz-danger-hover`<br>canais: `--smz-color-danger-hover` | color | `{red.700}` | Cor de perigo sob o ponteiro. |
| `color.danger.active` | `--smz-danger-active`<br>canais: `--smz-color-danger-active` | color | `{red.800}` | Cor de perigo pressionada. |
| `color.danger.contrast` | `--smz-on-danger`<br>canais: `--smz-color-on-danger` | color | `{white}` | Texto e ícone sobre a cor de perigo. Contraste AA conferido sobre `color.danger.default`. |
| `color.success.default` | `--smz-success`<br>canais: `--smz-color-success` | color | `{green.600}` | Cor de sucesso: fundo de botão sólido, texto e borda de destaque. |
| `color.success.hover` | `--smz-success-hover`<br>canais: `--smz-color-success-hover` | color | `{green.700}` | Cor de sucesso sob o ponteiro. |
| `color.success.active` | `--smz-success-active`<br>canais: `--smz-color-success-active` | color | `{green.800}` | Cor de sucesso pressionada. |
| `color.success.contrast` | `--smz-on-success`<br>canais: `--smz-color-on-success` | color | `{white}` | Texto e ícone sobre a cor de sucesso. Contraste AA conferido sobre `color.success.default`. |
| `color.warning.default` | `--smz-warning`<br>canais: `--smz-color-warning` | color | `{amber.500}` | Cor de alerta: fundo de botão sólido, texto e borda de destaque. |
| `color.warning.hover` | `--smz-warning-hover`<br>canais: `--smz-color-warning-hover` | color | `{amber.600}` | Cor de alerta sob o ponteiro. |
| `color.warning.active` | `--smz-warning-active`<br>canais: `--smz-color-warning-active` | color | `{amber.700}` | Cor de alerta pressionada. |
| `color.warning.contrast` | `--smz-on-warning`<br>canais: `--smz-color-on-warning` | color | `{gray.800}` | Texto e ícone sobre a cor de alerta. Contraste AA conferido sobre `color.warning.default`. |
| `color.surface.0` | `--smz-surface-0`<br>canais: `--smz-color-surface-0` | color | claro `{slate.50}`<br>escuro `{slate.950}` | Fundo da página. |
| `color.surface.1` | `--smz-surface-1`<br>canais: `--smz-color-surface-1` | color | claro `{white}`<br>escuro `{slate.900}` | Fundo de cartões e de campos de formulário. |
| `color.surface.2` | `--smz-surface-2`<br>canais: `--smz-color-surface-2` | color | claro `{white}`<br>escuro `{slate.800}` | Fundo de overlays: painéis, menus, diálogos. |
| `color.surface.3` | `--smz-surface-3`<br>canais: `--smz-color-surface-3` | color | claro `{slate.100}`<br>escuro `{slate.700}` | Fundo de item sob o ponteiro e de áreas rebaixadas. |
| `color.fg.default` | `--smz-fg`<br>canais: `--smz-color-fg` | color | claro `{slate.900}`<br>escuro `{slate.100}` | Texto principal. Contraste AA conferido sobre `color.surface.1`. |
| `color.fg.muted` | `--smz-fg-muted`<br>canais: `--smz-color-fg-muted` | color | claro `{slate.600}`<br>escuro `{slate.300}` | Texto secundário. Contraste AA conferido sobre `color.surface.1`. |
| `color.fg.subtle` | `--smz-fg-subtle`<br>canais: `--smz-color-fg-subtle` | color | `{slate.400}` | Texto de apoio e placeholder. |
| `color.line.default` | `--smz-line`<br>canais: `--smz-color-line` | color | claro `{slate.200}`<br>escuro `{slate.700}` | Borda e divisor. |
| `color.line.strong` | `--smz-line-strong`<br>canais: `--smz-color-line-strong` | color | claro `{slate.300}`<br>escuro `{slate.600}` | Borda de campo de formulário. |
| `color.focus` | `--smz-focus`<br>canais: `--smz-color-focus` | color | claro `{blue.600}`<br>escuro `{blue.400}` | Anel de foco. |

### Semântico `font`

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `font.sans` | `--smz-font-sans` | fontFamily | `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif` | Família de fonte da interface. |
| `font.mono` | `--smz-font-mono` | fontFamily | `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | Família de fonte monoespaçada. |

### Semântico `text`

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `text.xs` | `--smz-text-xs` | dimension | `0.75rem` | Tamanho de fonte extra pequeno. |
| `text.sm` | `--smz-text-sm` | dimension | `0.8125rem` | Tamanho de fonte pequeno. |
| `text.md` | `--smz-text-md` | dimension | `0.875rem` | Tamanho de fonte padrão. |
| `text.lg` | `--smz-text-lg` | dimension | `1rem` | Tamanho de fonte grande. |
| `text.xl` | `--smz-text-xl` | dimension | `1.125rem` | Tamanho de fonte extra grande. |
| `text.leading` | `--smz-leading` | number | `1.5` | Altura de linha. |

### Semântico `control`

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `control.height.sm` | `--smz-control-h-sm` | dimension | `2rem` | Altura de controle pequeno (botão, campo). Por densidade: compact `1.75rem`, comfortable `2.5rem`. |
| `control.height.md` | `--smz-control-h` | dimension | `2.5rem` | Altura de controle padrão. Por densidade: compact `2rem`, comfortable `3rem`. |
| `control.height.lg` | `--smz-control-h-lg` | dimension | `3rem` | Altura de controle grande. Por densidade: compact `2.5rem`, comfortable `3.5rem`. |
| `control.paddingX.sm` | `--smz-control-px-sm` | dimension | `0.75rem` | Padding horizontal de controle pequeno. |
| `control.paddingX.md` | `--smz-control-px` | dimension | `1rem` | Padding horizontal de controle padrão. Por densidade: compact `0.75rem`, comfortable `1.25rem`. |
| `control.paddingX.lg` | `--smz-control-px-lg` | dimension | `1.5rem` | Padding horizontal de controle grande. |

### Semântico `input`

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `input.paddingX.sm` | `--smz-input-px-sm` | dimension | `{control.paddingX.sm}` | Padding horizontal de campo de formulário pequeno. |
| `input.paddingX.md` | `--smz-input-px` | dimension | `{control.paddingX.md}` | Padding horizontal de campo de formulário. |

### Semântico `radius`

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `radius.control` | `--smz-radius-control` | dimension | `0.5rem` | Raio de controles: botão, campo, item de lista. |
| `radius.card` | `--smz-radius-card` | dimension | `0.75rem` | Raio de cartões e painéis. |
| `radius.overlay` | `--smz-radius-overlay` | dimension | `0.75rem` | Raio de overlays: painel de select, menu, diálogo. |
| `radius.pill` | `--smz-radius-pill` | dimension | `9999px` | Raio "pílula": botão arredondado, tag e badge arredondados, trilho de switch. |

### Semântico `opacity`

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `opacity.disabled` | `--smz-opacity-disabled` | number | `0.5` | Opacidade de controle desabilitado. |

### Semântico `shadow`

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `shadow.card` | `--smz-shadow-card` | shadow | `0 1px 2px rgb(0 0 0 / 0.06), 0 1px 3px rgb(0 0 0 / 0.1)` | Sombra de cartão. |
| `shadow.overlay` | `--smz-shadow-overlay` | shadow | `0 8px 24px rgb(0 0 0 / 0.12), 0 2px 6px rgb(0 0 0 / 0.08)` | Sombra de overlay. |

### Semântico `duration`

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `duration.default` | `--smz-duration` | duration | `150ms` | Duração das transições de estado. |

## Camada de componente

Partes e estados de cada componente. O preset padrão não declara estas variáveis: o componente lê a variável com o padrão do catálogo como fallback, e o tema do app só emite o que sobrescreve.

<a id="c-access"></a>

### Componente `access`

Galeria: sem entrada na galeria. Tokens: 20.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `access.icon.fontSize` | `--smz-access-icon-font-size` | dimension | `{text.xl}` | Tamanho dos ícones de situação nas colunas das tabelas de acesso. |
| `access.icon.lineHeight` | `--smz-access-icon-line-height` | dimension | `1.75rem` | Altura de linha dos ícones de situação nas colunas das tabelas de acesso. |
| `access.icon.success.color` | `--smz-access-icon-success-color` | color | `#22c55e` | Ícone de situação positiva: usuário confirmado, claim desprotegido. |
| `access.icon.danger.color` | `--smz-access-icon-danger-color` | color | `#ef4444` | Ícone de situação restritiva: claim protegido. |
| `access.icon.warning.color` | `--smz-access-icon-warning-color` | color | `#f59e0b` | Ícone de situação pendente: usuário não confirmado. |
| `access.user.avatar.width` | `--smz-access-user-avatar-width` | dimension | `3.5rem` | Largura da foto do usuário na tabela de usuários. |
| `access.role.name.fontWeight` | `--smz-access-role-name-font-weight` | fontWeight | `700` | Peso da fonte do nome do perfil na tabela de perfis. |
| `access.role.more.radius` | `--smz-access-role-more-radius` | dimension | `0.375rem` | Raio do botão "Ver mais" dos claims de um perfil. |
| `access.role.more.paddingX` | `--smz-access-role-more-padding-x` | dimension | `0.625rem` | Padding horizontal do botão "Ver mais" dos claims de um perfil. |
| `access.role.more.paddingY` | `--smz-access-role-more-padding-y` | dimension | `0.375rem` | Padding vertical do botão "Ver mais" dos claims de um perfil. |
| `access.role.more.fontSize` | `--smz-access-role-more-font-size` | dimension | `{text.md}` | Tamanho de fonte do botão "Ver mais" dos claims de um perfil. |
| `access.role.more.lineHeight` | `--smz-access-role-more-line-height` | dimension | `1.25rem` | Altura de linha do botão "Ver mais" dos claims de um perfil. |
| `access.role.more.fontWeight` | `--smz-access-role-more-font-weight` | fontWeight | `600` | Peso da fonte do botão "Ver mais" dos claims de um perfil. |
| `access.role.more.background` | `--smz-access-role-more-background` | color | `#fbbf24` | Fundo do botão "Ver mais" dos claims de um perfil. |
| `access.role.more.color` | `--smz-access-role-more-color` | color | `#000000` | Texto do botão "Ver mais" dos claims de um perfil. |
| `access.role.more.shadow` | `--smz-access-role-more-shadow` | shadow | `0 1px 2px 0 rgb(0 0 0 / 0.05)` | Sombra do botão "Ver mais" dos claims de um perfil. |
| `access.role.more.hover.background` | `--smz-access-role-more-hover-background` | color | `#fcd34d` | Fundo do botão "Ver mais" dos claims de um perfil sob o ponteiro. |
| `access.role.more.focus.outlineColor` | `--smz-access-role-more-focus-outline-color` | color | `#f59e0b` | Contorno de foco do botão "Ver mais" dos claims de um perfil. |
| `access.claim.allow.color` | `--smz-access-claim-allow-color` | color | `#1a9c2a` | Ícone do claim liberado na lista de claims do usuário. |
| `access.claim.block.color` | `--smz-access-claim-block-color` | color | `#9c1a1a` | Ícone do claim bloqueado na lista de claims do usuário. |

<a id="c-accordion"></a>

### Componente `accordion`

Galeria: `accordion`. Tokens: 17.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `accordion.radius` | `--smz-accordion-radius` | dimension | `{radius.control}` | Raio do acordeão. |
| `accordion.color` | `--smz-accordion-color` | color | `{color.fg.default}` | Texto do acordeão. |
| `accordion.borderColor` | `--smz-accordion-border-color` | color | `{color.line.default}` | Borda do acordeão. |
| `accordion.panel.borderColor` | `--smz-accordion-panel-border-color` | color | `{color.line.default}` | Divisor entre os painéis do acordeão. |
| `accordion.header.gap` | `--smz-accordion-header-gap` | dimension | `0.5rem` | Espaço entre o título e a seta do cabeçalho do acordeão. |
| `accordion.header.paddingX` | `--smz-accordion-header-padding-x` | dimension | `1rem` | Padding horizontal do cabeçalho do acordeão. |
| `accordion.header.paddingY` | `--smz-accordion-header-padding-y` | dimension | `0.75rem` | Padding vertical do cabeçalho do acordeão. |
| `accordion.header.fontSize` | `--smz-accordion-header-font-size` | dimension | `{text.md}` | Tamanho de fonte do cabeçalho do acordeão. |
| `accordion.header.fontWeight` | `--smz-accordion-header-font-weight` | fontWeight | `500` | Peso da fonte do cabeçalho do acordeão. |
| `accordion.header.background` | `--smz-accordion-header-background` | color | `{color.surface.1}` | Fundo do cabeçalho do acordeão. |
| `accordion.header.duration` | `--smz-accordion-header-duration` | duration | `{duration.default}` | Duração da transição de cor do cabeçalho e do giro da seta do acordeão. |
| `accordion.header.hover.background` | `--smz-accordion-header-hover-background` | color | `{color.surface.3}` | Fundo do cabeçalho do acordeão sob o ponteiro. |
| `accordion.header.focus.ringColor` | `--smz-accordion-header-focus-ring-color` | color | `{color.focus}` | Anel de foco do cabeçalho do acordeão. |
| `accordion.header.icon.color` | `--smz-accordion-header-icon-color` | color | `{color.fg.muted}` | Seta do cabeçalho do acordeão. |
| `accordion.header.disabled.opacity` | `--smz-accordion-header-disabled-opacity` | number | `{opacity.disabled}` | Opacidade do cabeçalho do painel desabilitado do acordeão. |
| `accordion.content.paddingX` | `--smz-accordion-content-padding-x` | dimension | `1rem` | Padding horizontal do conteúdo do painel do acordeão. |
| `accordion.content.paddingY` | `--smz-accordion-content-padding-y` | dimension | `0.75rem` | Padding vertical do conteúdo do painel do acordeão. |

<a id="c-auto-complete"></a>

### Componente `autoComplete`

Galeria: `auto-complete`. Tokens: 37.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `autoComplete.field.height` | `--smz-auto-complete-field-height` | dimension | `{input.md.height}` | Altura do campo do auto-complete. |
| `autoComplete.field.radius` | `--smz-auto-complete-field-radius` | dimension | `{input.radius}` | Raio do campo do auto-complete. |
| `autoComplete.field.paddingX` | `--smz-auto-complete-field-padding-x` | dimension | `{input.md.paddingX}` | Padding horizontal do campo do auto-complete. |
| `autoComplete.field.fontSize` | `--smz-auto-complete-field-font-size` | dimension | `{input.md.fontSize}` | Tamanho de fonte do campo do auto-complete. |
| `autoComplete.field.background` | `--smz-auto-complete-field-background` | color | `{input.background}` | Fundo do campo do auto-complete. |
| `autoComplete.field.color` | `--smz-auto-complete-field-color` | color | `{input.color}` | Texto digitado no campo do auto-complete. |
| `autoComplete.field.borderColor` | `--smz-auto-complete-field-border-color` | color | `{input.borderColor}` | Borda do campo do auto-complete. |
| `autoComplete.field.duration` | `--smz-auto-complete-field-duration` | duration | `{input.duration}` | Duração da transição de cor do campo do auto-complete. |
| `autoComplete.field.focus.borderColor` | `--smz-auto-complete-field-focus-border-color` | color | `{input.focus.borderColor}` | Borda do campo do auto-complete em foco. |
| `autoComplete.field.focus.ringColor` | `--smz-auto-complete-field-focus-ring-color` | color | `{input.focus.ringColor}` | Anel de foco do campo do auto-complete. |
| `autoComplete.field.invalid.borderColor` | `--smz-auto-complete-field-invalid-border-color` | color | `{input.invalid.borderColor}` | Borda do campo do auto-complete inválido. |
| `autoComplete.field.disabled.opacity` | `--smz-auto-complete-field-disabled-opacity` | number | `{input.disabled.opacity}` | Opacidade do campo do auto-complete desabilitado. |
| `autoComplete.field.disabled.background` | `--smz-auto-complete-field-disabled-background` | color | `{autoComplete.field.background}` | Fundo do campo do auto-complete desabilitado. |
| `autoComplete.field.disabled.color` | `--smz-auto-complete-field-disabled-color` | color | `{autoComplete.field.color}` | Texto do campo do auto-complete desabilitado. |
| `autoComplete.field.disabled.borderColor` | `--smz-auto-complete-field-disabled-border-color` | color | `{autoComplete.field.borderColor}` | Borda do campo do auto-complete desabilitado. |
| `autoComplete.placeholder.color` | `--smz-auto-complete-placeholder-color` | color | `{color.fg.subtle}` | Texto do placeholder do auto-complete. |
| `autoComplete.clear.radius` | `--smz-auto-complete-clear-radius` | dimension | `{radius.pill}` | Raio do botão de limpar do auto-complete. |
| `autoComplete.clear.color` | `--smz-auto-complete-clear-color` | color | `{color.fg.muted}` | Ícone do botão de limpar do auto-complete. |
| `autoComplete.clear.hover.background` | `--smz-auto-complete-clear-hover-background` | color | `{color.surface.3}` | Fundo do botão de limpar do auto-complete sob o ponteiro. |
| `autoComplete.dropdown.radius` | `--smz-auto-complete-dropdown-radius` | dimension | `{radius.control}` | Raio dos cantos direitos do botão de sugestões do auto-complete. |
| `autoComplete.dropdown.color` | `--smz-auto-complete-dropdown-color` | color | `{color.fg.muted}` | Seta do botão de sugestões do auto-complete. |
| `autoComplete.dropdown.hover.color` | `--smz-auto-complete-dropdown-hover-color` | color | `{color.fg.default}` | Seta do botão de sugestões do auto-complete sob o ponteiro. |
| `autoComplete.dropdown.disabled.opacity` | `--smz-auto-complete-dropdown-disabled-opacity` | number | `{opacity.disabled}` | Opacidade do botão de sugestões do auto-complete desabilitado. |
| `autoComplete.panel.offset` | `--smz-auto-complete-panel-offset` | dimension | `4px` | Distância entre o campo e o painel de sugestões do auto-complete. |
| `autoComplete.panel.maxHeight` | `--smz-auto-complete-panel-max-height` | dimension | `18rem` | Altura máxima do painel de sugestões do auto-complete. |
| `autoComplete.panel.radius` | `--smz-auto-complete-panel-radius` | dimension | `{radius.overlay}` | Raio do painel de sugestões do auto-complete. |
| `autoComplete.panel.fontSize` | `--smz-auto-complete-panel-font-size` | dimension | `{text.md}` | Tamanho de fonte do painel de sugestões do auto-complete. |
| `autoComplete.panel.background` | `--smz-auto-complete-panel-background` | color | `{color.surface.2}` | Fundo do painel de sugestões do auto-complete. |
| `autoComplete.panel.color` | `--smz-auto-complete-panel-color` | color | `{color.fg.default}` | Texto do painel de sugestões do auto-complete. |
| `autoComplete.panel.borderColor` | `--smz-auto-complete-panel-border-color` | color | `{color.line.default}` | Borda do painel de sugestões do auto-complete. |
| `autoComplete.panel.shadow` | `--smz-auto-complete-panel-shadow` | shadow | `{shadow.overlay}` | Sombra do painel de sugestões do auto-complete. |
| `autoComplete.list.padding` | `--smz-auto-complete-list-padding` | dimension | `0.25rem` | Padding da lista de sugestões do auto-complete. |
| `autoComplete.option.radius` | `--smz-auto-complete-option-radius` | dimension | `{radius.control}` | Raio da sugestão do auto-complete. |
| `autoComplete.option.paddingX` | `--smz-auto-complete-option-padding-x` | dimension | `0.75rem` | Padding horizontal da sugestão do auto-complete. |
| `autoComplete.option.paddingY` | `--smz-auto-complete-option-padding-y` | dimension | `0.5rem` | Padding vertical da sugestão do auto-complete. |
| `autoComplete.option.hover.background` | `--smz-auto-complete-option-hover-background` | color | `{color.surface.3}` | Fundo da sugestão do auto-complete sob o ponteiro ou ativa pelo teclado. |
| `autoComplete.empty.color` | `--smz-auto-complete-empty-color` | color | `{color.fg.muted}` | Texto da mensagem de lista vazia do auto-complete. |

<a id="c-badge"></a>

### Componente `badge`

Galeria: `badge`. Tokens: 19.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `badge.height` | `--smz-badge-height` | dimension | `1.25rem` | Altura do badge. |
| `badge.minWidth` | `--smz-badge-min-width` | dimension | `1.25rem` | Largura mínima do badge. |
| `badge.paddingX` | `--smz-badge-padding-x` | dimension | `0.375rem` | Padding horizontal do badge. |
| `badge.radius` | `--smz-badge-radius` | dimension | `{radius.pill}` | Raio do badge. |
| `badge.fontSize` | `--smz-badge-font-size` | dimension | `{text.xs}` | Tamanho de fonte do badge. |
| `badge.fontWeight` | `--smz-badge-font-weight` | fontWeight | `500` | Peso da fonte do badge. |
| `badge.overlay.height` | `--smz-badge-overlay-height` | dimension | `1rem` | Altura do badge sobreposto a um elemento (`smzBadge`). |
| `badge.overlay.minWidth` | `--smz-badge-overlay-min-width` | dimension | `1rem` | Largura mínima do badge sobreposto a um elemento (`smzBadge`). |
| `badge.overlay.paddingX` | `--smz-badge-overlay-padding-x` | dimension | `0.25rem` | Padding horizontal do badge sobreposto a um elemento (`smzBadge`). |
| `badge.primary.background` | `--smz-badge-primary-background` | color | `{color.primary.default}` | Fundo do badge primário. |
| `badge.primary.color` | `--smz-badge-primary-color` | color | `{color.primary.contrast}` | Texto do badge primário. |
| `badge.secondary.background` | `--smz-badge-secondary-background` | color | `{color.surface.3}` | Fundo do badge secundário. |
| `badge.secondary.color` | `--smz-badge-secondary-color` | color | `{color.fg.default}` | Texto do badge secundário. |
| `badge.danger.background` | `--smz-badge-danger-background` | color | `{color.danger.default}` | Fundo do badge de perigo. |
| `badge.danger.color` | `--smz-badge-danger-color` | color | `{color.danger.contrast}` | Texto do badge de perigo. |
| `badge.success.background` | `--smz-badge-success-background` | color | `{color.success.default}` | Fundo do badge de sucesso. |
| `badge.success.color` | `--smz-badge-success-color` | color | `{color.success.contrast}` | Texto do badge de sucesso. |
| `badge.warning.background` | `--smz-badge-warning-background` | color | `{color.warning.default}` | Fundo do badge de alerta. |
| `badge.warning.color` | `--smz-badge-warning-color` | color | `{color.warning.contrast}` | Texto do badge de alerta. |

<a id="c-block-ui"></a>

### Componente `blockUi`

Galeria: `block-ui`. Tokens: 3.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `blockUi.mask.background` | `--smz-block-ui-mask-background` | color | `color-mix(in srgb, {color.fg.default} 30%, transparent)` | Fundo da máscara de bloqueio. |
| `blockUi.mask.color` | `--smz-block-ui-mask-color` | color | `{color.surface.1}` | Texto e ícone do conteúdo sobre a máscara de bloqueio. |
| `blockUi.mask.zIndex` | `--smz-block-ui-mask-z-index` | number | `1000` | Ordem de empilhamento da máscara de bloqueio dentro do elemento bloqueado. |

<a id="c-button"></a>

### Componente `button`

Galeria: `button`. Tokens: 78.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `button.radius` | `--smz-button-radius` | dimension | `{radius.control}` | Raio do botão. |
| `button.rounded.radius` | `--smz-button-rounded-radius` | dimension | `{radius.pill}` | Raio do botão arredondado (`rounded`). |
| `button.raised.shadow` | `--smz-button-raised-shadow` | shadow | `0 3px 1px -2px rgba(0,0,0,0.2), 0 2px 2px 0 rgba(0,0,0,0.14), 0 1px 5px 0 rgba(0,0,0,0.12)` | Sombra do botão elevado (input `raised`). |
| `button.gap` | `--smz-button-gap` | dimension | `0.5rem` | Espaço entre o ícone e o rótulo do botão. |
| `button.fontWeight` | `--smz-button-font-weight` | fontWeight | `500` | Peso da fonte do rótulo do botão. |
| `button.duration` | `--smz-button-duration` | duration | `{duration.default}` | Duração da transição de cor do botão. |
| `button.focus.ringColor` | `--smz-button-focus-ring-color` | color | `{color.focus}` | Cor do anel de foco do botão. |
| `button.disabled.opacity` | `--smz-button-disabled-opacity` | number | `{opacity.disabled}` | Opacidade do botão desabilitado. |
| `button.loading.opacity` | `--smz-button-loading-opacity` | number | `0.75` | Opacidade do botão em carregamento. |
| `button.spinner.track.opacity` | `--smz-button-spinner-track-opacity` | number | `0.25` | Opacidade do trilho do indicador de carregamento do botão. |
| `button.sm.height` | `--smz-button-sm-height` | dimension | `{control.height.sm}` | Altura do botão pequeno. |
| `button.sm.paddingX` | `--smz-button-sm-padding-x` | dimension | `{control.paddingX.sm}` | Padding horizontal do botão pequeno. |
| `button.sm.fontSize` | `--smz-button-sm-font-size` | dimension | `{text.sm}` | Tamanho de fonte do botão pequeno. |
| `button.sm.iconOnly.width` | `--smz-button-sm-icon-only-width` | dimension | `{control.height.sm}` | Largura do botão pequeno que só tem ícone. |
| `button.sm.iconOnly.height` | `--smz-button-sm-icon-only-height` | dimension | `{button.sm.height}` | Altura do botão pequeno que só tem ícone (quadrado). |
| `button.sm.iconOnly.rounded.height` | `--smz-button-sm-icon-only-rounded-height` | dimension | `{button.sm.iconOnly.height}` | Altura do botão pequeno arredondado (`rounded`) que só tem ícone. Padrão: a do quadrado. |
| `button.md.height` | `--smz-button-md-height` | dimension | `{control.height.md}` | Altura do botão padrão. |
| `button.md.paddingX` | `--smz-button-md-padding-x` | dimension | `{control.paddingX.md}` | Padding horizontal do botão padrão. |
| `button.md.fontSize` | `--smz-button-md-font-size` | dimension | `{text.md}` | Tamanho de fonte do botão padrão. |
| `button.md.iconOnly.width` | `--smz-button-md-icon-only-width` | dimension | `{control.height.md}` | Largura do botão padrão que só tem ícone. |
| `button.md.iconOnly.height` | `--smz-button-md-icon-only-height` | dimension | `{button.md.height}` | Altura do botão padrão que só tem ícone (quadrado). |
| `button.md.iconOnly.rounded.height` | `--smz-button-md-icon-only-rounded-height` | dimension | `{button.md.iconOnly.height}` | Altura do botão padrão arredondado (`rounded`) que só tem ícone. Padrão: a do quadrado. |
| `button.lg.height` | `--smz-button-lg-height` | dimension | `{control.height.lg}` | Altura do botão grande. |
| `button.lg.paddingX` | `--smz-button-lg-padding-x` | dimension | `{control.paddingX.lg}` | Padding horizontal do botão grande. |
| `button.lg.fontSize` | `--smz-button-lg-font-size` | dimension | `{text.lg}` | Tamanho de fonte do botão grande. |
| `button.lg.iconOnly.width` | `--smz-button-lg-icon-only-width` | dimension | `{control.height.lg}` | Largura do botão grande que só tem ícone. |
| `button.lg.iconOnly.height` | `--smz-button-lg-icon-only-height` | dimension | `{button.lg.height}` | Altura do botão grande que só tem ícone (quadrado). |
| `button.lg.iconOnly.rounded.height` | `--smz-button-lg-icon-only-rounded-height` | dimension | `{button.lg.iconOnly.height}` | Altura do botão grande arredondado (`rounded`) que só tem ícone. Padrão: a do quadrado. |
| `button.solid.primary.background` | `--smz-button-solid-primary-background` | color | `{color.primary.default}` | Fundo do botão sólido primário. |
| `button.solid.primary.color` | `--smz-button-solid-primary-color` | color | `{color.primary.contrast}` | Texto e ícone do botão sólido primário. |
| `button.solid.primary.borderColor` | `--smz-button-solid-primary-border-color` | color | `transparent` | Borda do botão sólido primário. |
| `button.solid.primary.hover.background` | `--smz-button-solid-primary-hover-background` | color | `{color.primary.hover}` | Fundo do botão sólido primário sob o ponteiro. |
| `button.solid.primary.active.background` | `--smz-button-solid-primary-active-background` | color | `{color.primary.active}` | Fundo do botão sólido primário pressionado. |
| `button.solid.secondary.background` | `--smz-button-solid-secondary-background` | color | `{color.surface.3}` | Fundo do botão sólido secundário. |
| `button.solid.secondary.color` | `--smz-button-solid-secondary-color` | color | `{color.fg.default}` | Texto e ícone do botão sólido secundário. |
| `button.solid.secondary.borderColor` | `--smz-button-solid-secondary-border-color` | color | `transparent` | Borda do botão sólido secundário. |
| `button.solid.secondary.hover.background` | `--smz-button-solid-secondary-hover-background` | color | `{color.line.default}` | Fundo do botão sólido secundário sob o ponteiro. |
| `button.solid.secondary.active.background` | `--smz-button-solid-secondary-active-background` | color | `{color.line.strong}` | Fundo do botão sólido secundário pressionado. |
| `button.solid.danger.background` | `--smz-button-solid-danger-background` | color | `{color.danger.default}` | Fundo do botão sólido de perigo. |
| `button.solid.danger.color` | `--smz-button-solid-danger-color` | color | `{color.danger.contrast}` | Texto e ícone do botão sólido de perigo. |
| `button.solid.danger.borderColor` | `--smz-button-solid-danger-border-color` | color | `transparent` | Borda do botão sólido de perigo. |
| `button.solid.danger.hover.background` | `--smz-button-solid-danger-hover-background` | color | `{color.danger.hover}` | Fundo do botão sólido de perigo sob o ponteiro. |
| `button.solid.danger.active.background` | `--smz-button-solid-danger-active-background` | color | `{color.danger.active}` | Fundo do botão sólido de perigo pressionado. |
| `button.solid.success.background` | `--smz-button-solid-success-background` | color | `{color.success.default}` | Fundo do botão sólido de sucesso. |
| `button.solid.success.color` | `--smz-button-solid-success-color` | color | `{color.success.contrast}` | Texto e ícone do botão sólido de sucesso. |
| `button.solid.success.borderColor` | `--smz-button-solid-success-border-color` | color | `transparent` | Borda do botão sólido de sucesso. |
| `button.solid.success.hover.background` | `--smz-button-solid-success-hover-background` | color | `{color.success.hover}` | Fundo do botão sólido de sucesso sob o ponteiro. |
| `button.solid.success.active.background` | `--smz-button-solid-success-active-background` | color | `{color.success.active}` | Fundo do botão sólido de sucesso pressionado. |
| `button.solid.warning.background` | `--smz-button-solid-warning-background` | color | `{color.warning.default}` | Fundo do botão sólido de alerta. |
| `button.solid.warning.color` | `--smz-button-solid-warning-color` | color | `{color.warning.contrast}` | Texto e ícone do botão sólido de alerta. |
| `button.solid.warning.borderColor` | `--smz-button-solid-warning-border-color` | color | `transparent` | Borda do botão sólido de alerta. |
| `button.solid.warning.hover.background` | `--smz-button-solid-warning-hover-background` | color | `{color.warning.hover}` | Fundo do botão sólido de alerta sob o ponteiro. |
| `button.solid.warning.active.background` | `--smz-button-solid-warning-active-background` | color | `{color.warning.active}` | Fundo do botão sólido de alerta pressionado. |
| `button.outlined.primary.color` | `--smz-button-outlined-primary-color` | color | `{color.primary.default}` | Texto e ícone do botão com contorno primário. |
| `button.outlined.primary.borderColor` | `--smz-button-outlined-primary-border-color` | color | `{color.primary.default}` | Borda do botão com contorno primário. |
| `button.outlined.primary.hover.background` | `--smz-button-outlined-primary-hover-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo do botão com contorno primário sob o ponteiro. |
| `button.outlined.secondary.color` | `--smz-button-outlined-secondary-color` | color | `{color.fg.default}` | Texto e ícone do botão com contorno secundário. |
| `button.outlined.secondary.borderColor` | `--smz-button-outlined-secondary-border-color` | color | `{color.line.strong}` | Borda do botão com contorno secundário. |
| `button.outlined.secondary.hover.background` | `--smz-button-outlined-secondary-hover-background` | color | `{color.surface.3}` | Fundo do botão com contorno secundário sob o ponteiro. |
| `button.outlined.danger.color` | `--smz-button-outlined-danger-color` | color | `{color.danger.default}` | Texto e ícone do botão com contorno de perigo. |
| `button.outlined.danger.borderColor` | `--smz-button-outlined-danger-border-color` | color | `{color.danger.default}` | Borda do botão com contorno de perigo. |
| `button.outlined.danger.hover.background` | `--smz-button-outlined-danger-hover-background` | color | `color-mix(in srgb, {color.danger.default} 10%, transparent)` | Fundo do botão com contorno de perigo sob o ponteiro. |
| `button.outlined.success.color` | `--smz-button-outlined-success-color` | color | `{color.success.default}` | Texto e ícone do botão com contorno de sucesso. |
| `button.outlined.success.borderColor` | `--smz-button-outlined-success-border-color` | color | `{color.success.default}` | Borda do botão com contorno de sucesso. |
| `button.outlined.success.hover.background` | `--smz-button-outlined-success-hover-background` | color | `color-mix(in srgb, {color.success.default} 10%, transparent)` | Fundo do botão com contorno de sucesso sob o ponteiro. |
| `button.outlined.warning.color` | `--smz-button-outlined-warning-color` | color | `{color.warning.default}` | Texto e ícone do botão com contorno de alerta. |
| `button.outlined.warning.borderColor` | `--smz-button-outlined-warning-border-color` | color | `{color.warning.default}` | Borda do botão com contorno de alerta. |
| `button.outlined.warning.hover.background` | `--smz-button-outlined-warning-hover-background` | color | `color-mix(in srgb, {color.warning.default} 10%, transparent)` | Fundo do botão com contorno de alerta sob o ponteiro. |
| `button.text.primary.color` | `--smz-button-text-primary-color` | color | `{color.primary.default}` | Texto e ícone do botão de texto primário. |
| `button.text.primary.hover.background` | `--smz-button-text-primary-hover-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo do botão de texto primário sob o ponteiro. |
| `button.text.secondary.color` | `--smz-button-text-secondary-color` | color | `{color.fg.default}` | Texto e ícone do botão de texto secundário. |
| `button.text.secondary.hover.background` | `--smz-button-text-secondary-hover-background` | color | `{color.surface.3}` | Fundo do botão de texto secundário sob o ponteiro. |
| `button.text.danger.color` | `--smz-button-text-danger-color` | color | `{color.danger.default}` | Texto e ícone do botão de texto de perigo. |
| `button.text.danger.hover.background` | `--smz-button-text-danger-hover-background` | color | `color-mix(in srgb, {color.danger.default} 10%, transparent)` | Fundo do botão de texto de perigo sob o ponteiro. |
| `button.text.success.color` | `--smz-button-text-success-color` | color | `{color.success.default}` | Texto e ícone do botão de texto de sucesso. |
| `button.text.success.hover.background` | `--smz-button-text-success-hover-background` | color | `color-mix(in srgb, {color.success.default} 10%, transparent)` | Fundo do botão de texto de sucesso sob o ponteiro. |
| `button.text.warning.color` | `--smz-button-text-warning-color` | color | `{color.warning.default}` | Texto e ícone do botão de texto de alerta. |
| `button.text.warning.hover.background` | `--smz-button-text-warning-hover-background` | color | `color-mix(in srgb, {color.warning.default} 10%, transparent)` | Fundo do botão de texto de alerta sob o ponteiro. |

<a id="c-card"></a>

### Componente `card`

Galeria: `card`. Tokens: 10.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `card.radius` | `--smz-card-radius` | dimension | `{radius.card}` | Raio do cartão. |
| `card.fontSize` | `--smz-card-font-size` | dimension | `{text.md}` | Tamanho de fonte do cartão. |
| `card.background` | `--smz-card-background` | color | `{color.surface.1}` | Fundo do cartão. |
| `card.color` | `--smz-card-color` | color | `{color.fg.default}` | Texto do cartão. |
| `card.shadow` | `--smz-card-shadow` | shadow | `{shadow.card}` | Sombra do cartão. |
| `card.body.gap` | `--smz-card-body-gap` | dimension | `0.5rem` | Espaço entre o título, o subtítulo, o conteúdo e o rodapé do cartão. |
| `card.body.padding` | `--smz-card-body-padding` | dimension | `1.25rem` | Padding do corpo do cartão. |
| `card.title.fontSize` | `--smz-card-title-font-size` | dimension | `{text.xl}` | Tamanho de fonte do título do cartão. |
| `card.title.fontWeight` | `--smz-card-title-font-weight` | fontWeight | `600` | Peso da fonte do título do cartão. |
| `card.subtitle.color` | `--smz-card-subtitle-color` | color | `{color.fg.muted}` | Texto do subtítulo do cartão. |

<a id="c-card-list"></a>

### Componente `cardList`

Galeria: `smz-cards`. Tokens: 27.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `cardList.header.title.fontSize` | `--smz-card-list-header-title-font-size` | dimension | `{text.xl}` | Tamanho de fonte do título da lista de cartões. |
| `cardList.header.title.lineHeight` | `--smz-card-list-header-title-line-height` | dimension | `1.75rem` | Altura de linha do título da lista de cartões. |
| `cardList.divider.borderColor` | `--smz-card-list-divider-border-color` | color | `{color.surface.3}` | Divisor entre os itens da lista de cartões na visão em lista. |
| `cardList.item.title.fontWeight` | `--smz-card-list-item-title-font-weight` | fontWeight | `700` | Peso da fonte do título do cartão. |
| `cardList.item.subtitle.fontSize` | `--smz-card-list-item-subtitle-font-size` | dimension | `{text.md}` | Tamanho de fonte do subtítulo do cartão. |
| `cardList.item.subtitle.lineHeight` | `--smz-card-list-item-subtitle-line-height` | dimension | `1.25rem` | Altura de linha do subtítulo do cartão. |
| `cardList.item.text.fontSize` | `--smz-card-list-item-text-font-size` | dimension | `{text.md}` | Tamanho de fonte dos textos e das informações do cartão. |
| `cardList.item.text.lineHeight` | `--smz-card-list-item-text-line-height` | dimension | `1.25rem` | Altura de linha dos textos e das informações do cartão. |
| `cardList.item.caption.fontSize` | `--smz-card-list-item-caption-font-size` | dimension | `{text.xs}` | Tamanho de fonte da legenda do título e das informações do cartão. |
| `cardList.item.caption.lineHeight` | `--smz-card-list-item-caption-line-height` | dimension | `1rem` | Altura de linha da legenda do título e das informações do cartão. |
| `cardList.item.caption.color` | `--smz-card-list-item-caption-color` | color | `{color.fg.muted}` | Texto da legenda do título e das informações do cartão. |
| `cardList.item.tag.paddingX` | `--smz-card-list-item-tag-padding-x` | dimension | `0.5rem` | Padding horizontal da etiqueta do cartão. |
| `cardList.item.tag.paddingY` | `--smz-card-list-item-tag-padding-y` | dimension | `0.25rem` | Padding vertical da etiqueta do cartão. |
| `cardList.item.tag.radius` | `--smz-card-list-item-tag-radius` | dimension | `0.25rem` | Raio da etiqueta do cartão. |
| `cardList.item.tag.fontSize` | `--smz-card-list-item-tag-font-size` | dimension | `{text.md}` | Tamanho de fonte da etiqueta do cartão. |
| `cardList.item.tag.lineHeight` | `--smz-card-list-item-tag-line-height` | dimension | `1.25rem` | Altura de linha da etiqueta do cartão. |
| `cardList.item.tag.background` | `--smz-card-list-item-tag-background` | color | `#e5e7eb` | Fundo da etiqueta do cartão. |
| `cardList.item.tag.color` | `--smz-card-list-item-tag-color` | color | `#f8fafc` | Texto da etiqueta do cartão. |
| `cardList.item.bullet.size` | `--smz-card-list-item-bullet-size` | dimension | `1rem` | Largura e altura do marcador de cada informação do cartão. |
| `cardList.item.bullet.radius` | `--smz-card-list-item-bullet-radius` | dimension | `1rem` | Raio do marcador de cada informação do cartão. |
| `cardList.item.bullet.background` | `--smz-card-list-item-bullet-background` | color | `#e5e7eb` | Fundo do marcador de cada informação do cartão. |
| `cardList.item.image.height` | `--smz-card-list-item-image-height` | dimension | `15rem` | Altura da imagem do cartão de imagem com detalhes. |
| `cardList.item.image.radius` | `--smz-card-list-item-image-radius` | dimension | `{radius.control}` | Raio da imagem do cartão de imagem com detalhes. |
| `cardList.info.radius` | `--smz-card-list-info-radius` | dimension | `{radius.control}` | Raio do cartão de informações (modelo info A). |
| `cardList.info.padding` | `--smz-card-list-info-padding` | dimension | `0.75rem` | Padding do cartão de informações (modelo info A). |
| `cardList.info.bar.borderWidth` | `--smz-card-list-info-bar-border-width` | dimension | `8px` | Largura da barra lateral do cartão de informações (modelo info A). |
| `cardList.flip.duration` | `--smz-card-list-flip-duration` | duration | `200ms` | Duração da virada do cartão que vira (flip card). |

<a id="c-chart"></a>

### Componente `chart`

Galeria: `smz-charts`. Tokens: 4.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `chart.title.color` | `--smz-chart-title-color` | color | `#666` | Cor do título do gráfico. |
| `chart.legend.color` | `--smz-chart-legend-color` | color | `#666` | Cor do texto da legenda do gráfico. |
| `chart.axis.color` | `--smz-chart-axis-color` | color | `#666` | Cor dos rótulos e dos títulos dos eixos do gráfico. |
| `chart.grid.color` | `--smz-chart-grid-color` | color | `rgba(0, 0, 0, 0.1)` | Cor das linhas de grade e da linha dos eixos do gráfico. |

<a id="c-checkbox"></a>

### Componente `checkbox`

Galeria: `checkbox`. Tokens: 16.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `checkbox.gap` | `--smz-checkbox-gap` | dimension | `0.5rem` | Espaço entre a caixa do checkbox e o rótulo. |
| `checkbox.color` | `--smz-checkbox-color` | color | `{color.fg.default}` | Texto do rótulo do checkbox. |
| `checkbox.fontSize` | `--smz-checkbox-font-size` | dimension | `{text.md}` | Tamanho de fonte do rótulo do checkbox. |
| `checkbox.focus.ringColor` | `--smz-checkbox-focus-ring-color` | color | `{color.focus}` | Cor do anel de foco da caixa do checkbox. |
| `checkbox.disabled.opacity` | `--smz-checkbox-disabled-opacity` | number | `{opacity.disabled}` | Opacidade do checkbox desabilitado. |
| `checkbox.box.size` | `--smz-checkbox-box-size` | dimension | `1.25rem` | Largura e altura da caixa do checkbox. |
| `checkbox.box.radius` | `--smz-checkbox-box-radius` | dimension | `0.25rem` | Raio da caixa do checkbox. |
| `checkbox.box.background` | `--smz-checkbox-box-background` | color | `{color.surface.1}` | Fundo da caixa do checkbox desmarcado. |
| `checkbox.box.borderColor` | `--smz-checkbox-box-border-color` | color | `{color.line.strong}` | Borda da caixa do checkbox desmarcado. |
| `checkbox.box.borderWidth` | `--smz-checkbox-box-border-width` | dimension | `1px` | Espessura da borda da caixa do checkbox. |
| `checkbox.box.duration` | `--smz-checkbox-box-duration` | duration | `{duration.default}` | Duração da transição de cor da caixa do checkbox. |
| `checkbox.box.checked.background` | `--smz-checkbox-box-checked-background` | color | `{color.primary.default}` | Fundo da caixa do checkbox marcado. |
| `checkbox.box.checked.borderColor` | `--smz-checkbox-box-checked-border-color` | color | `{color.primary.default}` | Borda da caixa do checkbox marcado. |
| `checkbox.box.checked.color` | `--smz-checkbox-box-checked-color` | color | `{color.primary.contrast}` | Cor do ícone de marcação do checkbox. |
| `checkbox.box.invalid.borderColor` | `--smz-checkbox-box-invalid-border-color` | color | `{color.danger.default}` | Borda da caixa do checkbox quando o controle está inválido e sujo. |
| `checkbox.icon.size` | `--smz-checkbox-icon-size` | dimension | `0.875rem` | Largura e altura do ícone de marcação do checkbox. |

<a id="c-color-picker"></a>

### Componente `colorPicker`

Galeria: `color-picker`. Tokens: 8.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `colorPicker.width` | `--smz-color-picker-width` | dimension | `3rem` | Largura da amostra do seletor de cor. |
| `colorPicker.height` | `--smz-color-picker-height` | dimension | `{control.height.md}` | Altura da amostra do seletor de cor. |
| `colorPicker.padding` | `--smz-color-picker-padding` | dimension | `0.25rem` | Padding entre a borda e a cor da amostra do seletor de cor. |
| `colorPicker.radius` | `--smz-color-picker-radius` | dimension | `{radius.control}` | Raio da amostra do seletor de cor. |
| `colorPicker.background` | `--smz-color-picker-background` | color | `{color.surface.1}` | Fundo da amostra do seletor de cor, em volta da cor. |
| `colorPicker.borderColor` | `--smz-color-picker-border-color` | color | `{color.line.strong}` | Borda da amostra do seletor de cor. |
| `colorPicker.focus.ringColor` | `--smz-color-picker-focus-ring-color` | color | `{color.focus}` | Cor do anel de foco do seletor de cor. |
| `colorPicker.disabled.opacity` | `--smz-color-picker-disabled-opacity` | number | `{opacity.disabled}` | Opacidade do seletor de cor desabilitado. |

<a id="c-comments"></a>

### Componente `comments`

Galeria: `smz-comments`. Tokens: 1.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `comments.author.fontWeight` | `--smz-comments-author-font-weight` | fontWeight | `700` | Peso da fonte do nome de quem escreveu o comentário. |

<a id="c-configurator"></a>

### Componente `configurator`

Galeria: `layout-configurator`. Tokens: 3.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `configurator.offset` | `--smz-configurator-offset` | dimension | `3.25rem` | Distância do painel do configurador ao topo do botão que o abre. |
| `configurator.shadow` | `--smz-configurator-shadow` | shadow | `0px 3px 5px rgba(0,0,0,0.02), 0px 0px 2px rgba(0,0,0,0.05), 0px 1px 4px rgba(0,0,0,0.08)` | Sombra do painel do configurador. |
| `configurator.label.fontWeight` | `--smz-configurator-label-font-weight` | fontWeight | `600` | Peso da fonte dos rótulos das seções do configurador. |

<a id="c-data-info"></a>

### Componente `dataInfo`

Galeria: `smz-data-info`. Tokens: 2.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `dataInfo.image.maxWidth` | `--smz-data-info-image-max-width` | dimension | `250px` | Largura máxima da imagem do aviso de lista vazia. |
| `dataInfo.title.fontSize` | `--smz-data-info-title-font-size` | dimension | `{layout.heading.h3.fontSize}` | Tamanho de fonte do título (mensagem) do aviso de lista vazia. Padrão: o do título h3 da casca. |

<a id="c-data-view"></a>

### Componente `dataView`

Galeria: `data-view`. Tokens: 3.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `dataView.color` | `--smz-data-view-color` | color | `{color.fg.default}` | Texto do data-view. |
| `dataView.header.margin` | `--smz-data-view-header-margin` | dimension | `0.75rem` | Espaço abaixo do cabeçalho do data-view. |
| `dataView.footer.margin` | `--smz-data-view-footer-margin` | dimension | `0.75rem` | Espaço acima do rodapé do data-view. |

<a id="c-date-picker"></a>

### Componente `datePicker`

Galeria: `date-picker`. Tokens: 74.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `datePicker.field.height` | `--smz-date-picker-field-height` | dimension | `{input.md.height}` | Altura do campo do date-picker. |
| `datePicker.field.radius` | `--smz-date-picker-field-radius` | dimension | `{input.radius}` | Raio do campo do date-picker. |
| `datePicker.field.paddingX` | `--smz-date-picker-field-padding-x` | dimension | `{input.md.paddingX}` | Padding horizontal do campo do date-picker. |
| `datePicker.field.fontSize` | `--smz-date-picker-field-font-size` | dimension | `{input.md.fontSize}` | Tamanho de fonte do campo do date-picker. |
| `datePicker.field.background` | `--smz-date-picker-field-background` | color | `{input.background}` | Fundo do campo do date-picker. |
| `datePicker.field.color` | `--smz-date-picker-field-color` | color | `{input.color}` | Texto da data no campo do date-picker. |
| `datePicker.field.borderColor` | `--smz-date-picker-field-border-color` | color | `{input.borderColor}` | Borda do campo do date-picker. |
| `datePicker.field.duration` | `--smz-date-picker-field-duration` | duration | `{input.duration}` | Duração da transição de cor do campo do date-picker. |
| `datePicker.field.focus.borderColor` | `--smz-date-picker-field-focus-border-color` | color | `{input.focus.borderColor}` | Borda do campo do date-picker em foco. |
| `datePicker.field.focus.ringColor` | `--smz-date-picker-field-focus-ring-color` | color | `{input.focus.ringColor}` | Anel de foco do campo do date-picker. |
| `datePicker.field.invalid.borderColor` | `--smz-date-picker-field-invalid-border-color` | color | `{input.invalid.borderColor}` | Borda do campo do date-picker inválido. |
| `datePicker.field.disabled.opacity` | `--smz-date-picker-field-disabled-opacity` | number | `{input.disabled.opacity}` | Opacidade do campo do date-picker desabilitado. |
| `datePicker.field.disabled.background` | `--smz-date-picker-field-disabled-background` | color | `{datePicker.field.background}` | Fundo do campo do date-picker desabilitado. |
| `datePicker.field.disabled.color` | `--smz-date-picker-field-disabled-color` | color | `{datePicker.field.color}` | Texto do campo do date-picker desabilitado. |
| `datePicker.field.disabled.borderColor` | `--smz-date-picker-field-disabled-border-color` | color | `{datePicker.field.borderColor}` | Borda do campo do date-picker desabilitado. |
| `datePicker.placeholder.color` | `--smz-date-picker-placeholder-color` | color | `{color.fg.subtle}` | Texto do placeholder do date-picker. |
| `datePicker.icon.radius` | `--smz-date-picker-icon-radius` | dimension | `{radius.control}` | Raio dos cantos direitos do botão de calendário do date-picker. |
| `datePicker.icon.color` | `--smz-date-picker-icon-color` | color | `{color.fg.muted}` | Ícone do botão de calendário do date-picker. |
| `datePicker.icon.hover.color` | `--smz-date-picker-icon-hover-color` | color | `{color.fg.default}` | Ícone do botão de calendário do date-picker sob o ponteiro. |
| `datePicker.icon.disabled.opacity` | `--smz-date-picker-icon-disabled-opacity` | number | `{opacity.disabled}` | Opacidade do botão de calendário do date-picker desabilitado. |
| `datePicker.panel.offset` | `--smz-date-picker-panel-offset` | dimension | `4px` | Distância entre o campo e o painel do date-picker. |
| `datePicker.panel.width` | `--smz-date-picker-panel-width` | dimension | `18rem` | Largura do painel do date-picker. |
| `datePicker.panel.padding` | `--smz-date-picker-panel-padding` | dimension | `0.75rem` | Padding do painel do date-picker. |
| `datePicker.panel.radius` | `--smz-date-picker-panel-radius` | dimension | `{radius.overlay}` | Raio do painel do date-picker. |
| `datePicker.panel.fontSize` | `--smz-date-picker-panel-font-size` | dimension | `{text.md}` | Tamanho de fonte do painel do date-picker. |
| `datePicker.panel.background` | `--smz-date-picker-panel-background` | color | `{color.surface.2}` | Fundo do painel do date-picker. |
| `datePicker.panel.color` | `--smz-date-picker-panel-color` | color | `{color.fg.default}` | Texto do painel do date-picker. |
| `datePicker.panel.borderColor` | `--smz-date-picker-panel-border-color` | color | `{color.line.default}` | Borda do painel do date-picker. |
| `datePicker.panel.shadow` | `--smz-date-picker-panel-shadow` | shadow | `{shadow.overlay}` | Sombra do painel do date-picker. |
| `datePicker.header.gap` | `--smz-date-picker-header-gap` | dimension | `0.25rem` | Espaço entre a navegação e o título (mês e ano) do date-picker. |
| `datePicker.header.fontWeight` | `--smz-date-picker-header-font-weight` | fontWeight | `500` | Peso da fonte do título (mês e ano) do date-picker. |
| `datePicker.button.hover.background` | `--smz-date-picker-button-hover-background` | color | `{color.surface.3}` | Fundo dos botões do painel do date-picker sob o ponteiro: navegação, título, hora e AM/PM. |
| `datePicker.nav.radius` | `--smz-date-picker-nav-radius` | dimension | `{radius.pill}` | Raio dos botões de mês anterior e seguinte do date-picker. |
| `datePicker.title.radius` | `--smz-date-picker-title-radius` | dimension | `{radius.control}` | Raio dos botões de mês e ano no título do date-picker. |
| `datePicker.title.paddingX` | `--smz-date-picker-title-padding-x` | dimension | `0.5rem` | Padding horizontal dos botões de mês e ano no título do date-picker. |
| `datePicker.title.paddingY` | `--smz-date-picker-title-padding-y` | dimension | `0.25rem` | Padding vertical dos botões de mês e ano no título do date-picker. |
| `datePicker.grid.gap` | `--smz-date-picker-grid-gap` | dimension | `0.25rem` | Espaço entre as linhas de dias e entre as células de mês e ano do date-picker. |
| `datePicker.weekday.paddingY` | `--smz-date-picker-weekday-padding-y` | dimension | `0.25rem` | Padding vertical do nome do dia da semana no date-picker. |
| `datePicker.weekday.fontSize` | `--smz-date-picker-weekday-font-size` | dimension | `{text.xs}` | Tamanho de fonte do nome do dia da semana no date-picker. |
| `datePicker.weekday.fontWeight` | `--smz-date-picker-weekday-font-weight` | fontWeight | `500` | Peso da fonte do nome do dia da semana no date-picker. |
| `datePicker.weekday.color` | `--smz-date-picker-weekday-color` | color | `{color.fg.muted}` | Texto do nome do dia da semana no date-picker. |
| `datePicker.day.radius` | `--smz-date-picker-day-radius` | dimension | `{radius.pill}` | Raio do dia no calendário do date-picker. |
| `datePicker.day.fontSize` | `--smz-date-picker-day-font-size` | dimension | `{text.sm}` | Tamanho de fonte do dia no calendário do date-picker. |
| `datePicker.day.duration` | `--smz-date-picker-day-duration` | duration | `{duration.default}` | Duração da transição de cor do dia no calendário do date-picker. |
| `datePicker.day.hover.background` | `--smz-date-picker-day-hover-background` | color | `{color.surface.3}` | Fundo do dia sob o ponteiro no date-picker. |
| `datePicker.day.selected.background` | `--smz-date-picker-day-selected-background` | color | `{color.primary.default}` | Fundo do dia selecionado no date-picker. |
| `datePicker.day.selected.color` | `--smz-date-picker-day-selected-color` | color | `{color.primary.contrast}` | Texto do dia selecionado no date-picker. |
| `datePicker.day.range.background` | `--smz-date-picker-day-range-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo dos dias dentro do intervalo selecionado no date-picker. |
| `datePicker.day.range.color` | `--smz-date-picker-day-range-color` | color | `{color.primary.default}` | Texto dos dias dentro do intervalo selecionado no date-picker. |
| `datePicker.day.today.borderColor` | `--smz-date-picker-day-today-border-color` | color | `{color.primary.default}` | Borda do dia de hoje no date-picker. |
| `datePicker.day.today.color` | `--smz-date-picker-day-today-color` | color | `{color.primary.default}` | Texto do dia de hoje no date-picker. |
| `datePicker.day.outside.color` | `--smz-date-picker-day-outside-color` | color | `{color.fg.subtle}` | Texto dos dias de outro mês no date-picker. |
| `datePicker.day.disabled.opacity` | `--smz-date-picker-day-disabled-opacity` | number | `0.4` | Opacidade do dia fora dos limites mínimo e máximo no date-picker. |
| `datePicker.cell.radius` | `--smz-date-picker-cell-radius` | dimension | `{radius.control}` | Raio da célula de mês ou de ano do date-picker. |
| `datePicker.cell.paddingX` | `--smz-date-picker-cell-padding-x` | dimension | `0.5rem` | Padding horizontal da célula de mês ou de ano do date-picker. |
| `datePicker.cell.paddingY` | `--smz-date-picker-cell-padding-y` | dimension | `0.75rem` | Padding vertical da célula de mês ou de ano do date-picker. |
| `datePicker.cell.fontSize` | `--smz-date-picker-cell-font-size` | dimension | `{text.sm}` | Tamanho de fonte da célula de mês ou de ano do date-picker. |
| `datePicker.cell.hover.background` | `--smz-date-picker-cell-hover-background` | color | `{color.surface.3}` | Fundo da célula de mês ou de ano sob o ponteiro no date-picker. |
| `datePicker.cell.selected.background` | `--smz-date-picker-cell-selected-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo do mês ou do ano em exibição no date-picker. |
| `datePicker.cell.selected.color` | `--smz-date-picker-cell-selected-color` | color | `{color.primary.default}` | Texto do mês ou do ano em exibição no date-picker. |
| `datePicker.time.gap` | `--smz-date-picker-time-gap` | dimension | `0.25rem` | Espaço entre hora, minuto e segundo no date-picker. |
| `datePicker.time.fontSize` | `--smz-date-picker-time-font-size` | dimension | `{text.lg}` | Tamanho de fonte da hora no date-picker. |
| `datePicker.time.borderColor` | `--smz-date-picker-time-border-color` | color | `{color.line.default}` | Divisor entre o calendário e a hora do date-picker. |
| `datePicker.time.step.radius` | `--smz-date-picker-time-step-radius` | dimension | `0.25rem` | Raio dos botões de aumentar e diminuir a hora do date-picker. |
| `datePicker.ampm.radius` | `--smz-date-picker-ampm-radius` | dimension | `{radius.control}` | Raio do botão AM/PM do date-picker. |
| `datePicker.ampm.fontSize` | `--smz-date-picker-ampm-font-size` | dimension | `{text.sm}` | Tamanho de fonte do botão AM/PM do date-picker. |
| `datePicker.ampm.borderColor` | `--smz-date-picker-ampm-border-color` | color | `{color.line.strong}` | Borda do botão AM/PM do date-picker. |
| `datePicker.buttonbar.borderColor` | `--smz-date-picker-buttonbar-border-color` | color | `{color.line.default}` | Divisor acima da barra de botões do date-picker. |
| `datePicker.buttonbar.button.radius` | `--smz-date-picker-buttonbar-button-radius` | dimension | `{radius.control}` | Raio dos botões "hoje" e "limpar" do date-picker. |
| `datePicker.buttonbar.button.paddingX` | `--smz-date-picker-buttonbar-button-padding-x` | dimension | `0.75rem` | Padding horizontal dos botões "hoje" e "limpar" do date-picker. |
| `datePicker.buttonbar.button.paddingY` | `--smz-date-picker-buttonbar-button-padding-y` | dimension | `0.25rem` | Padding vertical dos botões "hoje" e "limpar" do date-picker. |
| `datePicker.buttonbar.button.fontSize` | `--smz-date-picker-buttonbar-button-font-size` | dimension | `{text.sm}` | Tamanho de fonte dos botões "hoje" e "limpar" do date-picker. |
| `datePicker.buttonbar.button.color` | `--smz-date-picker-buttonbar-button-color` | color | `{color.primary.default}` | Texto dos botões "hoje" e "limpar" do date-picker. |
| `datePicker.buttonbar.button.hover.background` | `--smz-date-picker-buttonbar-button-hover-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo dos botões "hoje" e "limpar" do date-picker sob o ponteiro. |

<a id="c-dialog"></a>

### Componente `dialog`

Galeria: `dialog`. Tokens: 34.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `dialog.maxWidth` | `--smz-dialog-max-width` | dimension | `95vw` | Largura máxima do dialog (fora do modo maximizado). |
| `dialog.maxHeight` | `--smz-dialog-max-height` | dimension | `90vh` | Altura máxima do dialog (fora do modo maximizado). |
| `dialog.radius` | `--smz-dialog-radius` | dimension | `{radius.overlay}` | Raio do dialog. |
| `dialog.maximized.radius` | `--smz-dialog-maximized-radius` | dimension | `0` | Raio do dialog maximizado, que ocupa a tela toda. |
| `dialog.background` | `--smz-dialog-background` | color | `{color.surface.2}` | Fundo do dialog. |
| `dialog.color` | `--smz-dialog-color` | color | `{color.fg.default}` | Texto do dialog. |
| `dialog.borderColor` | `--smz-dialog-border-color` | color | `{color.line.default}` | Borda do dialog. |
| `dialog.shadow` | `--smz-dialog-shadow` | shadow | `{shadow.overlay}` | Sombra do dialog. |
| `dialog.header.gap` | `--smz-dialog-header-gap` | dimension | `1rem` | Espaço entre o título e as ações do cabeçalho do dialog. |
| `dialog.header.paddingX` | `--smz-dialog-header-padding-x` | dimension | `1rem` | Padding horizontal do cabeçalho do dialog. |
| `dialog.header.paddingY` | `--smz-dialog-header-padding-y` | dimension | `0.75rem` | Padding vertical do cabeçalho do dialog. |
| `dialog.header.borderColor` | `--smz-dialog-header-border-color` | color | `{color.line.default}` | Divisor abaixo do cabeçalho do dialog e borda do botão fechar na variante `outlined`. |
| `dialog.header.background` | `--smz-dialog-header-background` | color | `transparent` | Fundo do cabeçalho do dialog. Os cantos de cima seguem `dialog.radius`. Para um cabeçalho escuro, ajuste também `dialog.action.color` e `dialog.action.hover.*`. |
| `dialog.header.color` | `--smz-dialog-header-color` | color | `{dialog.color}` | Texto (título) do cabeçalho do dialog. |
| `dialog.title.fontSize` | `--smz-dialog-title-font-size` | dimension | `{text.lg}` | Tamanho de fonte do título do dialog. |
| `dialog.title.fontWeight` | `--smz-dialog-title-font-weight` | fontWeight | `500` | Peso da fonte do título do dialog. |
| `dialog.actions.gap` | `--smz-dialog-actions-gap` | dimension | `0.25rem` | Espaço entre os botões de maximizar e fechar do dialog. |
| `dialog.action.radius` | `--smz-dialog-action-radius` | dimension | `{radius.pill}` | Raio dos botões de maximizar e fechar do dialog. |
| `dialog.action.color` | `--smz-dialog-action-color` | color | `{color.fg.muted}` | Ícone dos botões de maximizar e fechar do dialog. |
| `dialog.action.duration` | `--smz-dialog-action-duration` | duration | `{duration.default}` | Duração da transição de cor dos botões de maximizar e fechar do dialog. |
| `dialog.action.hover.background` | `--smz-dialog-action-hover-background` | color | `{color.surface.3}` | Fundo dos botões de maximizar e fechar do dialog sob o ponteiro. |
| `dialog.action.hover.color` | `--smz-dialog-action-hover-color` | color | `{dialog.action.color}` | Ícone dos botões de maximizar e fechar do dialog sob o ponteiro. |
| `dialog.action.focus.ringColor` | `--smz-dialog-action-focus-ring-color` | color | `{color.focus}` | Anel de foco dos botões de maximizar e fechar do dialog. |
| `dialog.content.padding` | `--smz-dialog-content-padding` | dimension | `1rem` | Padding da área de conteúdo do dialog. |
| `dialog.footer.gap` | `--smz-dialog-footer-gap` | dimension | `0.5rem` | Espaço entre os botões do rodapé do dialog. |
| `dialog.footer.paddingX` | `--smz-dialog-footer-padding-x` | dimension | `1rem` | Padding horizontal do rodapé do dialog. |
| `dialog.footer.paddingY` | `--smz-dialog-footer-padding-y` | dimension | `0.75rem` | Padding vertical do rodapé do dialog. |
| `dialog.footer.borderColor` | `--smz-dialog-footer-border-color` | color | `{color.line.default}` | Divisor acima do rodapé do dialog. |
| `dialog.confirm.gap` | `--smz-dialog-confirm-gap` | dimension | `0.75rem` | Espaço entre o ícone e a mensagem da confirmação. |
| `dialog.confirm.fontSize` | `--smz-dialog-confirm-font-size` | dimension | `{text.md}` | Tamanho de fonte da mensagem da confirmação. |
| `dialog.confirm.color` | `--smz-dialog-confirm-color` | color | `{color.fg.default}` | Texto da mensagem da confirmação. |
| `dialog.confirm.icon.fontSize` | `--smz-dialog-confirm-icon-font-size` | dimension | `{text.xl}` | Tamanho do ícone da confirmação. |
| `dialog.confirm.icon.color` | `--smz-dialog-confirm-icon-color` | color | `{color.warning.default}` | Cor do ícone da confirmação. |
| `dialog.confirm.actions.gap` | `--smz-dialog-confirm-actions-gap` | dimension | `0.5rem` | Espaço entre os botões de rejeitar e aceitar da confirmação. |

<a id="c-divider"></a>

### Componente `divider`

Galeria: `divider`. Tokens: 4.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `divider.background` | `--smz-divider-background` | color | `{color.line.default}` | Cor da linha do divisor. |
| `divider.size` | `--smz-divider-size` | dimension | `1px` | Espessura da linha do divisor. |
| `divider.horizontal.margin` | `--smz-divider-horizontal-margin` | dimension | `1rem` | Margem acima e abaixo do divisor horizontal. |
| `divider.vertical.margin` | `--smz-divider-vertical-margin` | dimension | `0.75rem` | Margem à esquerda e à direita do divisor vertical. |

<a id="c-dock"></a>

### Componente `dock`

Galeria: `smz-dock`. Tokens: 4.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `dock.zIndex` | `--smz-dock-z-index` | number | `50` | Camada (z-index) da barra de diálogos minimizados. |
| `dock.item.width` | `--smz-dock-item-width` | dimension | `4rem` | Largura de cada item (ícone da janela minimizada) do dock. |
| `dock.label.color` | `--smz-dock-label-color` | color | `#000` | Texto do rótulo sobre o ícone do item do dock. |
| `dock.label.fontWeight` | `--smz-dock-label-font-weight` | fontWeight | `500` | Peso da fonte do rótulo do item do dock. |

<a id="c-document"></a>

### Componente `document`

Galeria: `smz-documents`. Tokens: 29.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `document.viewer.background` | `--smz-document-viewer-background` | color | `{color.surface.1}` | Fundo da área do visualizador, em volta da folha do documento. |
| `document.paper.background` | `--smz-document-paper-background` | color | `#ffffff` | Fundo da folha do documento. |
| `document.paper.color` | `--smz-document-paper-color` | color | `#000000` | Texto da folha do documento. |
| `document.paper.borderColor` | `--smz-document-paper-border-color` | color | `#ffffff` | Borda da folha do documento. |
| `document.paper.shadow` | `--smz-document-paper-shadow` | shadow | `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` | Sombra da folha do documento. |
| `document.text.base.fontSize` | `--smz-document-text-base-font-size` | dimension | `1em` | Tamanho de fonte do texto padrão do documento (`smz-document-text-base`). |
| `document.text.base.lineHeight` | `--smz-document-text-base-line-height` | dimension | `1.5em` | Altura de linha do texto padrão do documento (`smz-document-text-base`). |
| `document.text.xs.fontSize` | `--smz-document-text-xs-font-size` | dimension | `0.75em` | Tamanho de fonte do texto extra pequeno do documento (`smz-document-text-xs`). |
| `document.text.xs.lineHeight` | `--smz-document-text-xs-line-height` | dimension | `1em` | Altura de linha do texto extra pequeno do documento (`smz-document-text-xs`). |
| `document.text.lg.fontSize` | `--smz-document-text-lg-font-size` | dimension | `1.125em` | Tamanho de fonte do texto grande do documento (`smz-document-text-lg`). |
| `document.text.lg.lineHeight` | `--smz-document-text-lg-line-height` | dimension | `1.75em` | Altura de linha do texto grande do documento (`smz-document-text-lg`). |
| `document.text.2xl.fontSize` | `--smz-document-text-2xl-font-size` | dimension | `1.5em` | Tamanho de fonte do texto de título do documento (`smz-document-text-2xl`). |
| `document.text.2xl.lineHeight` | `--smz-document-text-2xl-line-height` | dimension | `2em` | Altura de linha do texto de título do documento (`smz-document-text-2xl`). |
| `document.cell.borderColor` | `--smz-document-cell-border-color` | color | `#424242` | Borda das células do documento (`smz-document-border` e variações por lado). |
| `document.cell.borderWidth` | `--smz-document-cell-border-width` | dimension | `1px` | Espessura da borda das células do documento. |
| `document.content.background` | `--smz-document-content-background` | color | `#ffffff` | Fundo de cada bloco de conteúdo do documento. |
| `document.title.background` | `--smz-document-title-background` | color | `#e5e7eb` | Fundo do título do documento. |
| `document.title.color` | `--smz-document-title-color` | color | `#000000` | Texto do título do documento. |
| `document.title.fontWeight` | `--smz-document-title-font-weight` | fontWeight | `700` | Peso da fonte do título do documento. |
| `document.subTitle.color` | `--smz-document-sub-title-color` | color | `#000000` | Texto do subtítulo do documento. |
| `document.subTitle.fontWeight` | `--smz-document-sub-title-font-weight` | fontWeight | `700` | Peso da fonte do subtítulo do documento. |
| `document.field.label.color` | `--smz-document-field-label-color` | color | `#000000` | Texto do rótulo do campo do documento. |
| `document.field.text.color` | `--smz-document-field-text-color` | color | `#000000` | Texto do valor do campo do documento. |
| `document.field.alert.color` | `--smz-document-field-alert-color` | color | `red` | Texto do valor do campo do documento em alerta (`useAlert`). |
| `document.table.background` | `--smz-document-table-background` | color | `#ffffff` | Fundo da tabela do documento. |
| `document.table.color` | `--smz-document-table-color` | color | `#000000` | Texto da tabela do documento. |
| `document.table.header.background` | `--smz-document-table-header-background` | color | `#e5e7eb` | Fundo do cabeçalho das colunas da tabela do documento. |
| `document.component.background` | `--smz-document-component-background` | color | `#ffffff` | Fundo da célula de componente injetado do documento. |
| `document.component.color` | `--smz-document-component-color` | color | `#000000` | Texto da célula de componente injetado do documento. |

<a id="c-drawer"></a>

### Componente `drawer`

Galeria: `drawer`. Tokens: 20.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `drawer.width` | `--smz-drawer-width` | dimension | `20rem` | Largura do drawer aberto à esquerda ou à direita. |
| `drawer.height` | `--smz-drawer-height` | dimension | `20rem` | Altura do drawer aberto no topo ou na base. |
| `drawer.background` | `--smz-drawer-background` | color | `{color.surface.2}` | Fundo do drawer. |
| `drawer.color` | `--smz-drawer-color` | color | `{color.fg.default}` | Texto do drawer. |
| `drawer.borderColor` | `--smz-drawer-border-color` | color | `{color.line.default}` | Borda do drawer no lado voltado para a página. |
| `drawer.shadow` | `--smz-drawer-shadow` | shadow | `{shadow.overlay}` | Sombra do drawer. |
| `drawer.header.gap` | `--smz-drawer-header-gap` | dimension | `1rem` | Espaço entre o título e o botão fechar do drawer. |
| `drawer.header.paddingX` | `--smz-drawer-header-padding-x` | dimension | `1rem` | Padding horizontal do cabeçalho do drawer. |
| `drawer.header.paddingY` | `--smz-drawer-header-padding-y` | dimension | `0.75rem` | Padding vertical do cabeçalho do drawer. |
| `drawer.header.borderColor` | `--smz-drawer-header-border-color` | color | `{color.line.default}` | Divisor abaixo do cabeçalho do drawer. |
| `drawer.title.fontSize` | `--smz-drawer-title-font-size` | dimension | `{text.lg}` | Tamanho de fonte do título do drawer. |
| `drawer.title.fontWeight` | `--smz-drawer-title-font-weight` | fontWeight | `500` | Peso da fonte do título do drawer. |
| `drawer.close.radius` | `--smz-drawer-close-radius` | dimension | `{radius.pill}` | Raio do botão fechar do drawer. |
| `drawer.close.color` | `--smz-drawer-close-color` | color | `{color.fg.muted}` | Ícone do botão fechar do drawer. |
| `drawer.close.duration` | `--smz-drawer-close-duration` | duration | `{duration.default}` | Duração da transição de cor do botão fechar do drawer. |
| `drawer.close.hover.background` | `--smz-drawer-close-hover-background` | color | `{color.surface.3}` | Fundo do botão fechar do drawer sob o ponteiro. |
| `drawer.close.focus.ringColor` | `--smz-drawer-close-focus-ring-color` | color | `{color.focus}` | Anel de foco do botão fechar do drawer. |
| `drawer.footer.paddingX` | `--smz-drawer-footer-padding-x` | dimension | `1rem` | Padding horizontal do rodapé do drawer. |
| `drawer.footer.paddingY` | `--smz-drawer-footer-padding-y` | dimension | `0.75rem` | Padding vertical do rodapé do drawer. |
| `drawer.footer.borderColor` | `--smz-drawer-footer-border-color` | color | `{color.line.default}` | Divisor acima do rodapé do drawer. |

<a id="c-dynamic-dialog"></a>

### Componente `dynamicDialog`

Galeria: `smz-dialogs`, `smz-ui-guides`, `smz-export-dialog`. Tokens: 30.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `dynamicDialog.background` | `--smz-dynamic-dialog-background` | color | `{dialog.background}` | Fundo do diálogo do core. |
| `dynamicDialog.color` | `--smz-dynamic-dialog-color` | color | `{dialog.color}` | Texto do diálogo do core. |
| `dynamicDialog.borderColor` | `--smz-dynamic-dialog-border-color` | color | `{dialog.borderColor}` | Borda do diálogo do core. |
| `dynamicDialog.radius` | `--smz-dynamic-dialog-radius` | dimension | `{dialog.radius}` | Raio do diálogo do core. |
| `dynamicDialog.shadow` | `--smz-dynamic-dialog-shadow` | shadow | `{dialog.shadow}` | Sombra do diálogo do core. |
| `dynamicDialog.fontSize` | `--smz-dynamic-dialog-font-size` | dimension | `{text.md}` | Tamanho de fonte base do diálogo do core. |
| `dynamicDialog.mask.background` | `--smz-dynamic-dialog-mask-background` | color | `rgb(0 0 0 / 0.4)` | Fundo da máscara atrás do diálogo modal do core. |
| `dynamicDialog.header.padding` | `--smz-dynamic-dialog-header-padding` | dimension | `1.25rem 1.25rem 0` | Padding do cabeçalho do diálogo do core, todos os lados (base 0 por padrão: o espaço vem do conteúdo). Definido pelo app (tema, tema por escopo ou `setVariable`), vence `behaviors.contentPadding`, que sem ele dá o topo e as laterais do cabeçalho. A variável só existe quando o app a define; o padrão convertido por `base.rootFontSize` e `base.scale` fica em `--smz-dynamic-dialog-header-padding-default`. |
| `dynamicDialog.header.gap` | `--smz-dynamic-dialog-header-gap` | dimension | `0.5rem` | Espaço entre o título e as ações do cabeçalho do diálogo do core. |
| `dynamicDialog.header.background` | `--smz-dynamic-dialog-header-background` | color | `{dialog.header.background}` | Fundo do cabeçalho do diálogo do core. |
| `dynamicDialog.header.color` | `--smz-dynamic-dialog-header-color` | color | `{dynamicDialog.color}` | Texto (título) do cabeçalho do diálogo do core. Segue `dynamicDialog.color`; para um cabeçalho escuro, defina este token junto com `dynamicDialog.header.background`. |
| `dynamicDialog.title.fontSize` | `--smz-dynamic-dialog-title-font-size` | dimension | `1.25rem` | Tamanho de fonte do título do diálogo do core. |
| `dynamicDialog.title.fontWeight` | `--smz-dynamic-dialog-title-font-weight` | fontWeight | `600` | Peso da fonte do título do diálogo do core. |
| `dynamicDialog.action.size` | `--smz-dynamic-dialog-action-size` | dimension | `2rem` | Largura e altura dos botões do cabeçalho do diálogo do core (minimizar, maximizar, fechar). |
| `dynamicDialog.action.radius` | `--smz-dynamic-dialog-action-radius` | dimension | `{dialog.action.radius}` | Raio dos botões do cabeçalho do diálogo do core. |
| `dynamicDialog.action.borderColor` | `--smz-dynamic-dialog-action-border-color` | color | `{color.line.default}` | Cor da borda dos botões do cabeçalho do diálogo do core (aparece com `dynamicDialog.action.borderWidth`). |
| `dynamicDialog.action.borderWidth` | `--smz-dynamic-dialog-action-border-width` | dimension | `0` | Espessura da borda dos botões do cabeçalho do diálogo do core (fechar, maximizar, minimizar). Sem borda por padrão. |
| `dynamicDialog.action.color` | `--smz-dynamic-dialog-action-color` | color | `{dialog.action.color}` | Ícone dos botões do cabeçalho do diálogo do core. |
| `dynamicDialog.action.duration` | `--smz-dynamic-dialog-action-duration` | duration | `{dialog.action.duration}` | Duração da transição de cor dos botões do cabeçalho do diálogo do core. |
| `dynamicDialog.action.hover.background` | `--smz-dynamic-dialog-action-hover-background` | color | `{dialog.action.hover.background}` | Fundo dos botões do cabeçalho do diálogo do core sob o ponteiro. |
| `dynamicDialog.action.hover.color` | `--smz-dynamic-dialog-action-hover-color` | color | `{color.fg.default}` | Ícone dos botões do cabeçalho do diálogo do core sob o ponteiro. Não segue `dialog.action.hover.color`: num cabeçalho escuro, defina este token também. |
| `dynamicDialog.action.focus.outlineColor` | `--smz-dynamic-dialog-action-focus-outline-color` | color | `{dialog.action.focus.ringColor}` | Contorno de foco dos botões do cabeçalho do diálogo do core. |
| `dynamicDialog.content.padding` | `--smz-dynamic-dialog-content-padding` | dimension | `1.25rem` | Padding lateral e inferior da área de conteúdo do diálogo do core. |
| `dynamicDialog.footer.padding` | `--smz-dynamic-dialog-footer-padding` | dimension | `1.25rem` | Padding lateral e inferior do rodapé do diálogo do core (o topo é 0). Um valor só (`1rem`): a forma abreviada (`0.75rem 1rem`) invalida o padding do rodapé. Definido pelo app (tema, tema por escopo ou `setVariable`), vence `behaviors.contentPadding`, que sem ele dá as laterais e a base do rodapé. A variável só existe quando o app a define; o padrão convertido por `base.rootFontSize` e `base.scale` fica em `--smz-dynamic-dialog-footer-padding-default`. |
| `dynamicDialog.footer.gap` | `--smz-dynamic-dialog-footer-gap` | dimension | `{dialog.footer.gap}` | Espaço entre os botões do rodapé do diálogo do core. |
| `dynamicDialog.overlayPanel.shadow` | `--smz-dynamic-dialog-overlay-panel-shadow` | shadow | `0 1px 3px rgb(0 0 0 / 30%)` | Sombra do painel ancorado. |
| `dynamicDialog.overlayPanel.offset` | `--smz-dynamic-dialog-overlay-panel-offset` | dimension | `10px` | Distância entre o painel ancorado e o elemento alvo. |
| `dynamicDialog.guide.step.background` | `--smz-dynamic-dialog-guide-step-background` | color | `{color.surface.0}` | Fundo do marcador de passo do rodapé de guia. |
| `dynamicDialog.guide.step.active.background` | `--smz-dynamic-dialog-guide-step-active-background` | color | `{color.primary.default}` | Fundo do marcador do passo atual do rodapé de guia. |
| `dynamicDialog.formScale.fontSize` | `--smz-form-global-scale` | dimension | `1rem` | Tamanho de fonte base dos formulários do core. O preset do app (`globalStyleScale`, em rem) sobrescreve em runtime. |

<a id="c-easy-table"></a>

### Componente `easyTable`

Galeria: `easy-table`. Tokens: 22.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `easyTable.radius` | `--smz-easy-table-radius` | dimension | `{radius.control}` | Raio do contêiner da easy table. |
| `easyTable.shadow` | `--smz-easy-table-shadow` | shadow | `0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)` | Sombra do contêiner da easy table. |
| `easyTable.title.fontSize` | `--smz-easy-table-title-font-size` | dimension | `1.25rem` | Tamanho de fonte do título da easy table. |
| `easyTable.header.background` | `--smz-easy-table-header-background` | color | `#f9fafb` | Fundo do cabeçalho da easy table. |
| `easyTable.header.borderColor` | `--smz-easy-table-header-border-color` | color | `#e5e7eb` | Divisor abaixo do cabeçalho da easy table. |
| `easyTable.row.borderColor` | `--smz-easy-table-row-border-color` | color | `#f3f4f6` | Divisor entre as linhas da easy table. |
| `easyTable.row.odd.background` | `--smz-easy-table-row-odd-background` | color | `#ffffff` | Fundo da linha ímpar (primeira, terceira…) e da linha de tabela vazia da easy table. |
| `easyTable.row.even.background` | `--smz-easy-table-row-even-background` | color | `#f9fafb` | Fundo da linha par (segunda, quarta…) da easy table. |
| `easyTable.paginator.radius` | `--smz-easy-table-paginator-radius` | dimension | `0.375rem` | Raio do grupo de botões do paginador da easy table. |
| `easyTable.paginator.shadow` | `--smz-easy-table-paginator-shadow` | shadow | `0 1px 2px 0 rgb(0 0 0 / 0.05)` | Sombra do grupo de botões do paginador da easy table. |
| `easyTable.paginator.fontSize` | `--smz-easy-table-paginator-font-size` | dimension | `{text.md}` | Tamanho de fonte do paginador da easy table. |
| `easyTable.paginator.fontWeight` | `--smz-easy-table-paginator-font-weight` | fontWeight | `500` | Peso da fonte dos números e dos botões do paginador da easy table. |
| `easyTable.paginator.background` | `--smz-easy-table-paginator-background` | color | `#ffffff` | Fundo da faixa do paginador da easy table. |
| `easyTable.paginator.color` | `--smz-easy-table-paginator-color` | color | `#374151` | Texto do resumo e das reticências do paginador da easy table. |
| `easyTable.paginator.borderColor` | `--smz-easy-table-paginator-border-color` | color | `#e5e7eb` | Divisor acima do paginador da easy table. |
| `easyTable.paginator.button.background` | `--smz-easy-table-paginator-button-background` | color | `#ffffff` | Fundo dos botões do paginador da easy table. |
| `easyTable.paginator.button.color` | `--smz-easy-table-paginator-button-color` | color | `#6b7280` | Texto e ícone dos botões de página e de navegação do paginador da easy table. |
| `easyTable.paginator.button.borderColor` | `--smz-easy-table-paginator-button-border-color` | color | `#d1d5db` | Borda dos botões do paginador da easy table. |
| `easyTable.paginator.button.hover.background` | `--smz-easy-table-paginator-button-hover-background` | color | `#f9fafb` | Fundo do botão do paginador da easy table sob o ponteiro. |
| `easyTable.paginator.page.current.background` | `--smz-easy-table-paginator-page-current-background` | color | `#eef2ff` | Fundo do botão da página atual no paginador da easy table. |
| `easyTable.paginator.page.current.color` | `--smz-easy-table-paginator-page-current-color` | color | `#4f46e5` | Texto do botão da página atual no paginador da easy table. |
| `easyTable.paginator.page.current.borderColor` | `--smz-easy-table-paginator-page-current-border-color` | color | `#6366f1` | Borda do botão da página atual no paginador da easy table. |

<a id="c-event-timeline"></a>

### Componente `eventTimeline`

Galeria: `smz-timeline`. Tokens: 2.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `eventTimeline.title.fontSize` | `--smz-event-timeline-title-font-size` | dimension | `{text.xl}` | Tamanho de fonte do título da linha do tempo de eventos. |
| `eventTimeline.title.lineHeight` | `--smz-event-timeline-title-line-height` | dimension | `1.75rem` | Altura de linha do título da linha do tempo de eventos. |

<a id="c-export-dialog"></a>

### Componente `exportDialog`

Galeria: `smz-export-dialog`. Tokens: 4.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `exportDialog.title.background` | `--smz-export-dialog-title-background` | color | `#f8fafc` | Fundo da faixa de título do documento de exportação. |
| `exportDialog.title.color` | `--smz-export-dialog-title-color` | color | `#000` | Texto do título do documento de exportação. |
| `exportDialog.title.fontWeight` | `--smz-export-dialog-title-font-weight` | fontWeight | `700` | Peso da fonte do título do documento de exportação. |
| `exportDialog.title.fontSize` | `--smz-export-dialog-title-font-size` | dimension | `1.25rem` | Tamanho de fonte do título do documento de exportação. |

<a id="c-faqs"></a>

### Componente `faqs`

Galeria: `smz-faqs`. Tokens: 19.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `faqs.fontSize` | `--smz-faqs-font-size` | dimension | `{text.md}` | Tamanho de fonte do painel de perguntas frequentes. |
| `faqs.dimmer.background` | `--smz-faqs-dimmer-background` | color | `rgba(0, 0, 0, 0.35)` | Fundo escurecido atrás do painel de perguntas frequentes. |
| `faqs.panel.width` | `--smz-faqs-panel-width` | dimension | `550px` | Largura do painel de perguntas frequentes. |
| `faqs.panel.background` | `--smz-faqs-panel-background` | color | `{color.surface.1}` | Fundo do painel de perguntas frequentes. |
| `faqs.panel.color` | `--smz-faqs-panel-color` | color | `{color.fg.default}` | Texto do painel de perguntas frequentes. |
| `faqs.panel.shadow` | `--smz-faqs-panel-shadow` | shadow | `0 2px 10px 0 rgba(0, 0, 0, 0.24)` | Sombra do painel de perguntas frequentes. |
| `faqs.panel.duration` | `--smz-faqs-panel-duration` | duration | `0.4s` | Duração do deslize de abrir e fechar o painel de perguntas frequentes. |
| `faqs.panel.padding` | `--smz-faqs-panel-padding` | dimension | `2rem` | Padding lateral e inferior do conteúdo do painel de perguntas frequentes. |
| `faqs.button.size` | `--smz-faqs-button-size` | dimension | `52px` | Largura e altura do botão flutuante de ajuda. |
| `faqs.button.background` | `--smz-faqs-button-background` | color | `{color.primary.default}` | Fundo do botão flutuante de ajuda. |
| `faqs.button.color` | `--smz-faqs-button-color` | color | `{color.primary.contrast}` | Ícone do botão flutuante de ajuda. |
| `faqs.button.radius` | `--smz-faqs-button-radius` | dimension | `3px` | Raio do botão flutuante de ajuda. |
| `faqs.button.shadow` | `--smz-faqs-button-shadow` | shadow | `0 5px 5px -3px rgba(0, 0, 0, 0.2), 0 8px 10px 1px rgba(0, 0, 0, 0.14), 0 3px 14px 2px rgba(0, 0, 0, 0.12)` | Sombra do botão flutuante de ajuda. |
| `faqs.button.icon.fontSize` | `--smz-faqs-button-icon-font-size` | dimension | `26px` | Tamanho do ícone do botão flutuante de ajuda. |
| `faqs.close.size` | `--smz-faqs-close-size` | dimension | `25px` | Largura e altura do botão de fechar do painel de perguntas frequentes. |
| `faqs.close.background` | `--smz-faqs-close-background` | color | `{color.primary.default}` | Fundo do botão de fechar do painel de perguntas frequentes. |
| `faqs.close.color` | `--smz-faqs-close-color` | color | `{color.primary.contrast}` | Ícone do botão de fechar do painel de perguntas frequentes. |
| `faqs.close.radius` | `--smz-faqs-close-radius` | dimension | `50%` | Raio do botão de fechar do painel de perguntas frequentes. |
| `faqs.close.icon.fontSize` | `--smz-faqs-close-icon-font-size` | dimension | `14px` | Tamanho do ícone do botão de fechar do painel de perguntas frequentes. |

<a id="c-file-upload"></a>

### Componente `fileUpload`

Galeria: `file-upload`. Tokens: 32.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `fileUpload.color` | `--smz-file-upload-color` | color | `{color.fg.default}` | Texto da seleção de arquivos: botão de escolher e nome dos arquivos. |
| `fileUpload.fontSize` | `--smz-file-upload-font-size` | dimension | `{text.md}` | Tamanho de fonte da seleção de arquivos. |
| `fileUpload.duration` | `--smz-file-upload-duration` | duration | `{duration.default}` | Duração da transição de cor da área de soltar e do botão de escolher. |
| `fileUpload.disabled.opacity` | `--smz-file-upload-disabled-opacity` | number | `{opacity.disabled}` | Opacidade da área de soltar quando a seleção de arquivos está desabilitada. |
| `fileUpload.dropzone.background` | `--smz-file-upload-dropzone-background` | color | `{color.surface.1}` | Fundo da área de soltar arquivos. |
| `fileUpload.dropzone.borderColor` | `--smz-file-upload-dropzone-border-color` | color | `{color.line.strong}` | Borda tracejada da área de soltar arquivos. |
| `fileUpload.dropzone.radius` | `--smz-file-upload-dropzone-radius` | dimension | `{radius.card}` | Raio da área de soltar arquivos. |
| `fileUpload.dropzone.padding` | `--smz-file-upload-dropzone-padding` | dimension | `1.5rem` | Padding da área de soltar arquivos. |
| `fileUpload.dropzone.gap` | `--smz-file-upload-dropzone-gap` | dimension | `0.5rem` | Espaço entre o botão de escolher e o texto de apoio da área de soltar. |
| `fileUpload.dropzone.dragging.background` | `--smz-file-upload-dropzone-dragging-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo da área de soltar enquanto um arquivo é arrastado sobre ela. |
| `fileUpload.dropzone.dragging.borderColor` | `--smz-file-upload-dropzone-dragging-border-color` | color | `{color.primary.default}` | Borda da área de soltar enquanto um arquivo é arrastado sobre ela. |
| `fileUpload.button.borderColor` | `--smz-file-upload-button-border-color` | color | `{color.line.strong}` | Borda do botão de escolher arquivo. |
| `fileUpload.button.radius` | `--smz-file-upload-button-radius` | dimension | `{radius.control}` | Raio do botão de escolher arquivo. |
| `fileUpload.button.paddingX` | `--smz-file-upload-button-padding-x` | dimension | `{control.paddingX.md}` | Padding horizontal do botão de escolher arquivo. |
| `fileUpload.button.paddingY` | `--smz-file-upload-button-padding-y` | dimension | `0.5rem` | Padding vertical do botão de escolher arquivo. |
| `fileUpload.button.fontWeight` | `--smz-file-upload-button-font-weight` | fontWeight | `500` | Peso da fonte do botão de escolher arquivo. |
| `fileUpload.button.hover.background` | `--smz-file-upload-button-hover-background` | color | `{color.surface.3}` | Fundo do botão de escolher arquivo sob o ponteiro. |
| `fileUpload.button.focus.ringColor` | `--smz-file-upload-button-focus-ring-color` | color | `{color.focus}` | Cor do anel de foco do botão de escolher arquivo. |
| `fileUpload.hint.color` | `--smz-file-upload-hint-color` | color | `{color.fg.muted}` | Texto de apoio da área de soltar ("ou arraste aqui"). |
| `fileUpload.hint.fontSize` | `--smz-file-upload-hint-font-size` | dimension | `{text.sm}` | Tamanho de fonte do texto de apoio da área de soltar. |
| `fileUpload.list.gap` | `--smz-file-upload-list-gap` | dimension | `0.5rem` | Espaço entre os arquivos escolhidos. |
| `fileUpload.item.borderColor` | `--smz-file-upload-item-border-color` | color | `{color.line.default}` | Borda do arquivo escolhido. |
| `fileUpload.item.radius` | `--smz-file-upload-item-radius` | dimension | `{radius.control}` | Raio do arquivo escolhido. |
| `fileUpload.item.paddingX` | `--smz-file-upload-item-padding-x` | dimension | `0.75rem` | Padding horizontal do arquivo escolhido. |
| `fileUpload.item.paddingY` | `--smz-file-upload-item-padding-y` | dimension | `0.5rem` | Padding vertical do arquivo escolhido. |
| `fileUpload.item.gap` | `--smz-file-upload-item-gap` | dimension | `0.5rem` | Espaço entre o nome do arquivo escolhido e o botão de remover. |
| `fileUpload.item.meta.color` | `--smz-file-upload-item-meta-color` | color | `{color.fg.muted}` | Texto do tamanho do arquivo escolhido. |
| `fileUpload.item.meta.fontSize` | `--smz-file-upload-item-meta-font-size` | dimension | `{text.sm}` | Tamanho de fonte do tamanho do arquivo escolhido. |
| `fileUpload.remove.size` | `--smz-file-upload-remove-size` | dimension | `1.5rem` | Largura e altura do botão de remover arquivo. |
| `fileUpload.remove.radius` | `--smz-file-upload-remove-radius` | dimension | `{radius.pill}` | Raio do botão de remover arquivo. |
| `fileUpload.remove.color` | `--smz-file-upload-remove-color` | color | `{color.fg.muted}` | Ícone do botão de remover arquivo. |
| `fileUpload.remove.hover.background` | `--smz-file-upload-remove-hover-background` | color | `{color.surface.3}` | Fundo do botão de remover arquivo sob o ponteiro. |

<a id="c-float-label"></a>

### Componente `floatLabel`

Galeria: `float-label`. Tokens: 6.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `floatLabel.label.color` | `--smz-float-label-label-color` | color | `{color.fg.subtle}` | Cor do rótulo flutuante. |
| `floatLabel.label.fontSize` | `--smz-float-label-label-font-size` | dimension | `{text.md}` | Tamanho de fonte do rótulo flutuante em repouso, sobre o campo vazio. |
| `floatLabel.label.duration` | `--smz-float-label-label-duration` | duration | `{duration.default}` | Duração da transição do rótulo flutuante entre o repouso e a posição flutuada. |
| `floatLabel.label.floated.fontSize` | `--smz-float-label-label-floated-font-size` | dimension | `{text.xs}` | Tamanho de fonte do rótulo flutuante quando flutua (campo em foco ou preenchido). |
| `floatLabel.on.label.background` | `--smz-float-label-on-label-background` | color | `{color.surface.1}` | Fundo do rótulo que flutua sobre a borda do campo (variante `on`). |
| `floatLabel.on.label.paddingX` | `--smz-float-label-on-label-padding-x` | dimension | `0.25rem` | Padding horizontal do rótulo que flutua sobre a borda do campo (variante `on`). |

<a id="c-form"></a>

### Componente `form`

Galeria: `smz-forms`. Tokens: 28.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `form.field.margin` | `--smz-form-field-margin` | dimension | `0.5em` | Margem acima e abaixo de cada campo do formulário (espaço entre campos). |
| `form.field.fontSize` | `--smz-form-field-font-size` | dimension | `1em` | Tamanho de fonte do valor dos campos dentro do formulário, relativo à escala do formulário. |
| `form.groupTitle.fontSize` | `--smz-form-group-title-font-size` | dimension | `1.3em` | Tamanho de fonte do título de grupo do formulário. |
| `form.groupTitle.fontWeight` | `--smz-form-group-title-font-weight` | fontWeight | `600` | Peso da fonte do título de grupo do formulário. |
| `form.groupTitle.margin` | `--smz-form-group-title-margin` | dimension | `0.6em` | Margem acima do título de grupo do formulário. |
| `form.groupTitle.gap` | `--smz-form-group-title-gap` | dimension | `0.2em` | Espaço entre o título de grupo e os campos do grupo. |
| `form.label.fontSize` | `--smz-form-label-font-size` | dimension | `1em` | Tamanho de fonte do rótulo de campo, relativo à escala do formulário. |
| `form.label.gap` | `--smz-form-label-gap` | dimension | `0.25em` | Espaço entre o rótulo e o campo. |
| `form.label.help.color` | `--smz-form-label-help-color` | color | `#3b82f6` | Cor padrão do ícone de ajuda ao lado do rótulo (`withHelp`). |
| `form.label.warning.color` | `--smz-form-label-warning-color` | color | `#ef4444` | Cor padrão do ícone de aviso ao lado do rótulo (`withConditionalTooltip`). |
| `form.error.fontSize` | `--smz-form-error-font-size` | dimension | `0.8em` | Tamanho de fonte da mensagem de validação do campo. |
| `form.error.color` | `--smz-form-error-color` | color | `red` | Cor da mensagem de validação do campo e da tabela obrigatória em diálogo. |
| `form.upload.radius` | `--smz-form-upload-radius` | dimension | `5px` | Raio da caixa do campo de arquivo. |
| `form.upload.background` | `--smz-form-upload-background` | color | `{input.background}` | Fundo da caixa do campo de arquivo. |
| `form.upload.borderColor` | `--smz-form-upload-border-color` | color | `{input.borderColor}` | Borda da caixa do campo de arquivo. |
| `form.upload.icon.color` | `--smz-form-upload-icon-color` | color | `{color.primary.default}` | Cor padrão do ícone de envio do campo de arquivo. |
| `form.upload.link.color` | `--smz-form-upload-link-color` | color | `{color.primary.default}` | Cor do texto clicável "escolha o arquivo" do campo de arquivo. |
| `form.upload.link.disabled.color` | `--smz-form-upload-link-disabled-color` | color | `#6b7280` | Cor do texto "escolha o arquivo" com o campo de arquivo desabilitado. |
| `form.checkbox.label.fontSize` | `--smz-form-checkbox-label-font-size` | dimension | `0.875rem` | Tamanho de fonte do rótulo ao lado de um checkbox do formulário (avulso ou de grupo). |
| `form.checkbox.label.lineHeight` | `--smz-form-checkbox-label-line-height` | dimension | `1.25rem` | Altura de linha do rótulo ao lado de um checkbox do formulário. |
| `form.contentMask.color` | `--smz-form-content-mask-color` | color | `{input.color}` | Texto do campo de conteúdo com variáveis (content mask). |
| `form.contentMask.background` | `--smz-form-content-mask-background` | color | `{input.background}` | Fundo do campo de conteúdo com variáveis. |
| `form.contentMask.borderColor` | `--smz-form-content-mask-border-color` | color | `{color.line.default}` | Borda do campo de conteúdo com variáveis. |
| `form.contentMask.radius` | `--smz-form-content-mask-radius` | dimension | `2px` | Raio do campo de conteúdo com variáveis. |
| `form.contentMask.padding` | `--smz-form-content-mask-padding` | dimension | `0.5em` | Padding do campo de conteúdo com variáveis. |
| `form.contentMask.disabled.color` | `--smz-form-content-mask-disabled-color` | color | `{color.surface.3}` | Texto do campo de conteúdo com variáveis desabilitado. |
| `form.contentMask.variable.color` | `--smz-form-content-mask-variable-color` | color | `#22c55e` | Cor padrão das variáveis dentro do campo de conteúdo com variáveis. |
| `form.contentMask.variable.fontWeight` | `--smz-form-content-mask-variable-font-weight` | fontWeight | `700` | Peso da fonte das variáveis dentro do campo de conteúdo com variáveis. |

<a id="c-gauge"></a>

### Componente `gauge`

Galeria: `smz-gauge`. Tokens: 7.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `gauge.title.fontSize` | `--smz-gauge-title-font-size` | dimension | `1.5rem` | Tamanho de fonte do título do medidor (estilo padrão do `SmzGaugeBuilder`). |
| `gauge.title.lineHeight` | `--smz-gauge-title-line-height` | dimension | `2rem` | Altura de linha do título do medidor. |
| `gauge.title.fontWeight` | `--smz-gauge-title-font-weight` | fontWeight | `700` | Peso de fonte do título do medidor. |
| `gauge.track.stroke` | `--smz-gauge-track-stroke` | color | `#e6e6e6` | Cor do trilho do medidor (o arco de fundo), quando o app não define a cor de fundo. |
| `gauge.arc.stroke` | `--smz-gauge-arc-stroke` | color | `#000000` | Cor do arco de valor do medidor quando o app não define limites (`thresholds`). |
| `gauge.value.fill` | `--smz-gauge-value-fill` | color | `#333` | Cor do valor no centro do medidor. |
| `gauge.minMax.fill` | `--smz-gauge-min-max-fill` | color | `#333` | Cor dos valores mínimo e máximo nas pontas do medidor. |

<a id="c-icon-field"></a>

### Componente `iconField`

Galeria: `icon-field`. Tokens: 10.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `iconField.icon.color` | `--smz-icon-field-icon-color` | color | `{color.fg.muted}` | Cor do ícone sobreposto ao campo. |
| `iconField.icon.offset` | `--smz-icon-field-icon-offset` | dimension | `0.75rem` | Distância do ícone até a borda esquerda do campo. |
| `iconField.input.padding` | `--smz-icon-field-input-padding` | dimension | `2.25rem` | Padding esquerdo do campo que tem ícone sobreposto. |
| `iconField.group.joined.radius` | `--smz-icon-field-group-joined-radius` | dimension | `0` | Raio dos cantos em que um item do grupo de input encosta no vizinho. |
| `iconField.addon.background` | `--smz-icon-field-addon-background` | color | `{color.surface.3}` | Fundo do complemento do grupo de input. |
| `iconField.addon.color` | `--smz-icon-field-addon-color` | color | `{color.fg.muted}` | Texto e ícone do complemento do grupo de input. |
| `iconField.addon.borderColor` | `--smz-icon-field-addon-border-color` | color | `{color.line.strong}` | Borda do complemento do grupo de input. |
| `iconField.addon.radius` | `--smz-icon-field-addon-radius` | dimension | `{radius.control}` | Raio do complemento do grupo de input. |
| `iconField.addon.paddingX` | `--smz-icon-field-addon-padding-x` | dimension | `{input.paddingX.sm}` | Padding horizontal do complemento do grupo de input. |
| `iconField.addon.fontSize` | `--smz-icon-field-addon-font-size` | dimension | `{text.md}` | Tamanho de fonte do complemento do grupo de input. |

<a id="c-info-date"></a>

### Componente `infoDate`

Galeria: `smz-info-date`. Tokens: 8.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `infoDate.alert.paddingX` | `--smz-info-date-alert-padding-x` | dimension | `10px` | Padding horizontal da etiqueta ao lado da data. |
| `infoDate.alert.paddingY` | `--smz-info-date-alert-padding-y` | dimension | `2px` | Padding vertical da etiqueta ao lado da data. |
| `infoDate.alert.radius` | `--smz-info-date-alert-radius` | dimension | `2px` | Raio da etiqueta ao lado da data. |
| `infoDate.alert.fontSize` | `--smz-info-date-alert-font-size` | dimension | `11px` | Tamanho de fonte da etiqueta ao lado da data. |
| `infoDate.alert.due.background` | `--smz-info-date-alert-due-background` | color | `red` | Fundo da etiqueta "ATRASADO" ao lado da data. |
| `infoDate.alert.due.color` | `--smz-info-date-alert-due-color` | color | `#fff` | Texto da etiqueta "ATRASADO" ao lado da data. |
| `infoDate.alert.new.background` | `--smz-info-date-alert-new-background` | color | `#03a9f4` | Fundo da etiqueta "NOVO" ao lado da data. |
| `infoDate.alert.new.color` | `--smz-info-date-alert-new-color` | color | `#fff` | Texto da etiqueta "NOVO" ao lado da data. |

<a id="c-input"></a>

### Componente `input`

Galeria: `input`. Tokens: 24.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `input.background` | `--smz-input-background` | color | `{color.surface.1}` | Fundo do campo de texto. |
| `input.color` | `--smz-input-color` | color | `{color.fg.default}` | Texto digitado no campo de texto. |
| `input.borderColor` | `--smz-input-border-color` | color | `{color.line.strong}` | Borda do campo de texto. |
| `input.radius` | `--smz-input-radius` | dimension | `{radius.control}` | Raio do campo de texto. |
| `input.duration` | `--smz-input-duration` | duration | `{duration.default}` | Duração da transição de cor do campo de texto. |
| `input.placeholder.color` | `--smz-input-placeholder-color` | color | `{color.fg.subtle}` | Texto de placeholder do campo de texto. |
| `input.focus.borderColor` | `--smz-input-focus-border-color` | color | `{color.focus}` | Borda do campo de texto em foco. |
| `input.focus.ringColor` | `--smz-input-focus-ring-color` | color | `{color.focus}` | Anel de foco do campo de texto. |
| `input.invalid.borderColor` | `--smz-input-invalid-border-color` | color | `{color.danger.default}` | Borda do campo de texto inválido. |
| `input.disabled.opacity` | `--smz-input-disabled-opacity` | number | `{opacity.disabled}` | Opacidade do campo de texto desabilitado. |
| `input.disabled.background` | `--smz-input-disabled-background` | color | `{input.background}` | Fundo do campo de texto e da área de texto desabilitados. |
| `input.disabled.color` | `--smz-input-disabled-color` | color | `{input.color}` | Texto do campo de texto e da área de texto desabilitados. |
| `input.disabled.borderColor` | `--smz-input-disabled-border-color` | color | `{input.borderColor}` | Borda do campo de texto e da área de texto desabilitados. |
| `input.sm.height` | `--smz-input-sm-height` | dimension | `{control.height.sm}` | Altura do campo de texto pequeno. |
| `input.sm.paddingX` | `--smz-input-sm-padding-x` | dimension | `{input.paddingX.sm}` | Padding horizontal do campo de texto pequeno. |
| `input.sm.fontSize` | `--smz-input-sm-font-size` | dimension | `{text.sm}` | Tamanho de fonte do campo de texto pequeno. |
| `input.md.height` | `--smz-input-md-height` | dimension | `{control.height.md}` | Altura do campo de texto padrão. |
| `input.md.paddingX` | `--smz-input-md-padding-x` | dimension | `{input.paddingX.md}` | Padding horizontal do campo de texto padrão e da área de texto. |
| `input.md.fontSize` | `--smz-input-md-font-size` | dimension | `{text.md}` | Tamanho de fonte do campo de texto padrão e da área de texto. |
| `input.lg.height` | `--smz-input-lg-height` | dimension | `{control.height.lg}` | Altura do campo de texto grande. |
| `input.lg.paddingX` | `--smz-input-lg-padding-x` | dimension | `{control.paddingX.lg}` | Padding horizontal do campo de texto grande. |
| `input.lg.fontSize` | `--smz-input-lg-font-size` | dimension | `{text.lg}` | Tamanho de fonte do campo de texto grande. |
| `input.textarea.height` | `--smz-input-textarea-height` | dimension | `{control.height.md}` | Altura mínima da área de texto. |
| `input.textarea.paddingY` | `--smz-input-textarea-padding-y` | dimension | `0.5rem` | Padding vertical da área de texto. |

<a id="c-input-mask"></a>

### Componente `inputMask`

Galeria: `input-mask`. Tokens: 16.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `inputMask.background` | `--smz-input-mask-background` | color | `{input.background}` | Fundo do campo com máscara. |
| `inputMask.color` | `--smz-input-mask-color` | color | `{input.color}` | Texto digitado no campo com máscara. |
| `inputMask.borderColor` | `--smz-input-mask-border-color` | color | `{input.borderColor}` | Borda do campo com máscara. |
| `inputMask.radius` | `--smz-input-mask-radius` | dimension | `{input.radius}` | Raio do campo com máscara. |
| `inputMask.height` | `--smz-input-mask-height` | dimension | `{input.md.height}` | Altura do campo com máscara. |
| `inputMask.paddingX` | `--smz-input-mask-padding-x` | dimension | `{input.md.paddingX}` | Padding horizontal do campo com máscara. |
| `inputMask.fontSize` | `--smz-input-mask-font-size` | dimension | `{input.md.fontSize}` | Tamanho de fonte do campo com máscara. |
| `inputMask.duration` | `--smz-input-mask-duration` | duration | `{input.duration}` | Duração da transição de cor do campo com máscara. |
| `inputMask.placeholder.color` | `--smz-input-mask-placeholder-color` | color | `{input.placeholder.color}` | Texto de placeholder do campo com máscara. |
| `inputMask.focus.borderColor` | `--smz-input-mask-focus-border-color` | color | `{input.focus.borderColor}` | Borda do campo com máscara em foco. |
| `inputMask.focus.ringColor` | `--smz-input-mask-focus-ring-color` | color | `{input.focus.ringColor}` | Anel de foco do campo com máscara. |
| `inputMask.invalid.borderColor` | `--smz-input-mask-invalid-border-color` | color | `{input.invalid.borderColor}` | Borda do campo com máscara quando o controle está inválido e sujo. |
| `inputMask.disabled.opacity` | `--smz-input-mask-disabled-opacity` | number | `{input.disabled.opacity}` | Opacidade do campo com máscara desabilitado. |
| `inputMask.disabled.background` | `--smz-input-mask-disabled-background` | color | `{inputMask.background}` | Fundo do campo com máscara desabilitado. |
| `inputMask.disabled.color` | `--smz-input-mask-disabled-color` | color | `{inputMask.color}` | Texto do campo com máscara desabilitado. |
| `inputMask.disabled.borderColor` | `--smz-input-mask-disabled-border-color` | color | `{inputMask.borderColor}` | Borda do campo com máscara desabilitado. |

<a id="c-input-number"></a>

### Componente `inputNumber`

Galeria: `input-number`. Tokens: 25.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `inputNumber.background` | `--smz-input-number-background` | color | `{input.background}` | Fundo do campo numérico. |
| `inputNumber.color` | `--smz-input-number-color` | color | `{input.color}` | Texto digitado no campo numérico. |
| `inputNumber.borderColor` | `--smz-input-number-border-color` | color | `{input.borderColor}` | Borda do campo numérico. |
| `inputNumber.radius` | `--smz-input-number-radius` | dimension | `{input.radius}` | Raio do campo numérico. |
| `inputNumber.height` | `--smz-input-number-height` | dimension | `{input.md.height}` | Altura do campo numérico. |
| `inputNumber.paddingX` | `--smz-input-number-padding-x` | dimension | `{input.md.paddingX}` | Padding horizontal do campo numérico. |
| `inputNumber.fontSize` | `--smz-input-number-font-size` | dimension | `{input.md.fontSize}` | Tamanho de fonte do campo numérico. |
| `inputNumber.duration` | `--smz-input-number-duration` | duration | `{input.duration}` | Duração da transição de cor do campo numérico. |
| `inputNumber.placeholder.color` | `--smz-input-number-placeholder-color` | color | `{input.placeholder.color}` | Texto de placeholder do campo numérico. |
| `inputNumber.focus.borderColor` | `--smz-input-number-focus-border-color` | color | `{input.focus.borderColor}` | Borda do campo numérico em foco. |
| `inputNumber.focus.ringColor` | `--smz-input-number-focus-ring-color` | color | `{input.focus.ringColor}` | Anel de foco do campo numérico. |
| `inputNumber.disabled.opacity` | `--smz-input-number-disabled-opacity` | number | `{input.disabled.opacity}` | Opacidade do campo numérico desabilitado. |
| `inputNumber.disabled.background` | `--smz-input-number-disabled-background` | color | `{inputNumber.background}` | Fundo do campo numérico desabilitado. |
| `inputNumber.disabled.color` | `--smz-input-number-disabled-color` | color | `{inputNumber.color}` | Texto do campo numérico desabilitado. |
| `inputNumber.disabled.borderColor` | `--smz-input-number-disabled-border-color` | color | `{inputNumber.borderColor}` | Borda do campo numérico desabilitado. |
| `inputNumber.clear.size` | `--smz-input-number-clear-size` | dimension | `1.5rem` | Largura e altura do botão de limpar do campo numérico. |
| `inputNumber.clear.radius` | `--smz-input-number-clear-radius` | dimension | `{radius.pill}` | Raio do botão de limpar do campo numérico. |
| `inputNumber.clear.color` | `--smz-input-number-clear-color` | color | `{color.fg.muted}` | Ícone do botão de limpar do campo numérico. |
| `inputNumber.clear.hover.background` | `--smz-input-number-clear-hover-background` | color | `{color.surface.3}` | Fundo do botão de limpar do campo numérico sob o ponteiro. |
| `inputNumber.stepper.radius` | `--smz-input-number-stepper-radius` | dimension | `{radius.control}` | Raio do lado direito do grupo de botões de incremento do campo numérico. |
| `inputNumber.stepper.borderColor` | `--smz-input-number-stepper-border-color` | color | `{color.line.strong}` | Divisores do grupo de botões de incremento do campo numérico. |
| `inputNumber.stepper.button.background` | `--smz-input-number-stepper-button-background` | color | `{color.surface.1}` | Fundo dos botões de aumentar e diminuir do campo numérico. |
| `inputNumber.stepper.button.color` | `--smz-input-number-stepper-button-color` | color | `{color.fg.muted}` | Ícone dos botões de aumentar e diminuir do campo numérico. |
| `inputNumber.stepper.button.hover.background` | `--smz-input-number-stepper-button-hover-background` | color | `{color.surface.3}` | Fundo dos botões de aumentar e diminuir do campo numérico sob o ponteiro. |
| `inputNumber.stepper.button.disabled.opacity` | `--smz-input-number-stepper-button-disabled-opacity` | number | `{opacity.disabled}` | Opacidade dos botões de aumentar e diminuir do campo numérico desabilitado. |

<a id="c-layout"></a>

### Componente `layout`

Galeria: `layout-shell`, `layout-topbar`, `layout-menu`, `layout-footer`. Tokens: 107.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `layout.root.fontSize` | `--smz-layout-root-font-size` | dimension | `{text.md}` | Tamanho de fonte da raiz do documento (`html`), a base de todo `rem` do app. Segue `text.md` por padrão; um app com raiz própria (por exemplo `14px`) a fixa aqui sem mexer em `text.md`. O valor do tema não passa pela conversão de `base.rootFontSize` e `base.scale` (sai como está); o padrão acompanha `text.md`, que passa. |
| `layout.fontFamily` | `--smz-layout-font-family` | fontFamily | `'Lato', sans-serif` | Família de fonte da casca, aplicada em `body`. |
| `layout.lineHeight` | `--smz-layout-line-height` | number | `1.2` | Altura de linha base da casca, aplicada em `body`; as peças com altura de linha própria não a herdam. |
| `layout.duration` | `--smz-layout-duration` | duration | `0.2s` | Duração do deslize da sidebar, da área principal e da topbar ao abrir e fechar o menu. |
| `layout.focus.outlineColor` | `--smz-layout-focus-outline-color` | color | `{color.focus}` | Cor do contorno de foco do logotipo e das ações da topbar. |
| `layout.focus.ringWidth` | `--smz-layout-focus-ring-width` | dimension | `2px` | Espessura do contorno de foco do logotipo e das ações da topbar. |
| `layout.focus.shadow` | `--smz-layout-focus-shadow` | shadow | `none` | Sombra de foco do logotipo e das ações da topbar e, por dentro, dos itens do menu lateral. |
| `layout.floating.shadow` | `--smz-layout-floating-shadow` | shadow | `0px 3px 5px rgba(0, 0, 0, 0.02), 0px 0px 2px rgba(0, 0, 0, 0.05), 0px 1px 4px rgba(0, 0, 0, 0.08)` | Sombra das partes flutuantes da casca: sidebar em modo overlay e menu móvel da topbar. |
| `layout.mask.background` | `--smz-layout-mask-background` | color | `rgb(0 0 0 / 0.4)` | Fundo da máscara que cobre o conteúdo com o menu móvel aberto. |
| `layout.topbar.height` | `--smz-layout-topbar-height` | dimension | `4rem` | Altura da topbar; a área principal e a sidebar começam abaixo dela. |
| `layout.topbar.background` | `--smz-layout-topbar-background` | color | `{color.surface.1}` | Fundo da topbar. |
| `layout.topbar.brand.fontSize` | `--smz-layout-topbar-brand-font-size` | dimension | `1.5rem` | Tamanho de fonte do logotipo e do nome do app na topbar. |
| `layout.topbar.brand.fontWeight` | `--smz-layout-topbar-brand-font-weight` | fontWeight | `500` | Peso de fonte do logotipo e do nome do app na topbar. |
| `layout.topbar.brand.color` | `--smz-layout-topbar-brand-color` | color | `{color.fg.default}` | Texto do logotipo e do nome do app na topbar. |
| `layout.topbar.brand.radius` | `--smz-layout-topbar-brand-radius` | dimension | `{radius.card}` | Raio do link do logotipo na topbar (aparece no contorno de foco). |
| `layout.topbar.brand.logo.maxHeight` | `--smz-layout-topbar-brand-logo-max-height` | dimension | `2.25rem` | Altura máxima da imagem do logotipo (`logoPath`) na topbar. |
| `layout.topbar.brand.logo.minHeight` | `--smz-layout-topbar-brand-logo-min-height` | dimension | `2rem` | Altura mínima da imagem do logotipo (`logoPath`) na topbar. |
| `layout.topbar.title.fontSize` | `--smz-layout-topbar-title-font-size` | dimension | `1.25rem` | Tamanho de fonte do título da página na topbar. |
| `layout.topbar.title.fontWeight` | `--smz-layout-topbar-title-font-weight` | fontWeight | `500` | Peso de fonte do título da página na topbar. |
| `layout.topbar.title.color` | `--smz-layout-topbar-title-color` | color | `{color.fg.default}` | Texto do título da página na topbar. |
| `layout.topbar.separator.borderColor` | `--smz-layout-topbar-separator-border-color` | color | `{color.line.default}` | Cor do separador vertical entre a marca e a navegação da topbar. |
| `layout.topbar.action.size` | `--smz-layout-topbar-action-size` | dimension | `2.5rem` | Largura e altura de uma ação da topbar. |
| `layout.topbar.action.radius` | `--smz-layout-topbar-action-radius` | dimension | `50%` | Raio de uma ação da topbar. |
| `layout.topbar.action.color` | `--smz-layout-topbar-action-color` | color | `{color.fg.default}` | Ícone de uma ação da topbar. |
| `layout.topbar.action.duration` | `--smz-layout-topbar-action-duration` | duration | `{duration.default}` | Duração da transição de fundo de uma ação da topbar. |
| `layout.topbar.action.hover.background` | `--smz-layout-topbar-action-hover-background` | color | `{color.surface.3}` | Fundo de uma ação da topbar sob o ponteiro. |
| `layout.topbar.action.icon.fontSize` | `--smz-layout-topbar-action-icon-font-size` | dimension | `1.25rem` | Tamanho do ícone de uma ação da topbar. |
| `layout.topbar.action.label.fontSize` | `--smz-layout-topbar-action-label-font-size` | dimension | `1rem` | Tamanho de fonte do rótulo de uma ação da topbar (visível só no menu móvel, onde o ícone usa o mesmo tamanho). |
| `layout.topbar.avatar.radius` | `--smz-layout-topbar-avatar-radius` | dimension | `{radius.pill}` | Raio do avatar de perfil na topbar. |
| `layout.topbar.avatar.size` | `--smz-layout-topbar-avatar-size` | dimension | `2rem` | Largura e altura do avatar de perfil na topbar. |
| `layout.topbar.profile.fontSize` | `--smz-layout-topbar-profile-font-size` | dimension | `{text.md}` | Tamanho de fonte da mensagem e do nome do usuário ao lado do perfil na topbar. |
| `layout.topbar.profile.fontWeight` | `--smz-layout-topbar-profile-font-weight` | fontWeight | `500` | Peso de fonte da mensagem e do nome do usuário ao lado do perfil na topbar. |
| `layout.topbar.profile.color` | `--smz-layout-topbar-profile-color` | color | `{color.fg.default}` | Texto da mensagem e do nome do usuário ao lado do perfil na topbar, e a seta do perfil (`showCaret`). |
| `layout.topbar.profile.icon.fontSize` | `--smz-layout-topbar-profile-icon-font-size` | dimension | `{layout.topbar.action.icon.fontSize}` | Tamanho do ícone de perfil na topbar. Segue o ícone das ações por padrão (o alternador de menu e as outras ações não mudam com ele). |
| `layout.sidebar.width` | `--smz-layout-sidebar-width` | dimension | `20rem` | Largura da sidebar; no menu estático, a área principal recua essa largura mais a margem. |
| `layout.sidebar.background` | `--smz-layout-sidebar-background` | color | `{color.surface.2}` | Fundo da sidebar. |
| `layout.sidebar.radius` | `--smz-layout-sidebar-radius` | dimension | `{radius.card}` | Raio da sidebar. |
| `layout.sidebar.overlay.borderColor` | `--smz-layout-sidebar-overlay-border-color` | color | `{color.line.default}` | Cor da borda direita da sidebar em modo overlay. |
| `layout.sidebar.overlay.duration` | `--smz-layout-sidebar-overlay-duration` | duration | `0.4s` | Duração do deslize da sidebar em modo overlay e no menu móvel. |
| `layout.sidebar.slim.width` | `--smz-layout-sidebar-slim-width` | dimension | `6rem` | Largura da sidebar no menu slim (só ícones); a área principal recua essa largura mais a margem. |
| `layout.sidebar.horizontal.height` | `--smz-layout-sidebar-horizontal-height` | dimension | `4rem` | Altura da barra do menu horizontal, abaixo da topbar; a área principal começa abaixo dela. |
| `layout.sidebar.horizontal.paddingX` | `--smz-layout-sidebar-horizontal-padding-x` | dimension | `2rem` | Espaçamento horizontal interno da barra do menu horizontal, antes do primeiro e depois do último grupo. |
| `layout.sidebar.horizontal.shadow` | `--smz-layout-sidebar-horizontal-shadow` | shadow | `none` | Sombra da barra do menu horizontal. |
| `layout.menu.group.fontSize` | `--smz-layout-menu-group-font-size` | dimension | `0.857rem` | Tamanho de fonte do título de um grupo do menu lateral. |
| `layout.menu.group.fontWeight` | `--smz-layout-menu-group-font-weight` | fontWeight | `700` | Peso de fonte do título de um grupo do menu lateral. |
| `layout.menu.group.color` | `--smz-layout-menu-group-color` | color | `{color.fg.default}` | Texto do título de um grupo do menu lateral. |
| `layout.menu.item.color` | `--smz-layout-menu-item-color` | color | `{color.fg.default}` | Texto e ícone de um item do menu lateral. |
| `layout.menu.item.radius` | `--smz-layout-menu-item-radius` | dimension | `{radius.card}` | Raio de um item do menu lateral. |
| `layout.menu.item.duration` | `--smz-layout-menu-item-duration` | duration | `{duration.default}` | Duração das transições de um item do menu lateral (fundo, sombra e giro da seta). |
| `layout.menu.item.hover.background` | `--smz-layout-menu-item-hover-background` | color | `{color.surface.3}` | Fundo de um item do menu lateral sob o ponteiro. |
| `layout.menu.item.active.color` | `--smz-layout-menu-item-active-color` | color | `{color.primary.default}` | Texto e ícone do item do menu lateral da rota ativa. |
| `layout.menu.item.active.fontWeight` | `--smz-layout-menu-item-active-font-weight` | fontWeight | `700` | Peso de fonte do item do menu lateral da rota ativa. |
| `layout.menu.item.toggler.fontSize` | `--smz-layout-menu-item-toggler-font-size` | dimension | `75%` | Tamanho da seta de um item do menu lateral com submenu. |
| `layout.menu.submenu.radius` | `--smz-layout-menu-submenu-radius` | dimension | `{radius.card}` | Raio da lista de um submenu do menu lateral. |
| `layout.menu.horizontal.gap` | `--smz-layout-menu-horizontal-gap` | dimension | `0.5rem` | Espaço entre os grupos da raiz na barra do menu horizontal. |
| `layout.menu.horizontal.item.paddingX` | `--smz-layout-menu-horizontal-item-padding-x` | dimension | `1rem` | Espaçamento horizontal interno de um grupo da raiz na barra do menu horizontal. |
| `layout.menu.horizontal.item.paddingY` | `--smz-layout-menu-horizontal-item-padding-y` | dimension | `0.75rem` | Espaçamento vertical interno de um grupo da raiz na barra do menu horizontal. |
| `layout.menu.horizontal.item.open.color` | `--smz-layout-menu-horizontal-item-open-color` | color | `{layout.menu.item.color}` | Texto e ícone de um grupo da raiz com o painel aberto no menu horizontal. Segue a cor dos itens por padrão; o `new-athena` usava a cor da rota ativa (`{layout.menu.item.active.color}`). O grupo da rota ativa mantém a cor ativa. |
| `layout.menu.horizontal.item.active.background` | `--smz-layout-menu-horizontal-item-active-background` | color | `transparent` | Fundo do item ativo da raiz (grupo da rota ativa) na barra do menu horizontal. Sob o ponteiro vale o fundo de hover. |
| `layout.menu.horizontal.item.active.indicator.borderWidth` | `--smz-layout-menu-horizontal-item-active-indicator-border-width` | dimension | `0` | Espessura do indicador do item ativo da raiz no menu horizontal: traço na largura do item, encostado na base da barra. Sem indicador por padrão; o `new-athena` usava `2px`. |
| `layout.menu.horizontal.item.active.indicator.borderColor` | `--smz-layout-menu-horizontal-item-active-indicator-border-color` | color | `{layout.menu.item.active.color}` | Cor do indicador do item ativo da raiz no menu horizontal. |
| `layout.menu.horizontal.submenu.minWidth` | `--smz-layout-menu-horizontal-submenu-min-width` | dimension | `15rem` | Largura mínima do painel de um grupo da raiz no menu horizontal. |
| `layout.content.maxWidth` | `--smz-layout-content-max-width` | dimension | `none` | Largura máxima do conteúdo das páginas (`.layout-main`), centralizado quando a área é mais larga. Padrão `none`: largura inteira em qualquer resolução. Com um valor (por exemplo `1504px`), vale em qualquer largura de tela, em todos os modos de menu e com o `contentPadding` por rota. Até a 21.11.0 o conteúdo tinha `1504px` fixos a partir de 1960px. |
| `layout.footer.background` | `--smz-layout-footer-background` | color | `transparent` | Fundo do rodapé. Transparente por padrão: o rodapé mostra o fundo da área principal. |
| `layout.footer.paddingX` | `--smz-layout-footer-padding-x` | dimension | `0` | Espaçamento horizontal interno do rodapé (entre a borda e o logotipo da esquerda e as imagens da direita). |
| `layout.footer.paddingY` | `--smz-layout-footer-padding-y` | dimension | `1rem` | Espaçamento vertical interno do rodapé. |
| `layout.footer.image.minWidth` | `--smz-layout-footer-image-min-width` | dimension | `auto` | Largura mínima de cada imagem de `rightSideImages`. Com `0`, as imagens encolhem em vez de passar da borda do rodapé quando falta espaço. |
| `layout.footer.borderColor` | `--smz-layout-footer-border-color` | color | `{color.line.default}` | Cor da linha superior do rodapé. |
| `layout.footer.fontSize` | `--smz-layout-footer-font-size` | dimension | `{text.md}` | Tamanho de fonte da versão e do copyright no rodapé. |
| `layout.footer.fontWeight` | `--smz-layout-footer-font-weight` | fontWeight | `500` | Peso de fonte da versão e do copyright no rodapé. |
| `layout.paragraph.lineHeight` | `--smz-layout-paragraph-line-height` | number | `{text.leading}` | Altura de linha dos parágrafos (`p`) no conteúdo da casca. |
| `layout.heading.fontWeight` | `--smz-layout-heading-font-weight` | fontWeight | `700` | Peso de fonte dos títulos (h1 a h6) no conteúdo da casca. |
| `layout.heading.lineHeight` | `--smz-layout-heading-line-height` | number | `{text.leading}` | Altura de linha dos títulos (h1 a h6) no conteúdo da casca. |
| `layout.heading.color` | `--smz-layout-heading-color` | color | `{color.fg.default}` | Texto dos títulos (h1 a h6) no conteúdo da casca. |
| `layout.heading.h1.fontSize` | `--smz-layout-heading-h1-font-size` | dimension | `2.5rem` | Tamanho de fonte do título de nível 1 (h1) no conteúdo da casca. |
| `layout.heading.h2.fontSize` | `--smz-layout-heading-h2-font-size` | dimension | `2rem` | Tamanho de fonte do título de nível 2 (h2) no conteúdo da casca. |
| `layout.heading.h3.fontSize` | `--smz-layout-heading-h3-font-size` | dimension | `1.75rem` | Tamanho de fonte do título de nível 3 (h3) no conteúdo da casca. |
| `layout.heading.h4.fontSize` | `--smz-layout-heading-h4-font-size` | dimension | `1.5rem` | Tamanho de fonte do título de nível 4 (h4) no conteúdo da casca. |
| `layout.heading.h5.fontSize` | `--smz-layout-heading-h5-font-size` | dimension | `1.25rem` | Tamanho de fonte do título de nível 5 (h5) no conteúdo da casca. |
| `layout.heading.h6.fontSize` | `--smz-layout-heading-h6-font-size` | dimension | `1rem` | Tamanho de fonte do título de nível 6 (h6) no conteúdo da casca. |
| `layout.mark.background` | `--smz-layout-mark-background` | color | `#fff8e1` | Fundo de texto marcado (`mark`) no conteúdo da casca. |
| `layout.blockquote.borderColor` | `--smz-layout-blockquote-border-color` | color | `#90a4ae` | Cor da barra lateral de uma citação (`blockquote`) no conteúdo da casca. |
| `layout.card.background` | `--smz-layout-card-background` | color | `{color.surface.1}` | Fundo do cartão de conteúdo (`.card`) da casca. |
| `layout.card.radius` | `--smz-layout-card-radius` | dimension | `{radius.card}` | Raio do cartão de conteúdo (`.card`) da casca. |
| `layout.preloader.background` | `--smz-layout-preloader-background` | color | `#edf1f5` | Fundo da tela de pré-carregamento do app. |
| `layout.preloader.color` | `--smz-layout-preloader-color` | color | `{color.primary.default}` | Cor dos anéis da tela de pré-carregamento. |
| `layout.preloader.radius` | `--smz-layout-preloader-radius` | dimension | `50%` | Raio dos anéis da tela de pré-carregamento. |
| `layout.preloader.borderWidth` | `--smz-layout-preloader-border-width` | dimension | `1em` | Espessura dos anéis da tela de pré-carregamento. |
| `layout.preloader.overlay.background` | `--smz-layout-preloader-overlay-background` | color | `rgb(0 0 0 / 0.5)` | Fundo do loader da casca (`app-loader`) depois da carga inicial (carregamento global do core ou `show()`): camada translúcida sobre a página, que segue bloqueando cliques. Na carga inicial vale `layout.preloader.background`. |
| `layout.preloader.box.background` | `--smz-layout-preloader-box-background` | color | `{color.surface.1}` | Fundo da caixa do loader da casca (`app-loader`). |
| `layout.preloader.box.borderColor` | `--smz-layout-preloader-box-border-color` | color | `{color.line.default}` | Cor da borda da caixa do loader da casca. |
| `layout.preloader.box.radius` | `--smz-layout-preloader-box-radius` | dimension | `{radius.pill}` | Raio da caixa do loader da casca. |
| `layout.preloader.box.shadow` | `--smz-layout-preloader-box-shadow` | shadow | `{shadow.overlay}` | Sombra da caixa do loader da casca. |
| `layout.preloader.spinner.background` | `--smz-layout-preloader-spinner-background` | color | `{color.primary.default}` | Fundo do círculo do indicador (`cube` ou `square`) do loader da casca. |
| `layout.preloader.spinner.color` | `--smz-layout-preloader-spinner-color` | color | `{color.primary.contrast}` | Cor dos cubos e do quadrado do indicador do loader da casca. |
| `layout.preloader.spinner.radius` | `--smz-layout-preloader-spinner-radius` | dimension | `{radius.pill}` | Raio do círculo do indicador do loader da casca. |
| `layout.preloader.title.fontSize` | `--smz-layout-preloader-title-font-size` | dimension | `{text.xl}` | Tamanho de fonte do título do loader da casca. |
| `layout.preloader.title.fontWeight` | `--smz-layout-preloader-title-font-weight` | fontWeight | `700` | Peso de fonte do título do loader da casca. |
| `layout.preloader.title.color` | `--smz-layout-preloader-title-color` | color | `{color.fg.default}` | Texto do título do loader da casca. |
| `layout.preloader.message.fontSize` | `--smz-layout-preloader-message-font-size` | dimension | `{text.md}` | Tamanho de fonte da mensagem do loader da casca. |
| `layout.preloader.message.color` | `--smz-layout-preloader-message-color` | color | `{color.fg.muted}` | Texto da mensagem do loader da casca. |
| `layout.assistance.button.size` | `--smz-layout-assistance-button-size` | dimension | `3.5rem` | Largura e altura do botão flutuante da assistência. |
| `layout.assistance.button.background` | `--smz-layout-assistance-button-background` | color | `{color.primary.default}` | Fundo do botão flutuante da assistência. |
| `layout.assistance.button.color` | `--smz-layout-assistance-button-color` | color | `{color.primary.contrast}` | Ícone do botão flutuante da assistência. |
| `layout.assistance.button.radius` | `--smz-layout-assistance-button-radius` | dimension | `{radius.pill}` | Raio do botão flutuante da assistência. |
| `layout.assistance.button.shadow` | `--smz-layout-assistance-button-shadow` | shadow | `{shadow.overlay}` | Sombra do botão flutuante da assistência. |
| `layout.assistance.button.icon.fontSize` | `--smz-layout-assistance-button-icon-font-size` | dimension | `1.5rem` | Tamanho do ícone do botão flutuante da assistência. |

<a id="c-layout-errors"></a>

### Componente `layoutErrors`

Galeria: `layout-errors`. Tokens: 22.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `layoutErrors.background` | `--smz-layout-errors-background` | color | `{color.surface.0}` | Fundo do painel de texto das páginas de erro. |
| `layoutErrors.color` | `--smz-layout-errors-color` | color | `{color.fg.default}` | Texto das páginas de erro. |
| `layoutErrors.title.fontSize` | `--smz-layout-errors-title-font-size` | dimension | `5em` | Tamanho de fonte do destaque das páginas de erro: o título, ou o código na página não encontrada. |
| `layoutErrors.title.fontWeight` | `--smz-layout-errors-title-font-weight` | fontWeight | `700` | Peso de fonte do destaque das páginas de erro. |
| `layoutErrors.accent.width` | `--smz-layout-errors-accent-width` | dimension | `30%` | Largura da barra de destaque abaixo do título das páginas de erro. |
| `layoutErrors.accent.borderWidth` | `--smz-layout-errors-accent-border-width` | dimension | `4px` | Espessura da barra de destaque das páginas de erro. |
| `layoutErrors.accent.borderColor` | `--smz-layout-errors-accent-border-color` | color | `#f44336` | Cor da barra de destaque das páginas de erro. |
| `layoutErrors.accent.radius` | `--smz-layout-errors-accent-radius` | dimension | `0.25rem` | Raio da barra de destaque das páginas de erro. |
| `layoutErrors.accent.margin` | `--smz-layout-errors-accent-margin` | dimension | `2em` | Espaço abaixo da barra de destaque das páginas de erro. |
| `layoutErrors.subtitle.fontSize` | `--smz-layout-errors-subtitle-font-size` | dimension | `1.4em` | Tamanho de fonte da mensagem das páginas de erro e de acesso, e do título da página não encontrada. |
| `layoutErrors.subtitle.fontWeight` | `--smz-layout-errors-subtitle-font-weight` | fontWeight | `500` | Peso de fonte da mensagem das páginas de erro e de acesso, e do título da página não encontrada. |
| `layoutErrors.subtitle.margin` | `--smz-layout-errors-subtitle-margin` | dimension | `2em` | Espaço abaixo da mensagem das páginas de erro e de acesso. |
| `layoutErrors.text.fontSize` | `--smz-layout-errors-text-font-size` | dimension | `1rem` | Tamanho de fonte da mensagem da página não encontrada. |
| `layoutErrors.text.fontWeight` | `--smz-layout-errors-text-font-weight` | fontWeight | `500` | Peso de fonte da mensagem da página não encontrada. |
| `layoutErrors.link.borderColor` | `--smz-layout-errors-link-border-color` | color | `{color.line.default}` | Cor da linha entre os atalhos da página não encontrada. |
| `layoutErrors.link.fontSize` | `--smz-layout-errors-link-font-size` | dimension | `1.25rem` | Tamanho de fonte do título e da descrição de um atalho da página não encontrada, em telas largas. |
| `layoutErrors.link.fontWeight` | `--smz-layout-errors-link-font-weight` | fontWeight | `500` | Peso de fonte do título de um atalho da página não encontrada. |
| `layoutErrors.link.description.color` | `--smz-layout-errors-link-description-color` | color | `{color.fg.muted}` | Texto da descrição de um atalho da página não encontrada. |
| `layoutErrors.link.icon.borderColor` | `--smz-layout-errors-link-icon-border-color` | color | `{color.primary.default}` | Cor da borda da caixa do ícone de um atalho da página não encontrada. |
| `layoutErrors.link.icon.color` | `--smz-layout-errors-link-icon-color` | color | `{color.primary.default}` | Ícone de um atalho da página não encontrada. |
| `layoutErrors.link.icon.radius` | `--smz-layout-errors-link-icon-radius` | dimension | `0.5rem` | Raio da caixa do ícone de um atalho da página não encontrada. |
| `layoutErrors.link.icon.fontSize` | `--smz-layout-errors-link-icon-font-size` | dimension | `1.5rem` | Tamanho do ícone de um atalho da página não encontrada. |

<a id="c-listbox"></a>

### Componente `listbox`

Galeria: `listbox`. Tokens: 28.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `listbox.radius` | `--smz-listbox-radius` | dimension | `{radius.control}` | Raio da listbox. |
| `listbox.fontSize` | `--smz-listbox-font-size` | dimension | `{text.md}` | Tamanho de fonte da listbox. |
| `listbox.background` | `--smz-listbox-background` | color | `{color.surface.1}` | Fundo da listbox. |
| `listbox.color` | `--smz-listbox-color` | color | `{color.fg.default}` | Texto da listbox. |
| `listbox.borderColor` | `--smz-listbox-border-color` | color | `{color.line.default}` | Borda da listbox. |
| `listbox.header.padding` | `--smz-listbox-header-padding` | dimension | `0.5rem` | Padding do cabeçalho da listbox. |
| `listbox.header.borderColor` | `--smz-listbox-header-border-color` | color | `{color.line.default}` | Divisor abaixo do cabeçalho da listbox. |
| `listbox.filter.padding` | `--smz-listbox-filter-padding` | dimension | `0.5rem` | Padding da área do filtro da listbox. |
| `listbox.filter.borderColor` | `--smz-listbox-filter-border-color` | color | `{color.line.default}` | Divisor abaixo do filtro da listbox. |
| `listbox.footer.padding` | `--smz-listbox-footer-padding` | dimension | `0.5rem` | Padding do rodapé da listbox. |
| `listbox.footer.borderColor` | `--smz-listbox-footer-border-color` | color | `{color.line.default}` | Divisor acima do rodapé da listbox. |
| `listbox.list.padding` | `--smz-listbox-list-padding` | dimension | `0.25rem` | Padding da lista de itens da listbox. |
| `listbox.option.gap` | `--smz-listbox-option-gap` | dimension | `0.5rem` | Espaço entre a caixa de marcação e o rótulo do item da listbox. |
| `listbox.option.radius` | `--smz-listbox-option-radius` | dimension | `{radius.control}` | Raio do item da listbox. |
| `listbox.option.paddingX` | `--smz-listbox-option-padding-x` | dimension | `0.75rem` | Padding horizontal do item da listbox. |
| `listbox.option.paddingY` | `--smz-listbox-option-padding-y` | dimension | `0.5rem` | Padding vertical do item da listbox. |
| `listbox.option.focus.ringColor` | `--smz-listbox-option-focus-ring-color` | color | `{color.focus}` | Anel de foco do item da listbox. |
| `listbox.option.hover.background` | `--smz-listbox-option-hover-background` | color | `{color.surface.3}` | Fundo do item da listbox sob o ponteiro. |
| `listbox.option.selected.background` | `--smz-listbox-option-selected-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo do item selecionado da listbox. |
| `listbox.option.selected.color` | `--smz-listbox-option-selected-color` | color | `{color.primary.default}` | Texto do item selecionado da listbox. |
| `listbox.option.disabled.opacity` | `--smz-listbox-option-disabled-opacity` | number | `{opacity.disabled}` | Opacidade do item desabilitado da listbox. |
| `listbox.checkbox.radius` | `--smz-listbox-checkbox-radius` | dimension | `0.25rem` | Raio da caixa de marcação da listbox. |
| `listbox.checkbox.background` | `--smz-listbox-checkbox-background` | color | `{color.surface.1}` | Fundo da caixa de marcação desmarcada da listbox. |
| `listbox.checkbox.borderColor` | `--smz-listbox-checkbox-border-color` | color | `{color.line.strong}` | Borda da caixa de marcação desmarcada da listbox. |
| `listbox.checkbox.checked.background` | `--smz-listbox-checkbox-checked-background` | color | `{color.primary.default}` | Fundo da caixa de marcação marcada da listbox. |
| `listbox.checkbox.checked.color` | `--smz-listbox-checkbox-checked-color` | color | `{color.primary.contrast}` | Ícone da caixa de marcação marcada da listbox. |
| `listbox.checkbox.checked.borderColor` | `--smz-listbox-checkbox-checked-border-color` | color | `{color.primary.default}` | Borda da caixa de marcação marcada da listbox. |
| `listbox.empty.color` | `--smz-listbox-empty-color` | color | `{color.fg.muted}` | Texto da mensagem de lista vazia da listbox. |

<a id="c-login"></a>

### Componente `login`

Galeria: `login`. Tokens: 4.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `login.page.background` | `--smz-login-page-background` | color | `{color.primary.default}` | Fundo da tela de login, atrás do cartão. |
| `login.card.background` | `--smz-login-card-background` | color | `{color.surface.2}` | Fundo do cartão de login (logo, formulário e botões). |
| `login.card.maxWidth` | `--smz-login-card-max-width` | dimension | `28rem` | Largura máxima do cartão de login a partir do ponto de quebra `md` (abaixo dele o cartão ocupa a largura toda). |
| `login.logo.width` | `--smz-login-logo-width` | dimension | `40%` | Largura do logo do cartão de login no tamanho padrão do builder (o antigo `medium`); `setLogoSize()` troca pela classe do tamanho escolhido. |

<a id="c-menu"></a>

### Componente `menu`

Galeria: `menu`. Tokens: 29.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `menu.minWidth` | `--smz-menu-min-width` | dimension | `12rem` | Largura mínima do menu. |
| `menu.padding` | `--smz-menu-padding` | dimension | `0.25rem` | Padding do menu. |
| `menu.radius` | `--smz-menu-radius` | dimension | `{radius.overlay}` | Raio do menu. |
| `menu.background` | `--smz-menu-background` | color | `{color.surface.2}` | Fundo do menu. |
| `menu.color` | `--smz-menu-color` | color | `{color.fg.default}` | Texto do menu. |
| `menu.borderColor` | `--smz-menu-border-color` | color | `{color.line.default}` | Borda do menu. |
| `menu.popup.offset` | `--smz-menu-popup-offset` | dimension | `4px` | Distância entre o gatilho e o menu popup. |
| `menu.popup.shadow` | `--smz-menu-popup-shadow` | shadow | `{shadow.overlay}` | Sombra do menu popup. |
| `menu.item.gap` | `--smz-menu-item-gap` | dimension | `0.5rem` | Espaço entre o ícone, o rótulo e o selo do item do menu. |
| `menu.item.radius` | `--smz-menu-item-radius` | dimension | `{radius.control}` | Raio do item do menu. |
| `menu.item.paddingX` | `--smz-menu-item-padding-x` | dimension | `0.75rem` | Padding horizontal do item do menu. |
| `menu.item.paddingY` | `--smz-menu-item-padding-y` | dimension | `0.5rem` | Padding vertical do item do menu. |
| `menu.item.fontSize` | `--smz-menu-item-font-size` | dimension | `{text.md}` | Tamanho de fonte do item do menu. |
| `menu.item.color` | `--smz-menu-item-color` | color | `{color.fg.default}` | Texto e ícone do item do menu. |
| `menu.item.duration` | `--smz-menu-item-duration` | duration | `{duration.default}` | Duração da transição de cor do item do menu. |
| `menu.item.hover.background` | `--smz-menu-item-hover-background` | color | `{color.surface.3}` | Fundo do item do menu sob o ponteiro. |
| `menu.item.focus.ringColor` | `--smz-menu-item-focus-ring-color` | color | `{color.focus}` | Anel de foco do item do menu. |
| `menu.item.disabled.opacity` | `--smz-menu-item-disabled-opacity` | number | `{opacity.disabled}` | Opacidade do item desabilitado do menu. |
| `menu.badge.radius` | `--smz-menu-badge-radius` | dimension | `{radius.pill}` | Raio do selo do item do menu. |
| `menu.badge.paddingX` | `--smz-menu-badge-padding-x` | dimension | `0.375rem` | Padding horizontal do selo do item do menu. |
| `menu.badge.fontSize` | `--smz-menu-badge-font-size` | dimension | `{text.xs}` | Tamanho de fonte do selo do item do menu. |
| `menu.badge.background` | `--smz-menu-badge-background` | color | `{color.primary.default}` | Fundo do selo do item do menu. |
| `menu.badge.color` | `--smz-menu-badge-color` | color | `{color.primary.contrast}` | Texto do selo do item do menu. |
| `menu.group.paddingX` | `--smz-menu-group-padding-x` | dimension | `0.75rem` | Padding horizontal do rótulo de grupo do menu. |
| `menu.group.paddingY` | `--smz-menu-group-padding-y` | dimension | `0.375rem` | Padding vertical do rótulo de grupo do menu. |
| `menu.group.fontSize` | `--smz-menu-group-font-size` | dimension | `{text.xs}` | Tamanho de fonte do rótulo de grupo do menu. |
| `menu.group.fontWeight` | `--smz-menu-group-font-weight` | fontWeight | `500` | Peso da fonte do rótulo de grupo do menu. |
| `menu.group.color` | `--smz-menu-group-color` | color | `{color.fg.muted}` | Texto do rótulo de grupo do menu. |
| `menu.separator.background` | `--smz-menu-separator-background` | color | `{color.line.default}` | Cor do separador do menu. |

<a id="c-message"></a>

### Componente `message`

Galeria: `message`. Tokens: 21.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `message.gap` | `--smz-message-gap` | dimension | `0.5rem` | Espaço entre o ícone e o texto da mensagem. |
| `message.radius` | `--smz-message-radius` | dimension | `{radius.control}` | Raio da mensagem. |
| `message.borderWidth` | `--smz-message-border-width` | dimension | `1px` | Espessura da borda da mensagem. |
| `message.paddingX` | `--smz-message-padding-x` | dimension | `0.75rem` | Padding horizontal da mensagem. |
| `message.paddingY` | `--smz-message-padding-y` | dimension | `0.5rem` | Padding vertical da mensagem. |
| `message.fontSize` | `--smz-message-font-size` | dimension | `{text.md}` | Tamanho de fonte da mensagem. |
| `message.primary.borderColor` | `--smz-message-primary-border-color` | color | `color-mix(in srgb, {color.primary.default} 30%, transparent)` | Borda da mensagem primário. |
| `message.primary.background` | `--smz-message-primary-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo da mensagem primário. |
| `message.primary.color` | `--smz-message-primary-color` | color | `{color.primary.default}` | Texto e ícone da mensagem primário. |
| `message.secondary.borderColor` | `--smz-message-secondary-border-color` | color | `{color.line.default}` | Borda da mensagem secundário. |
| `message.secondary.background` | `--smz-message-secondary-background` | color | `{color.surface.3}` | Fundo da mensagem secundário. |
| `message.secondary.color` | `--smz-message-secondary-color` | color | `{color.fg.default}` | Texto e ícone da mensagem secundário. |
| `message.danger.borderColor` | `--smz-message-danger-border-color` | color | `color-mix(in srgb, {color.danger.default} 30%, transparent)` | Borda da mensagem de perigo. |
| `message.danger.background` | `--smz-message-danger-background` | color | `color-mix(in srgb, {color.danger.default} 10%, transparent)` | Fundo da mensagem de perigo. |
| `message.danger.color` | `--smz-message-danger-color` | color | `{color.danger.default}` | Texto e ícone da mensagem de perigo. |
| `message.success.borderColor` | `--smz-message-success-border-color` | color | `color-mix(in srgb, {color.success.default} 30%, transparent)` | Borda da mensagem de sucesso. |
| `message.success.background` | `--smz-message-success-background` | color | `color-mix(in srgb, {color.success.default} 10%, transparent)` | Fundo da mensagem de sucesso. |
| `message.success.color` | `--smz-message-success-color` | color | `{color.success.default}` | Texto e ícone da mensagem de sucesso. |
| `message.warning.borderColor` | `--smz-message-warning-border-color` | color | `color-mix(in srgb, {color.warning.default} 40%, transparent)` | Borda da mensagem de alerta. |
| `message.warning.background` | `--smz-message-warning-background` | color | `color-mix(in srgb, {color.warning.default} 10%, transparent)` | Fundo da mensagem de alerta. |
| `message.warning.color` | `--smz-message-warning-color` | color | `{color.warning.default}` | Texto e ícone da mensagem de alerta. |

<a id="c-messages"></a>

### Componente `messages`

Galeria: `smz-messages`. Tokens: 30.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `messages.tag.gap` | `--smz-messages-tag-gap` | dimension | `{message.gap}` | Espaço entre o ícone e o texto da mensagem em linha. |
| `messages.tag.paddingX` | `--smz-messages-tag-padding-x` | dimension | `{message.paddingX}` | Padding horizontal da mensagem em linha. |
| `messages.tag.paddingY` | `--smz-messages-tag-padding-y` | dimension | `{message.paddingY}` | Padding vertical da mensagem em linha. |
| `messages.tag.radius` | `--smz-messages-tag-radius` | dimension | `{message.radius}` | Raio da mensagem em linha. |
| `messages.tag.fontSize` | `--smz-messages-tag-font-size` | dimension | `{message.fontSize}` | Tamanho de fonte da mensagem em linha. |
| `messages.tag.primary.background` | `--smz-messages-tag-primary-background` | color | `color-mix(in srgb, {color.primary.default} 12%, transparent)` | Fundo da mensagem em linha primário. |
| `messages.tag.primary.color` | `--smz-messages-tag-primary-color` | color | `{message.primary.color}` | Texto e ícone da mensagem em linha primário. |
| `messages.tag.secondary.background` | `--smz-messages-tag-secondary-background` | color | `{message.secondary.background}` | Fundo da mensagem em linha secundário. |
| `messages.tag.secondary.color` | `--smz-messages-tag-secondary-color` | color | `{message.secondary.color}` | Texto e ícone da mensagem em linha secundário. |
| `messages.tag.danger.background` | `--smz-messages-tag-danger-background` | color | `color-mix(in srgb, {color.danger.default} 12%, transparent)` | Fundo da mensagem em linha de perigo. |
| `messages.tag.danger.color` | `--smz-messages-tag-danger-color` | color | `{color.danger.active}` | Texto e ícone da mensagem em linha de perigo. |
| `messages.tag.success.background` | `--smz-messages-tag-success-background` | color | `color-mix(in srgb, {color.success.default} 12%, transparent)` | Fundo da mensagem em linha de sucesso. |
| `messages.tag.success.color` | `--smz-messages-tag-success-color` | color | `{color.success.active}` | Texto e ícone da mensagem em linha de sucesso. |
| `messages.tag.warning.background` | `--smz-messages-tag-warning-background` | color | `color-mix(in srgb, {color.warning.default} 16%, transparent)` | Fundo da mensagem em linha de alerta. |
| `messages.tag.warning.color` | `--smz-messages-tag-warning-color` | color | `{color.warning.active}` | Texto e ícone da mensagem em linha de alerta. |
| `messages.block.background` | `--smz-messages-block-background` | color | `#F8F8F9` | Fundo do bloco de mensagem com ícone. |
| `messages.block.color` | `--smz-messages-block-color` | color | `rgba(0, 0, 0, 0.87)` | Texto e ícone do bloco de mensagem com ícone. |
| `messages.block.borderColor` | `--smz-messages-block-border-color` | color | `rgba(34, 36, 38, 0.22)` | Contorno do bloco de mensagem com ícone. |
| `messages.block.radius` | `--smz-messages-block-radius` | dimension | `0.28571429rem` | Raio do bloco de mensagem com ícone. |
| `messages.block.paddingX` | `--smz-messages-block-padding-x` | dimension | `1.5em` | Padding horizontal do bloco de mensagem com ícone. |
| `messages.block.paddingY` | `--smz-messages-block-padding-y` | dimension | `1em` | Padding vertical do bloco de mensagem com ícone. |
| `messages.block.fontSize` | `--smz-messages-block-font-size` | dimension | `1em` | Tamanho de fonte do bloco de mensagem com ícone. |
| `messages.block.lineHeight` | `--smz-messages-block-line-height` | dimension | `1.4285em` | Altura de linha do bloco de mensagem com ícone. |
| `messages.block.header.fontSize` | `--smz-messages-block-header-font-size` | dimension | `1.14285714em` | Tamanho de fonte do título do bloco de mensagem com ícone. |
| `messages.block.header.fontWeight` | `--smz-messages-block-header-font-weight` | fontWeight | `700` | Peso da fonte do título do bloco de mensagem com ícone. |
| `messages.block.header.fontFamily` | `--smz-messages-block-header-font-family` | fontFamily | `'Lato', 'Helvetica Neue', Arial, Helvetica, sans-serif` | Família de fonte do título do bloco de mensagem com ícone. |
| `messages.block.text.opacity` | `--smz-messages-block-text-opacity` | number | `0.85` | Opacidade do comentário do bloco de mensagem com ícone. |
| `messages.block.icon.fontSize` | `--smz-messages-block-icon-font-size` | dimension | `3em` | Tamanho do ícone do bloco de mensagem com ícone. |
| `messages.block.icon.opacity` | `--smz-messages-block-icon-opacity` | number | `0.8` | Opacidade do ícone do bloco de mensagem com ícone. |
| `messages.block.icon.margin` | `--smz-messages-block-icon-margin` | dimension | `0.6em` | Espaço entre o ícone e o conteúdo do bloco de mensagem com ícone. |

<a id="c-multi-select"></a>

### Componente `multiSelect`

Galeria: `multi-select`. Tokens: 47.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `multiSelect.trigger.height` | `--smz-multi-select-trigger-height` | dimension | `{input.md.height}` | Altura do campo do multi-select. |
| `multiSelect.trigger.gap` | `--smz-multi-select-trigger-gap` | dimension | `0.5rem` | Espaço entre o valor, o botão de limpar e a seta do multi-select. |
| `multiSelect.trigger.radius` | `--smz-multi-select-trigger-radius` | dimension | `{input.radius}` | Raio do campo do multi-select. |
| `multiSelect.trigger.paddingX` | `--smz-multi-select-trigger-padding-x` | dimension | `{input.md.paddingX}` | Padding horizontal do campo do multi-select. |
| `multiSelect.trigger.fontSize` | `--smz-multi-select-trigger-font-size` | dimension | `{input.md.fontSize}` | Tamanho de fonte do campo do multi-select. |
| `multiSelect.trigger.background` | `--smz-multi-select-trigger-background` | color | `{input.background}` | Fundo do campo do multi-select. |
| `multiSelect.trigger.color` | `--smz-multi-select-trigger-color` | color | `{input.color}` | Texto dos valores selecionados no campo do multi-select. |
| `multiSelect.trigger.borderColor` | `--smz-multi-select-trigger-border-color` | color | `{input.borderColor}` | Borda do campo do multi-select. |
| `multiSelect.trigger.duration` | `--smz-multi-select-trigger-duration` | duration | `{input.duration}` | Duração da transição de cor do campo do multi-select. |
| `multiSelect.trigger.focus.borderColor` | `--smz-multi-select-trigger-focus-border-color` | color | `{input.focus.borderColor}` | Borda do campo do multi-select em foco. |
| `multiSelect.trigger.focus.ringColor` | `--smz-multi-select-trigger-focus-ring-color` | color | `{input.focus.ringColor}` | Anel de foco do campo do multi-select. |
| `multiSelect.trigger.invalid.borderColor` | `--smz-multi-select-trigger-invalid-border-color` | color | `{input.invalid.borderColor}` | Borda do campo do multi-select quando o controle está inválido e sujo. |
| `multiSelect.trigger.disabled.opacity` | `--smz-multi-select-trigger-disabled-opacity` | number | `{input.disabled.opacity}` | Opacidade do campo do multi-select desabilitado. |
| `multiSelect.trigger.disabled.background` | `--smz-multi-select-trigger-disabled-background` | color | `{multiSelect.trigger.background}` | Fundo do campo do multi-select desabilitado. |
| `multiSelect.trigger.disabled.color` | `--smz-multi-select-trigger-disabled-color` | color | `{multiSelect.trigger.color}` | Texto do campo do multi-select desabilitado. |
| `multiSelect.trigger.disabled.borderColor` | `--smz-multi-select-trigger-disabled-border-color` | color | `{multiSelect.trigger.borderColor}` | Borda do campo do multi-select desabilitado. |
| `multiSelect.placeholder.color` | `--smz-multi-select-placeholder-color` | color | `{input.placeholder.color}` | Texto do placeholder do multi-select. |
| `multiSelect.clear.radius` | `--smz-multi-select-clear-radius` | dimension | `{radius.pill}` | Raio do botão de limpar do multi-select. |
| `multiSelect.clear.color` | `--smz-multi-select-clear-color` | color | `{color.fg.muted}` | Ícone do botão de limpar do multi-select. |
| `multiSelect.clear.hover.background` | `--smz-multi-select-clear-hover-background` | color | `{color.surface.3}` | Fundo do botão de limpar do multi-select sob o ponteiro. |
| `multiSelect.chevron.color` | `--smz-multi-select-chevron-color` | color | `{color.fg.muted}` | Seta do campo do multi-select. |
| `multiSelect.panel.offset` | `--smz-multi-select-panel-offset` | dimension | `4px` | Distância entre o campo e o painel do multi-select. |
| `multiSelect.panel.maxHeight` | `--smz-multi-select-panel-max-height` | dimension | `18rem` | Altura máxima do painel do multi-select. |
| `multiSelect.panel.radius` | `--smz-multi-select-panel-radius` | dimension | `{radius.overlay}` | Raio do painel do multi-select. |
| `multiSelect.panel.fontSize` | `--smz-multi-select-panel-font-size` | dimension | `{text.md}` | Tamanho de fonte do painel do multi-select. |
| `multiSelect.panel.background` | `--smz-multi-select-panel-background` | color | `{color.surface.2}` | Fundo do painel do multi-select. |
| `multiSelect.panel.color` | `--smz-multi-select-panel-color` | color | `{color.fg.default}` | Texto do painel do multi-select. |
| `multiSelect.panel.borderColor` | `--smz-multi-select-panel-border-color` | color | `{color.line.default}` | Borda do painel do multi-select. |
| `multiSelect.panel.shadow` | `--smz-multi-select-panel-shadow` | shadow | `{shadow.overlay}` | Sombra do painel do multi-select. |
| `multiSelect.header.gap` | `--smz-multi-select-header-gap` | dimension | `0.5rem` | Espaço entre o "selecionar todos" e o filtro no cabeçalho do painel do multi-select. |
| `multiSelect.header.padding` | `--smz-multi-select-header-padding` | dimension | `0.5rem` | Padding do cabeçalho do painel do multi-select. |
| `multiSelect.header.borderColor` | `--smz-multi-select-header-border-color` | color | `{color.line.default}` | Divisor entre o cabeçalho e a lista do multi-select. |
| `multiSelect.list.padding` | `--smz-multi-select-list-padding` | dimension | `0.25rem` | Padding da lista de opções do multi-select. |
| `multiSelect.option.gap` | `--smz-multi-select-option-gap` | dimension | `0.5rem` | Espaço entre a caixa de marcação e o rótulo da opção do multi-select. |
| `multiSelect.option.radius` | `--smz-multi-select-option-radius` | dimension | `{radius.control}` | Raio da opção do multi-select. |
| `multiSelect.option.paddingX` | `--smz-multi-select-option-padding-x` | dimension | `0.75rem` | Padding horizontal da opção do multi-select. |
| `multiSelect.option.paddingY` | `--smz-multi-select-option-padding-y` | dimension | `0.5rem` | Padding vertical da opção do multi-select. |
| `multiSelect.option.hover.background` | `--smz-multi-select-option-hover-background` | color | `{color.surface.3}` | Fundo da opção do multi-select sob o ponteiro ou ativa pelo teclado. |
| `multiSelect.option.selected.background` | `--smz-multi-select-option-selected-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo da opção marcada do multi-select. |
| `multiSelect.option.disabled.opacity` | `--smz-multi-select-option-disabled-opacity` | number | `{opacity.disabled}` | Opacidade da opção desabilitada do multi-select. |
| `multiSelect.checkbox.radius` | `--smz-multi-select-checkbox-radius` | dimension | `0.25rem` | Raio da caixa de marcação do multi-select. |
| `multiSelect.checkbox.background` | `--smz-multi-select-checkbox-background` | color | `{color.surface.1}` | Fundo da caixa de marcação desmarcada do multi-select. |
| `multiSelect.checkbox.borderColor` | `--smz-multi-select-checkbox-border-color` | color | `{color.line.strong}` | Borda da caixa de marcação desmarcada do multi-select. |
| `multiSelect.checkbox.checked.background` | `--smz-multi-select-checkbox-checked-background` | color | `{color.primary.default}` | Fundo da caixa de marcação marcada do multi-select. |
| `multiSelect.checkbox.checked.color` | `--smz-multi-select-checkbox-checked-color` | color | `{color.primary.contrast}` | Ícone da caixa de marcação marcada do multi-select. |
| `multiSelect.checkbox.checked.borderColor` | `--smz-multi-select-checkbox-checked-border-color` | color | `{color.primary.default}` | Borda da caixa de marcação marcada do multi-select. |
| `multiSelect.empty.color` | `--smz-multi-select-empty-color` | color | `{color.fg.muted}` | Texto da mensagem de lista vazia do multi-select. |

<a id="c-notifications"></a>

### Componente `notifications`

Galeria: `smz-notifications`. Tokens: 26.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `notifications.bell.color` | `--smz-notifications-bell-color` | color | `{color.fg.muted}` | Cor do sino de notificações. |
| `notifications.bell.fontSize` | `--smz-notifications-bell-font-size` | dimension | `1.6rem` | Tamanho do sino de notificações. |
| `notifications.bell.lineHeight` | `--smz-notifications-bell-line-height` | dimension | `1.6rem` | Altura de linha do sino de notificações. |
| `notifications.title.fontSize` | `--smz-notifications-title-font-size` | dimension | `1.2rem` | Tamanho de fonte do título da lista de notificações. |
| `notifications.action.color` | `--smz-notifications-action-color` | color | `#6b7280` | Cor dos ícones de ação (arquivar, navegar, excluir) de uma notificação sob o ponteiro. |
| `notifications.item.height` | `--smz-notifications-item-height` | dimension | `90px` | Altura mínima de uma notificação. |
| `notifications.item.title.fontWeight` | `--smz-notifications-item-title-font-weight` | fontWeight | `500` | Peso da fonte do título de uma notificação já vista. |
| `notifications.item.title.unread.fontWeight` | `--smz-notifications-item-title-unread-font-weight` | fontWeight | `800` | Peso da fonte do título de uma notificação nova ou apenas notificada. |
| `notifications.item.tag.radius` | `--smz-notifications-item-tag-radius` | dimension | `0.25rem` | Raio da etiqueta "NOVO" da notificação. |
| `notifications.item.tag.background` | `--smz-notifications-item-tag-background` | color | `#3b82f6` | Fundo da etiqueta "NOVO" da notificação. |
| `notifications.item.tag.color` | `--smz-notifications-item-tag-color` | color | `#ffffff` | Texto da etiqueta "NOVO" da notificação. |
| `notifications.item.tag.paddingX` | `--smz-notifications-item-tag-padding-x` | dimension | `0.25rem` | Padding horizontal da etiqueta "NOVO" da notificação. |
| `notifications.item.tag.paddingY` | `--smz-notifications-item-tag-padding-y` | dimension | `0.125rem` | Padding vertical da etiqueta "NOVO" da notificação. |
| `notifications.item.tag.fontSize` | `--smz-notifications-item-tag-font-size` | dimension | `{text.xs}` | Tamanho de fonte da etiqueta "NOVO" da notificação. |
| `notifications.item.tag.lineHeight` | `--smz-notifications-item-tag-line-height` | dimension | `1rem` | Altura de linha da etiqueta "NOVO" da notificação. |
| `notifications.item.body.fontSize` | `--smz-notifications-item-body-font-size` | dimension | `{text.md}` | Tamanho de fonte do corpo da notificação. |
| `notifications.item.body.lineHeight` | `--smz-notifications-item-body-line-height` | dimension | `1.25rem` | Altura de linha do corpo da notificação. |
| `notifications.item.body.unread.fontWeight` | `--smz-notifications-item-body-unread-font-weight` | fontWeight | `700` | Peso da fonte do corpo de uma notificação nova ou apenas notificada. |
| `notifications.item.date.fontSize` | `--smz-notifications-item-date-font-size` | dimension | `{text.xs}` | Tamanho de fonte da data da notificação. |
| `notifications.item.date.lineHeight` | `--smz-notifications-item-date-line-height` | dimension | `1rem` | Altura de linha da data da notificação. |
| `notifications.item.indicator.width` | `--smz-notifications-item-indicator-width` | dimension | `5px` | Largura da faixa lateral que marca o tipo da notificação. |
| `notifications.item.indicator.success.color` | `--smz-notifications-item-indicator-success-color` | color | `#689F38` | Faixa lateral da notificação de sucesso. |
| `notifications.item.indicator.info.color` | `--smz-notifications-item-indicator-info-color` | color | `#2196F3` | Faixa lateral da notificação informativa. |
| `notifications.item.indicator.warning.color` | `--smz-notifications-item-indicator-warning-color` | color | `#FBC02D` | Faixa lateral da notificação de alerta. |
| `notifications.item.indicator.danger.color` | `--smz-notifications-item-indicator-danger-color` | color | `#D32F2F` | Faixa lateral da notificação de perigo. |
| `notifications.item.indicator.help.color` | `--smz-notifications-item-indicator-help-color` | color | `#9C27B0` | Faixa lateral da notificação de ajuda. |

<a id="c-paginator"></a>

### Componente `paginator`

Galeria: `paginator`. Tokens: 17.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `paginator.gap` | `--smz-paginator-gap` | dimension | `0.25rem` | Espaço entre os botões do paginador. |
| `paginator.paddingY` | `--smz-paginator-padding-y` | dimension | `0.5rem` | Padding vertical do paginador. |
| `paginator.fontSize` | `--smz-paginator-font-size` | dimension | `{text.sm}` | Tamanho de fonte do paginador. |
| `paginator.color` | `--smz-paginator-color` | color | `{color.fg.default}` | Texto do paginador. |
| `paginator.report.color` | `--smz-paginator-report-color` | color | `{color.fg.muted}` | Texto do relatório de página do paginador. |
| `paginator.button.height` | `--smz-paginator-button-height` | dimension | `{control.height.lg}` | Altura dos botões de página e de navegação do paginador. |
| `paginator.button.radius` | `--smz-paginator-button-radius` | dimension | `{radius.pill}` | Raio dos botões do paginador. |
| `paginator.button.paddingX` | `--smz-paginator-button-padding-x` | dimension | `0.5rem` | Padding horizontal dos botões do paginador. |
| `paginator.button.fontSize` | `--smz-paginator-button-font-size` | dimension | `{text.sm}` | Tamanho de fonte dos botões do paginador. |
| `paginator.button.color` | `--smz-paginator-button-color` | color | `{color.fg.default}` | Texto e ícone dos botões do paginador. |
| `paginator.button.duration` | `--smz-paginator-button-duration` | duration | `{duration.default}` | Duração da transição de cor dos botões do paginador. |
| `paginator.button.hover.background` | `--smz-paginator-button-hover-background` | color | `{color.surface.3}` | Fundo do botão do paginador sob o ponteiro. |
| `paginator.button.focus.ringColor` | `--smz-paginator-button-focus-ring-color` | color | `{color.focus}` | Anel de foco do botão do paginador. |
| `paginator.button.disabled.opacity` | `--smz-paginator-button-disabled-opacity` | number | `0.4` | Opacidade do botão de navegação desabilitado do paginador. |
| `paginator.page.current.background` | `--smz-paginator-page-current-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo do botão da página atual do paginador. |
| `paginator.page.current.color` | `--smz-paginator-page-current-color` | color | `{color.primary.default}` | Texto do botão da página atual do paginador. |
| `paginator.page.current.fontWeight` | `--smz-paginator-page-current-font-weight` | fontWeight | `500` | Peso da fonte do botão da página atual do paginador. |

<a id="c-panel"></a>

### Componente `panel`

Galeria: `panel`. Tokens: 23.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `panel.radius` | `--smz-panel-radius` | dimension | `{radius.card}` | Raio do painel. |
| `panel.fontSize` | `--smz-panel-font-size` | dimension | `{text.md}` | Tamanho de fonte do painel. |
| `panel.background` | `--smz-panel-background` | color | `{color.surface.1}` | Fundo do painel. |
| `panel.color` | `--smz-panel-color` | color | `{color.fg.default}` | Texto do painel. |
| `panel.borderColor` | `--smz-panel-border-color` | color | `{color.line.default}` | Borda do painel. |
| `panel.header.gap` | `--smz-panel-header-gap` | dimension | `0.5rem` | Espaço entre o título e os ícones do cabeçalho do painel. |
| `panel.header.paddingX` | `--smz-panel-header-padding-x` | dimension | `1rem` | Padding horizontal do cabeçalho do painel. |
| `panel.header.paddingY` | `--smz-panel-header-padding-y` | dimension | `0.75rem` | Padding vertical do cabeçalho do painel. |
| `panel.header.background` | `--smz-panel-header-background` | color | `{color.surface.1}` | Fundo do cabeçalho do painel. |
| `panel.header.borderColor` | `--smz-panel-header-border-color` | color | `{color.line.default}` | Divisor abaixo do cabeçalho do painel. |
| `panel.header.hover.background` | `--smz-panel-header-hover-background` | color | `{color.surface.3}` | Fundo do cabeçalho do painel sob o ponteiro, quando o cabeçalho inteiro recolhe o painel. |
| `panel.header.focus.ringColor` | `--smz-panel-header-focus-ring-color` | color | `{color.focus}` | Anel de foco do cabeçalho do painel, quando o cabeçalho inteiro recolhe o painel. |
| `panel.title.fontWeight` | `--smz-panel-title-font-weight` | fontWeight | `600` | Peso da fonte do título do painel. |
| `panel.icons.gap` | `--smz-panel-icons-gap` | dimension | `0.25rem` | Espaço entre os ícones do cabeçalho do painel. |
| `panel.toggler.radius` | `--smz-panel-toggler-radius` | dimension | `{radius.pill}` | Raio do botão de recolher do painel. |
| `panel.toggler.color` | `--smz-panel-toggler-color` | color | `{color.fg.muted}` | Seta do botão de recolher do painel. |
| `panel.toggler.duration` | `--smz-panel-toggler-duration` | duration | `{duration.default}` | Duração da transição de cor e do giro da seta do botão de recolher do painel. |
| `panel.toggler.hover.background` | `--smz-panel-toggler-hover-background` | color | `{color.surface.3}` | Fundo do botão de recolher do painel sob o ponteiro. |
| `panel.toggler.focus.ringColor` | `--smz-panel-toggler-focus-ring-color` | color | `{color.focus}` | Anel de foco do botão de recolher do painel. |
| `panel.content.padding` | `--smz-panel-content-padding` | dimension | `1rem` | Padding do conteúdo do painel. |
| `panel.footer.paddingX` | `--smz-panel-footer-padding-x` | dimension | `1rem` | Padding horizontal do rodapé do painel. |
| `panel.footer.paddingY` | `--smz-panel-footer-padding-y` | dimension | `0.75rem` | Padding vertical do rodapé do painel. |
| `panel.footer.borderColor` | `--smz-panel-footer-border-color` | color | `{color.line.default}` | Divisor acima do rodapé do painel. |

<a id="c-password"></a>

### Componente `password`

Galeria: `password`. Tokens: 29.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `password.background` | `--smz-password-background` | color | `{input.background}` | Fundo do campo de senha. |
| `password.color` | `--smz-password-color` | color | `{input.color}` | Texto digitado no campo de senha. |
| `password.borderColor` | `--smz-password-border-color` | color | `{input.borderColor}` | Borda do campo de senha. |
| `password.radius` | `--smz-password-radius` | dimension | `{input.radius}` | Raio do campo de senha. |
| `password.height` | `--smz-password-height` | dimension | `{input.md.height}` | Altura do campo de senha. |
| `password.paddingX` | `--smz-password-padding-x` | dimension | `{input.md.paddingX}` | Padding horizontal do campo de senha. |
| `password.fontSize` | `--smz-password-font-size` | dimension | `{input.md.fontSize}` | Tamanho de fonte do campo de senha. |
| `password.duration` | `--smz-password-duration` | duration | `{input.duration}` | Duração da transição de cor do campo de senha. |
| `password.placeholder.color` | `--smz-password-placeholder-color` | color | `{input.placeholder.color}` | Texto de placeholder do campo de senha. |
| `password.focus.borderColor` | `--smz-password-focus-border-color` | color | `{input.focus.borderColor}` | Borda do campo de senha em foco. |
| `password.focus.ringColor` | `--smz-password-focus-ring-color` | color | `{input.focus.ringColor}` | Anel de foco do campo de senha. |
| `password.invalid.borderColor` | `--smz-password-invalid-border-color` | color | `{input.invalid.borderColor}` | Borda do campo de senha quando o controle está inválido e sujo. |
| `password.disabled.opacity` | `--smz-password-disabled-opacity` | number | `{input.disabled.opacity}` | Opacidade do campo de senha desabilitado. |
| `password.disabled.background` | `--smz-password-disabled-background` | color | `{password.background}` | Fundo do campo de senha desabilitado. |
| `password.disabled.color` | `--smz-password-disabled-color` | color | `{password.color}` | Texto do campo de senha desabilitado. |
| `password.disabled.borderColor` | `--smz-password-disabled-border-color` | color | `{password.borderColor}` | Borda do campo de senha desabilitado. |
| `password.toggle.radius` | `--smz-password-toggle-radius` | dimension | `{radius.control}` | Raio do lado direito do botão que mostra ou oculta a senha. |
| `password.toggle.color` | `--smz-password-toggle-color` | color | `{color.fg.muted}` | Ícone do botão que mostra ou oculta a senha. |
| `password.toggle.hover.color` | `--smz-password-toggle-hover-color` | color | `{color.fg.default}` | Ícone do botão que mostra ou oculta a senha sob o ponteiro. |
| `password.toggle.disabled.opacity` | `--smz-password-toggle-disabled-opacity` | number | `{opacity.disabled}` | Opacidade do botão que mostra ou oculta a senha no campo desabilitado. |
| `password.meter.height` | `--smz-password-meter-height` | dimension | `0.25rem` | Altura do medidor de força da senha. |
| `password.meter.radius` | `--smz-password-meter-radius` | dimension | `{radius.pill}` | Raio do trilho e do preenchimento do medidor de força da senha. |
| `password.meter.background` | `--smz-password-meter-background` | color | `{color.surface.3}` | Fundo do trilho do medidor de força da senha. |
| `password.meter.duration` | `--smz-password-meter-duration` | duration | `{duration.default}` | Duração da transição do preenchimento do medidor de força da senha. |
| `password.meter.weak.background` | `--smz-password-meter-weak-background` | color | `{color.danger.default}` | Preenchimento do medidor de força para senha fraca. |
| `password.meter.medium.background` | `--smz-password-meter-medium-background` | color | `{color.warning.default}` | Preenchimento do medidor de força para senha média. |
| `password.meter.strong.background` | `--smz-password-meter-strong-background` | color | `{color.success.default}` | Preenchimento do medidor de força para senha forte. |
| `password.label.color` | `--smz-password-label-color` | color | `{color.fg.muted}` | Texto do rótulo abaixo do medidor de força da senha. |
| `password.label.fontSize` | `--smz-password-label-font-size` | dimension | `{text.xs}` | Tamanho de fonte do rótulo abaixo do medidor de força da senha. |

<a id="c-order-list"></a>

### Componente `orderList`

Galeria: `order-list`. Tokens: 29.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `orderList.gap` | `--smz-order-list-gap` | dimension | `0.75rem` | Espaço entre os botões de ordem e a lista do order-list. |
| `orderList.fontSize` | `--smz-order-list-font-size` | dimension | `{text.md}` | Tamanho de fonte do order-list. |
| `orderList.color` | `--smz-order-list-color` | color | `{color.fg.default}` | Texto do order-list. |
| `orderList.disabled.opacity` | `--smz-order-list-disabled-opacity` | number | `{opacity.disabled}` | Opacidade do order-list desabilitado. |
| `orderList.list.radius` | `--smz-order-list-list-radius` | dimension | `{radius.control}` | Raio da lista do order-list. |
| `orderList.list.background` | `--smz-order-list-list-background` | color | `{color.surface.1}` | Fundo da lista do order-list. |
| `orderList.list.borderColor` | `--smz-order-list-list-border-color` | color | `{color.line.default}` | Borda da lista do order-list. |
| `orderList.header.paddingX` | `--smz-order-list-header-padding-x` | dimension | `0.75rem` | Padding horizontal do cabeçalho do order-list. |
| `orderList.header.paddingY` | `--smz-order-list-header-padding-y` | dimension | `0.5rem` | Padding vertical do cabeçalho do order-list. |
| `orderList.header.fontWeight` | `--smz-order-list-header-font-weight` | fontWeight | `500` | Peso da fonte do cabeçalho do order-list. |
| `orderList.header.background` | `--smz-order-list-header-background` | color | `{color.surface.3}` | Fundo do cabeçalho do order-list. |
| `orderList.header.borderColor` | `--smz-order-list-header-border-color` | color | `{color.line.default}` | Divisor abaixo do cabeçalho do order-list. |
| `orderList.items.padding` | `--smz-order-list-items-padding` | dimension | `0.25rem` | Padding da área de itens do order-list. |
| `orderList.item.radius` | `--smz-order-list-item-radius` | dimension | `{radius.control}` | Raio do item do order-list. |
| `orderList.item.paddingX` | `--smz-order-list-item-padding-x` | dimension | `0.75rem` | Padding horizontal do item do order-list. |
| `orderList.item.paddingY` | `--smz-order-list-item-padding-y` | dimension | `0.5rem` | Padding vertical do item do order-list. |
| `orderList.item.hover.background` | `--smz-order-list-item-hover-background` | color | `{color.surface.3}` | Fundo do item do order-list sob o ponteiro. |
| `orderList.item.selected.background` | `--smz-order-list-item-selected-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo do item selecionado do order-list. |
| `orderList.item.selected.color` | `--smz-order-list-item-selected-color` | color | `{color.primary.default}` | Texto do item selecionado do order-list. |
| `orderList.item.focus.ringColor` | `--smz-order-list-item-focus-ring-color` | color | `{color.focus}` | Anel de foco do item do order-list. |
| `orderList.controls.gap` | `--smz-order-list-controls-gap` | dimension | `0.5rem` | Espaço entre os botões de ordem do order-list. |
| `orderList.button.height` | `--smz-order-list-button-height` | dimension | `2rem` | Altura do botão de ordem do order-list. |
| `orderList.button.width` | `--smz-order-list-button-width` | dimension | `2.5rem` | Largura do botão de ordem do order-list. |
| `orderList.button.radius` | `--smz-order-list-button-radius` | dimension | `{radius.control}` | Raio do botão de ordem do order-list. |
| `orderList.button.color` | `--smz-order-list-button-color` | color | `{color.fg.default}` | Seta do botão de ordem do order-list. |
| `orderList.button.borderColor` | `--smz-order-list-button-border-color` | color | `{color.line.strong}` | Borda do botão de ordem do order-list. |
| `orderList.button.hover.background` | `--smz-order-list-button-hover-background` | color | `{color.surface.3}` | Fundo do botão de ordem do order-list sob o ponteiro. |
| `orderList.button.focus.ringColor` | `--smz-order-list-button-focus-ring-color` | color | `{color.focus}` | Anel de foco do botão de ordem do order-list. |
| `orderList.button.disabled.opacity` | `--smz-order-list-button-disabled-opacity` | number | `0.4` | Opacidade do botão de ordem desabilitado do order-list. |

<a id="c-pick-list"></a>

### Componente `pickList`

Galeria: `pick-list`. Tokens: 33.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `pickList.gap` | `--smz-pick-list-gap` | dimension | `0.75rem` | Espaço entre as listas e os botões de transferência do pick-list. |
| `pickList.fontSize` | `--smz-pick-list-font-size` | dimension | `{text.md}` | Tamanho de fonte do pick-list. |
| `pickList.color` | `--smz-pick-list-color` | color | `{color.fg.default}` | Texto do pick-list. |
| `pickList.list.radius` | `--smz-pick-list-list-radius` | dimension | `{radius.control}` | Raio de cada lista do pick-list. |
| `pickList.list.background` | `--smz-pick-list-list-background` | color | `{color.surface.1}` | Fundo de cada lista do pick-list. |
| `pickList.list.borderColor` | `--smz-pick-list-list-border-color` | color | `{color.line.default}` | Borda de cada lista do pick-list. |
| `pickList.header.paddingX` | `--smz-pick-list-header-padding-x` | dimension | `0.75rem` | Padding horizontal do cabeçalho de lista do pick-list. |
| `pickList.header.paddingY` | `--smz-pick-list-header-padding-y` | dimension | `0.5rem` | Padding vertical do cabeçalho de lista do pick-list. |
| `pickList.header.fontWeight` | `--smz-pick-list-header-font-weight` | fontWeight | `500` | Peso da fonte do cabeçalho de lista do pick-list. |
| `pickList.header.background` | `--smz-pick-list-header-background` | color | `{color.surface.3}` | Fundo do cabeçalho de lista do pick-list. |
| `pickList.header.borderColor` | `--smz-pick-list-header-border-color` | color | `{color.line.default}` | Divisor abaixo do cabeçalho de lista do pick-list. |
| `pickList.filter.padding` | `--smz-pick-list-filter-padding` | dimension | `0.5rem` | Padding da área do filtro do pick-list. |
| `pickList.filter.borderColor` | `--smz-pick-list-filter-border-color` | color | `{color.line.default}` | Divisor abaixo do filtro do pick-list. |
| `pickList.filter.field.height` | `--smz-pick-list-filter-field-height` | dimension | `{control.height.sm}` | Altura do campo de filtro do pick-list. |
| `pickList.filter.field.radius` | `--smz-pick-list-filter-field-radius` | dimension | `{radius.control}` | Raio do campo de filtro do pick-list. |
| `pickList.filter.field.paddingX` | `--smz-pick-list-filter-field-padding-x` | dimension | `{control.paddingX.sm}` | Padding horizontal do campo de filtro do pick-list. |
| `pickList.filter.field.fontSize` | `--smz-pick-list-filter-field-font-size` | dimension | `{text.sm}` | Tamanho de fonte do campo de filtro do pick-list. |
| `pickList.filter.field.background` | `--smz-pick-list-filter-field-background` | color | `{color.surface.1}` | Fundo do campo de filtro do pick-list. |
| `pickList.filter.field.borderColor` | `--smz-pick-list-filter-field-border-color` | color | `{color.line.strong}` | Borda do campo de filtro do pick-list. |
| `pickList.filter.field.focus.ringColor` | `--smz-pick-list-filter-field-focus-ring-color` | color | `{color.focus}` | Anel de foco do campo de filtro do pick-list. |
| `pickList.items.padding` | `--smz-pick-list-items-padding` | dimension | `0.25rem` | Padding da área de itens de cada lista do pick-list. |
| `pickList.item.radius` | `--smz-pick-list-item-radius` | dimension | `{radius.control}` | Raio do item do pick-list. |
| `pickList.item.paddingX` | `--smz-pick-list-item-padding-x` | dimension | `0.75rem` | Padding horizontal do item do pick-list. |
| `pickList.item.paddingY` | `--smz-pick-list-item-padding-y` | dimension | `0.5rem` | Padding vertical do item do pick-list. |
| `pickList.item.hover.background` | `--smz-pick-list-item-hover-background` | color | `{color.surface.3}` | Fundo do item do pick-list sob o ponteiro. |
| `pickList.item.selected.background` | `--smz-pick-list-item-selected-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo do item selecionado do pick-list. |
| `pickList.item.selected.color` | `--smz-pick-list-item-selected-color` | color | `{color.primary.default}` | Texto do item selecionado do pick-list. |
| `pickList.controls.gap` | `--smz-pick-list-controls-gap` | dimension | `0.5rem` | Espaço entre os botões de transferência do pick-list. |
| `pickList.button.radius` | `--smz-pick-list-button-radius` | dimension | `{radius.control}` | Raio do botão de transferência do pick-list. |
| `pickList.button.color` | `--smz-pick-list-button-color` | color | `{color.fg.default}` | Seta do botão de transferência do pick-list. |
| `pickList.button.borderColor` | `--smz-pick-list-button-border-color` | color | `{color.line.strong}` | Borda do botão de transferência do pick-list. |
| `pickList.button.hover.background` | `--smz-pick-list-button-hover-background` | color | `{color.surface.3}` | Fundo do botão de transferência do pick-list sob o ponteiro. |
| `pickList.button.disabled.opacity` | `--smz-pick-list-button-disabled-opacity` | number | `0.4` | Opacidade do botão de transferência desabilitado do pick-list. |

<a id="c-popover"></a>

### Componente `popover`

Galeria: `popover`. Tokens: 7.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `popover.offset` | `--smz-popover-offset` | dimension | `8px` | Distância entre o gatilho e o painel do popover. |
| `popover.padding` | `--smz-popover-padding` | dimension | `0.75rem` | Padding do painel do popover. |
| `popover.radius` | `--smz-popover-radius` | dimension | `{radius.overlay}` | Raio do painel do popover. |
| `popover.background` | `--smz-popover-background` | color | `{color.surface.2}` | Fundo do painel do popover. |
| `popover.color` | `--smz-popover-color` | color | `{color.fg.default}` | Texto do painel do popover. |
| `popover.borderColor` | `--smz-popover-border-color` | color | `{color.line.default}` | Borda do painel do popover. |
| `popover.shadow` | `--smz-popover-shadow` | shadow | `{shadow.overlay}` | Sombra do painel do popover. |

<a id="c-progress-bar"></a>

### Componente `progressBar`

Galeria: `progress-bar`. Tokens: 8.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `progressBar.height` | `--smz-progress-bar-height` | dimension | `1.25rem` | Altura da barra de progresso. |
| `progressBar.track.radius` | `--smz-progress-bar-track-radius` | dimension | `{radius.pill}` | Raio do trilho da barra de progresso. |
| `progressBar.track.background` | `--smz-progress-bar-track-background` | color | `{color.surface.3}` | Fundo do trilho da barra de progresso. |
| `progressBar.value.radius` | `--smz-progress-bar-value-radius` | dimension | `{radius.pill}` | Raio da parte preenchida da barra de progresso. |
| `progressBar.value.background` | `--smz-progress-bar-value-background` | color | `{color.primary.default}` | Fundo da parte preenchida da barra de progresso. |
| `progressBar.value.color` | `--smz-progress-bar-value-color` | color | `{color.primary.contrast}` | Texto do percentual sobre a parte preenchida da barra de progresso. |
| `progressBar.value.fontSize` | `--smz-progress-bar-value-font-size` | dimension | `{text.xs}` | Tamanho de fonte do percentual da barra de progresso. |
| `progressBar.value.duration` | `--smz-progress-bar-value-duration` | duration | `{duration.default}` | Duração da transição de largura da parte preenchida da barra de progresso. |

<a id="c-progress-spinner"></a>

### Componente `progressSpinner`

Galeria: `progress-spinner`. Tokens: 1.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `progressSpinner.color` | `--smz-progress-spinner-color` | color | `{color.primary.default}` | Cor do traço do indicador de carregamento circular. |

<a id="c-radio-button"></a>

### Componente `radioButton`

Galeria: `radio-button`. Tokens: 17.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `radioButton.gap` | `--smz-radio-button-gap` | dimension | `0.5rem` | Espaço entre o círculo do radio e o rótulo. |
| `radioButton.color` | `--smz-radio-button-color` | color | `{color.fg.default}` | Texto do rótulo do radio. |
| `radioButton.fontSize` | `--smz-radio-button-font-size` | dimension | `{text.md}` | Tamanho de fonte do rótulo do radio. |
| `radioButton.focus.ringColor` | `--smz-radio-button-focus-ring-color` | color | `{color.focus}` | Cor do anel de foco do círculo do radio. |
| `radioButton.disabled.opacity` | `--smz-radio-button-disabled-opacity` | number | `{opacity.disabled}` | Opacidade do radio desabilitado. |
| `radioButton.box.size` | `--smz-radio-button-box-size` | dimension | `1.25rem` | Largura e altura do círculo do radio. |
| `radioButton.box.radius` | `--smz-radio-button-box-radius` | dimension | `{radius.pill}` | Raio do círculo do radio. |
| `radioButton.box.background` | `--smz-radio-button-box-background` | color | `{color.surface.1}` | Fundo do círculo do radio desmarcado. |
| `radioButton.box.borderColor` | `--smz-radio-button-box-border-color` | color | `{color.line.strong}` | Borda do círculo do radio desmarcado. |
| `radioButton.box.borderWidth` | `--smz-radio-button-box-border-width` | dimension | `1px` | Espessura da borda do círculo do radio. |
| `radioButton.box.duration` | `--smz-radio-button-box-duration` | duration | `{duration.default}` | Duração da transição de cor do círculo do radio. |
| `radioButton.box.checked.background` | `--smz-radio-button-box-checked-background` | color | `transparent` | Fundo do círculo do radio selecionado (atrás do ponto). Transparente por padrão. |
| `radioButton.box.checked.borderColor` | `--smz-radio-button-box-checked-border-color` | color | `{color.primary.default}` | Borda do círculo do radio selecionado. |
| `radioButton.box.invalid.borderColor` | `--smz-radio-button-box-invalid-border-color` | color | `{color.danger.default}` | Borda do círculo do radio quando o controle está inválido e sujo. |
| `radioButton.dot.size` | `--smz-radio-button-dot-size` | dimension | `0.625rem` | Largura e altura do ponto central do radio selecionado. |
| `radioButton.dot.radius` | `--smz-radio-button-dot-radius` | dimension | `{radius.pill}` | Raio do ponto central do radio selecionado. |
| `radioButton.dot.background` | `--smz-radio-button-dot-background` | color | `{color.primary.default}` | Cor do ponto central do radio selecionado. |

<a id="c-select"></a>

### Componente `select`

Galeria: `select`. Tokens: 40.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `select.trigger.height` | `--smz-select-trigger-height` | dimension | `{input.md.height}` | Altura do campo do select. |
| `select.trigger.gap` | `--smz-select-trigger-gap` | dimension | `0.5rem` | Espaço entre o valor, o botão de limpar e a seta do select. |
| `select.trigger.radius` | `--smz-select-trigger-radius` | dimension | `{input.radius}` | Raio do campo do select. |
| `select.trigger.paddingX` | `--smz-select-trigger-padding-x` | dimension | `{input.md.paddingX}` | Padding horizontal do campo do select. |
| `select.trigger.fontSize` | `--smz-select-trigger-font-size` | dimension | `{input.md.fontSize}` | Tamanho de fonte do campo do select. |
| `select.trigger.background` | `--smz-select-trigger-background` | color | `{input.background}` | Fundo do campo do select. |
| `select.trigger.color` | `--smz-select-trigger-color` | color | `{input.color}` | Texto do valor selecionado no campo do select. |
| `select.trigger.borderColor` | `--smz-select-trigger-border-color` | color | `{input.borderColor}` | Borda do campo do select. |
| `select.trigger.duration` | `--smz-select-trigger-duration` | duration | `{input.duration}` | Duração da transição de cor do campo do select. |
| `select.trigger.focus.borderColor` | `--smz-select-trigger-focus-border-color` | color | `{input.focus.borderColor}` | Borda do campo do select em foco. |
| `select.trigger.focus.ringColor` | `--smz-select-trigger-focus-ring-color` | color | `{input.focus.ringColor}` | Anel de foco do campo do select. |
| `select.trigger.invalid.borderColor` | `--smz-select-trigger-invalid-border-color` | color | `{input.invalid.borderColor}` | Borda do campo do select quando o controle está inválido e sujo. |
| `select.trigger.disabled.opacity` | `--smz-select-trigger-disabled-opacity` | number | `{input.disabled.opacity}` | Opacidade do campo do select desabilitado. |
| `select.trigger.disabled.background` | `--smz-select-trigger-disabled-background` | color | `{select.trigger.background}` | Fundo do campo do select desabilitado. |
| `select.trigger.disabled.color` | `--smz-select-trigger-disabled-color` | color | `{select.trigger.color}` | Texto do campo do select desabilitado. |
| `select.trigger.disabled.borderColor` | `--smz-select-trigger-disabled-border-color` | color | `{select.trigger.borderColor}` | Borda do campo do select desabilitado. |
| `select.placeholder.color` | `--smz-select-placeholder-color` | color | `{input.placeholder.color}` | Texto do placeholder do select. |
| `select.clear.radius` | `--smz-select-clear-radius` | dimension | `{radius.pill}` | Raio do botão de limpar do select. |
| `select.clear.color` | `--smz-select-clear-color` | color | `{color.fg.muted}` | Ícone do botão de limpar do select. |
| `select.clear.hover.background` | `--smz-select-clear-hover-background` | color | `{color.surface.3}` | Fundo do botão de limpar do select sob o ponteiro. |
| `select.chevron.color` | `--smz-select-chevron-color` | color | `{color.fg.muted}` | Seta do campo do select. |
| `select.panel.offset` | `--smz-select-panel-offset` | dimension | `4px` | Distância entre o campo e o painel do select. |
| `select.panel.maxHeight` | `--smz-select-panel-max-height` | dimension | `18rem` | Altura máxima do painel do select. |
| `select.panel.radius` | `--smz-select-panel-radius` | dimension | `{radius.overlay}` | Raio do painel do select. |
| `select.panel.fontSize` | `--smz-select-panel-font-size` | dimension | `{text.md}` | Tamanho de fonte do painel do select. |
| `select.panel.background` | `--smz-select-panel-background` | color | `{color.surface.2}` | Fundo do painel do select. |
| `select.panel.color` | `--smz-select-panel-color` | color | `{color.fg.default}` | Texto do painel do select. |
| `select.panel.borderColor` | `--smz-select-panel-border-color` | color | `{color.line.default}` | Borda do painel do select. |
| `select.panel.shadow` | `--smz-select-panel-shadow` | shadow | `{shadow.overlay}` | Sombra do painel do select. |
| `select.filter.padding` | `--smz-select-filter-padding` | dimension | `0.5rem` | Padding da área do filtro no painel do select. |
| `select.filter.borderColor` | `--smz-select-filter-border-color` | color | `{color.line.default}` | Divisor entre o filtro e a lista do select. |
| `select.list.padding` | `--smz-select-list-padding` | dimension | `0.25rem` | Padding da lista de opções do select. |
| `select.option.radius` | `--smz-select-option-radius` | dimension | `{radius.control}` | Raio da opção do select. |
| `select.option.paddingX` | `--smz-select-option-padding-x` | dimension | `0.75rem` | Padding horizontal da opção do select. |
| `select.option.paddingY` | `--smz-select-option-padding-y` | dimension | `0.5rem` | Padding vertical da opção do select. |
| `select.option.hover.background` | `--smz-select-option-hover-background` | color | `{color.surface.3}` | Fundo da opção do select sob o ponteiro ou ativa pelo teclado. |
| `select.option.selected.background` | `--smz-select-option-selected-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo da opção selecionada do select. |
| `select.option.selected.color` | `--smz-select-option-selected-color` | color | `{color.primary.default}` | Texto da opção selecionada do select. |
| `select.option.disabled.opacity` | `--smz-select-option-disabled-opacity` | number | `{opacity.disabled}` | Opacidade da opção desabilitada do select. |
| `select.empty.color` | `--smz-select-empty-color` | color | `{color.fg.muted}` | Texto da mensagem de lista vazia do select. |

<a id="c-select-button"></a>

### Componente `selectButton`

Galeria: `select-button`. Tokens: 24.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `selectButton.background` | `--smz-select-button-background` | color | `{color.surface.3}` | Fundo do grupo de botões de seleção. |
| `selectButton.radius` | `--smz-select-button-radius` | dimension | `{radius.control}` | Raio do grupo de botões de seleção. |
| `selectButton.padding` | `--smz-select-button-padding` | dimension | `0.25rem` | Padding do grupo de botões de seleção, em volta das opções. |
| `selectButton.gap` | `--smz-select-button-gap` | dimension | `0.25rem` | Espaço entre as opções do grupo de botões de seleção. |
| `selectButton.sm.height` | `--smz-select-button-sm-height` | dimension | `calc({control.height.sm} - 0.5rem)` | Altura da opção do grupo de botões de seleção pequeno. |
| `selectButton.sm.paddingX` | `--smz-select-button-sm-padding-x` | dimension | `{control.paddingX.md}` | Padding horizontal da opção do grupo de botões de seleção pequeno. |
| `selectButton.sm.fontSize` | `--smz-select-button-sm-font-size` | dimension | `{text.sm}` | Tamanho de fonte da opção do grupo de botões de seleção pequeno. |
| `selectButton.md.height` | `--smz-select-button-md-height` | dimension | `calc({control.height.md} - 0.5rem)` | Altura da opção do grupo de botões de seleção padrão. |
| `selectButton.md.paddingX` | `--smz-select-button-md-padding-x` | dimension | `{control.paddingX.md}` | Padding horizontal da opção do grupo de botões de seleção padrão. |
| `selectButton.md.fontSize` | `--smz-select-button-md-font-size` | dimension | `{text.md}` | Tamanho de fonte da opção do grupo de botões de seleção padrão. |
| `selectButton.lg.height` | `--smz-select-button-lg-height` | dimension | `calc({control.height.lg} - 0.5rem)` | Altura da opção do grupo de botões de seleção grande. |
| `selectButton.lg.paddingX` | `--smz-select-button-lg-padding-x` | dimension | `{control.paddingX.md}` | Padding horizontal da opção do grupo de botões de seleção grande. |
| `selectButton.lg.fontSize` | `--smz-select-button-lg-font-size` | dimension | `{text.lg}` | Tamanho de fonte da opção do grupo de botões de seleção grande. |
| `selectButton.option.color` | `--smz-select-button-option-color` | color | `{color.fg.muted}` | Texto e ícone da opção não selecionada. |
| `selectButton.option.radius` | `--smz-select-button-option-radius` | dimension | `{radius.control}` | Raio da opção do grupo de botões de seleção. |
| `selectButton.option.gap` | `--smz-select-button-option-gap` | dimension | `0.5rem` | Espaço entre o ícone e o rótulo da opção. |
| `selectButton.option.fontWeight` | `--smz-select-button-option-font-weight` | fontWeight | `500` | Peso da fonte da opção do grupo de botões de seleção. |
| `selectButton.option.duration` | `--smz-select-button-option-duration` | duration | `{duration.default}` | Duração da transição de cor da opção. |
| `selectButton.option.hover.color` | `--smz-select-button-option-hover-color` | color | `{color.fg.default}` | Texto e ícone da opção não selecionada sob o ponteiro. |
| `selectButton.option.selected.background` | `--smz-select-button-option-selected-background` | color | `{color.surface.1}` | Fundo da opção selecionada. |
| `selectButton.option.selected.color` | `--smz-select-button-option-selected-color` | color | `{color.fg.default}` | Texto e ícone da opção selecionada. |
| `selectButton.option.selected.shadow` | `--smz-select-button-option-selected-shadow` | shadow | `{shadow.card}` | Sombra da opção selecionada. |
| `selectButton.option.focus.ringColor` | `--smz-select-button-option-focus-ring-color` | color | `{color.focus}` | Cor do anel de foco da opção. |
| `selectButton.option.disabled.opacity` | `--smz-select-button-option-disabled-opacity` | number | `{opacity.disabled}` | Opacidade da opção desabilitada. |

<a id="c-skeleton"></a>

### Componente `skeleton`

Galeria: `skeleton`. Tokens: 3.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `skeleton.background` | `--smz-skeleton-background` | color | `{color.surface.3}` | Fundo do skeleton. |
| `skeleton.radius` | `--smz-skeleton-radius` | dimension | `{radius.control}` | Raio do skeleton retangular. |
| `skeleton.circle.radius` | `--smz-skeleton-circle-radius` | dimension | `{radius.pill}` | Raio do skeleton circular (`shape="circle"`). |

<a id="c-splitter"></a>

### Componente `splitter`

Galeria: `splitter`. Tokens: 10.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `splitter.radius` | `--smz-splitter-radius` | dimension | `{radius.control}` | Raio do divisor redimensionável. |
| `splitter.fontSize` | `--smz-splitter-font-size` | dimension | `{text.md}` | Tamanho de fonte do divisor redimensionável. |
| `splitter.background` | `--smz-splitter-background` | color | `{color.surface.1}` | Fundo dos painéis do divisor redimensionável. |
| `splitter.color` | `--smz-splitter-color` | color | `{color.fg.default}` | Texto do divisor redimensionável. |
| `splitter.borderColor` | `--smz-splitter-border-color` | color | `{color.line.default}` | Borda do divisor redimensionável. |
| `splitter.gutter.size` | `--smz-splitter-gutter-size` | dimension | `0.25rem` | Espessura da barra de arrasto entre os painéis do divisor. |
| `splitter.gutter.background` | `--smz-splitter-gutter-background` | color | `{color.line.default}` | Cor da barra de arrasto do divisor. |
| `splitter.gutter.duration` | `--smz-splitter-gutter-duration` | duration | `{duration.default}` | Duração da transição de cor da barra de arrasto do divisor. |
| `splitter.gutter.hover.background` | `--smz-splitter-gutter-hover-background` | color | `{color.primary.default}` | Cor da barra de arrasto do divisor sob o ponteiro. |
| `splitter.gutter.focus.background` | `--smz-splitter-gutter-focus-background` | color | `{color.primary.default}` | Cor da barra de arrasto do divisor em foco. |

<a id="c-svg"></a>

### Componente `svg`

Galeria: `smz-svg`. Tokens: 3.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `svg.tooltip.icon.color` | `--smz-svg-tooltip-icon-color` | color | `#bfdbfe` | Cor do ícone da dica de um elemento do desenho. |
| `svg.tooltip.icon.fontSize` | `--smz-svg-tooltip-icon-font-size` | dimension | `1.5rem` | Tamanho do ícone da dica de um elemento do desenho. |
| `svg.tooltip.icon.lineHeight` | `--smz-svg-tooltip-icon-line-height` | dimension | `2rem` | Altura de linha do ícone da dica de um elemento do desenho. |

<a id="c-table"></a>

### Componente `table`

Galeria: `smz-tables`. Tokens: 80.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `table.background` | `--smz-table-background` | color | `{color.surface.1}` | Fundo da tabela. |
| `table.color` | `--smz-table-color` | color | `{color.fg.default}` | Texto da tabela. |
| `table.fontSize` | `--smz-table-font-size` | dimension | `{text.md}` | Tamanho de fonte da tabela. |
| `table.caption.paddingX` | `--smz-table-caption-padding-x` | dimension | `1rem` | Padding horizontal do caption (faixa do título e das ações) e do rodapé de resumo da tabela. |
| `table.caption.paddingY` | `--smz-table-caption-padding-y` | dimension | `0.75rem` | Padding vertical do caption e do rodapé de resumo da tabela. |
| `table.caption.fontSize` | `--smz-table-caption-font-size` | dimension | `{table.fontSize}` | Tamanho de fonte do caption (título) e do rodapé de resumo da tabela. |
| `table.caption.fontWeight` | `--smz-table-caption-font-weight` | fontWeight | `400` | Peso de fonte do caption (título) e do rodapé de resumo da tabela. |
| `table.caption.background` | `--smz-table-caption-background` | color | `{color.surface.1}` | Fundo do caption e do rodapé de resumo da tabela. |
| `table.caption.color` | `--smz-table-caption-color` | color | `{color.fg.default}` | Texto do caption (título) e do rodapé de resumo da tabela. |
| `table.caption.borderColor` | `--smz-table-caption-border-color` | color | `{color.line.default}` | Divisor entre o caption (ou o rodapé de resumo) e a tabela. |
| `table.header.paddingX` | `--smz-table-header-padding-x` | dimension | `1rem` | Padding horizontal da célula de cabeçalho e da célula de rodapé da tabela. |
| `table.header.paddingY` | `--smz-table-header-padding-y` | dimension | `0.75rem` | Padding vertical da célula de cabeçalho e da célula de rodapé da tabela. |
| `table.header.fontWeight` | `--smz-table-header-font-weight` | fontWeight | `600` | Peso da fonte da célula de cabeçalho e da célula de rodapé da tabela. |
| `table.header.background` | `--smz-table-header-background` | color | `{color.surface.1}` | Fundo do cabeçalho da tabela. |
| `table.header.color` | `--smz-table-header-color` | color | `{color.fg.default}` | Texto do cabeçalho da tabela. |
| `table.header.borderColor` | `--smz-table-header-border-color` | color | `{color.line.default}` | Divisor abaixo do cabeçalho da tabela. |
| `table.header.hover.background` | `--smz-table-header-hover-background` | color | `{color.surface.3}` | Fundo do cabeçalho de coluna ordenável sob o ponteiro. |
| `table.header.focus.outlineColor` | `--smz-table-header-focus-outline-color` | color | `{color.focus}` | Contorno de foco do cabeçalho de coluna ordenável. |
| `table.header.sorted.background` | `--smz-table-header-sorted-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo do cabeçalho da coluna que ordena a tabela. |
| `table.header.sorted.color` | `--smz-table-header-sorted-color` | color | `{color.primary.default}` | Texto do cabeçalho da coluna que ordena a tabela. |
| `table.row.background` | `--smz-table-row-background` | color | `{color.surface.1}` | Fundo da linha da tabela. |
| `table.row.color` | `--smz-table-row-color` | color | `{color.fg.default}` | Texto da linha da tabela. |
| `table.row.odd.background` | `--smz-table-row-odd-background` | color | `{table.row.background}` | Fundo da linha ímpar da tabela listrada. |
| `table.row.even.background` | `--smz-table-row-even-background` | color | `color-mix(in srgb, {color.surface.3} 50%, transparent)` | Fundo da linha par da tabela listrada. |
| `table.row.hover.background` | `--smz-table-row-hover-background` | color | `{color.surface.3}` | Fundo da linha da tabela sob o ponteiro. |
| `table.row.selected.background` | `--smz-table-row-selected-background` | color | `color-mix(in srgb, {color.primary.default} 12%, transparent)` | Fundo da linha selecionada da tabela. |
| `table.row.selected.color` | `--smz-table-row-selected-color` | color | `{color.fg.default}` | Texto da linha selecionada da tabela. |
| `table.cell.paddingX` | `--smz-table-cell-padding-x` | dimension | `1rem` | Padding horizontal da célula da tabela. |
| `table.cell.paddingY` | `--smz-table-cell-padding-y` | dimension | `0.75rem` | Padding vertical da célula da tabela. |
| `table.cell.borderColor` | `--smz-table-cell-border-color` | color | `{color.line.default}` | Divisor abaixo de cada linha da tabela. |
| `table.footer.fontWeight` | `--smz-table-footer-font-weight` | fontWeight | `700` | Peso da fonte do valor da célula de rodapé (subtotal) da tabela. |
| `table.footer.background` | `--smz-table-footer-background` | color | `{color.surface.1}` | Fundo do rodapé de colunas da tabela. |
| `table.footer.color` | `--smz-table-footer-color` | color | `{color.fg.default}` | Texto do rodapé de colunas da tabela. |
| `table.footer.borderColor` | `--smz-table-footer-border-color` | color | `{color.line.default}` | Divisor acima do rodapé de colunas da tabela. |
| `table.gridlines.borderColor` | `--smz-table-gridlines-border-color` | color | `{color.line.default}` | Linhas de grade da tabela (estilo com grade). |
| `table.sm.padding` | `--smz-table-sm-padding` | dimension | `0.5rem` | Padding das células (cabeçalho, corpo e rodapé) da tabela pequena e extra pequena. |
| `table.xs.fontSize` | `--smz-table-xs-font-size` | dimension | `0.8rem` | Tamanho de fonte do caption, do cabeçalho, das células e dos rodapés da tabela extra pequena. |
| `table.lg.paddingX` | `--smz-table-lg-padding-x` | dimension | `1.25rem` | Padding horizontal das células (cabeçalho, corpo e rodapé) da tabela grande. |
| `table.lg.paddingY` | `--smz-table-lg-padding-y` | dimension | `1.1rem` | Padding vertical das células (cabeçalho, corpo e rodapé) da tabela grande. |
| `table.loading.background` | `--smz-table-loading-background` | color | `color-mix(in srgb, {color.surface.1} 60%, transparent)` | Véu sobre a tabela em carregamento. |
| `table.loading.color` | `--smz-table-loading-color` | color | `{color.primary.default}` | Ícone de carregamento da tabela. |
| `table.checkbox.size` | `--smz-table-checkbox-size` | dimension | `1.25rem` | Lado da caixa de seleção de linha (checkbox e radio) da tabela. |
| `table.checkbox.radius` | `--smz-table-checkbox-radius` | dimension | `0.3rem` | Raio do checkbox de seleção de linha da tabela. |
| `table.checkbox.background` | `--smz-table-checkbox-background` | color | `{color.surface.1}` | Fundo da caixa de seleção de linha desmarcada da tabela. |
| `table.checkbox.borderColor` | `--smz-table-checkbox-border-color` | color | `{color.line.strong}` | Borda da caixa de seleção de linha desmarcada da tabela. |
| `table.checkbox.icon.fontSize` | `--smz-table-checkbox-icon-font-size` | dimension | `0.7rem` | Tamanho do ícone do checkbox de seleção de linha da tabela. |
| `table.checkbox.checked.background` | `--smz-table-checkbox-checked-background` | color | `{color.primary.default}` | Fundo da caixa de seleção de linha marcada da tabela. |
| `table.checkbox.checked.borderColor` | `--smz-table-checkbox-checked-border-color` | color | `{color.primary.default}` | Borda da caixa de seleção de linha marcada da tabela. |
| `table.checkbox.checked.color` | `--smz-table-checkbox-checked-color` | color | `{color.primary.contrast}` | Ícone do checkbox e ponto do radio de seleção de linha marcados. |
| `table.checkbox.focus.ringColor` | `--smz-table-checkbox-focus-ring-color` | color | `color-mix(in srgb, {color.focus} 45%, transparent)` | Anel de foco da caixa de seleção de linha da tabela. |
| `table.checkbox.disabled.opacity` | `--smz-table-checkbox-disabled-opacity` | number | `{opacity.disabled}` | Opacidade da caixa de seleção de linha não selecionável. |
| `table.radio.radius` | `--smz-table-radio-radius` | dimension | `{radius.pill}` | Raio do radio de seleção de linha da tabela. |
| `table.radio.icon.size` | `--smz-table-radio-icon-size` | dimension | `0.5rem` | Diâmetro do ponto do radio de seleção de linha marcado. |
| `table.filter.button.size` | `--smz-table-filter-button-size` | dimension | `2rem` | Lado dos botões de filtro de coluna (abrir e limpar) da tabela. |
| `table.filter.button.radius` | `--smz-table-filter-button-radius` | dimension | `{radius.pill}` | Raio dos botões de filtro de coluna da tabela. |
| `table.filter.button.color` | `--smz-table-filter-button-color` | color | `{color.fg.muted}` | Ícone dos botões de filtro de coluna da tabela. |
| `table.filter.button.hover.background` | `--smz-table-filter-button-hover-background` | color | `{color.surface.3}` | Fundo do botão de filtro de coluna sob o ponteiro. |
| `table.filter.button.hover.color` | `--smz-table-filter-button-hover-color` | color | `{color.fg.default}` | Ícone do botão de filtro de coluna sob o ponteiro. |
| `table.filter.panel.minWidth` | `--smz-table-filter-panel-min-width` | dimension | `14rem` | Largura mínima do painel de filtro de coluna da tabela. |
| `table.filter.panel.padding` | `--smz-table-filter-panel-padding` | dimension | `0.5rem` | Padding do painel de filtro de coluna da tabela. |
| `table.filter.panel.radius` | `--smz-table-filter-panel-radius` | dimension | `{radius.overlay}` | Raio do painel de filtro de coluna da tabela. |
| `table.filter.panel.fontSize` | `--smz-table-filter-panel-font-size` | dimension | `{text.md}` | Tamanho de fonte do painel de filtro de coluna da tabela. |
| `table.filter.panel.background` | `--smz-table-filter-panel-background` | color | `{color.surface.2}` | Fundo do painel de filtro de coluna da tabela. |
| `table.filter.panel.color` | `--smz-table-filter-panel-color` | color | `{color.fg.default}` | Texto do painel de filtro de coluna da tabela. |
| `table.filter.panel.borderColor` | `--smz-table-filter-panel-border-color` | color | `{color.line.default}` | Borda do painel de filtro de coluna e divisor acima dos seus botões. |
| `table.filter.panel.shadow` | `--smz-table-filter-panel-shadow` | shadow | `{shadow.overlay}` | Sombra do painel de filtro de coluna da tabela. |
| `table.paginator.background` | `--smz-table-paginator-background` | color | `transparent` | Fundo do paginador da tabela. Transparente por padrão: mostra o fundo atrás da tabela. |
| `table.paginator.borderColor` | `--smz-table-paginator-border-color` | color | `{color.line.default}` | Cor da linha sob o paginador da tabela (aparece com `table.paginator.borderWidth`). |
| `table.paginator.borderWidth` | `--smz-table-paginator-border-width` | dimension | `0` | Espessura da linha sob o paginador da tabela. Sem linha por padrão. |
| `table.paginator.paddingX` | `--smz-table-paginator-padding-x` | dimension | `0` | Padding horizontal do paginador da tabela. |
| `table.paginator.paddingY` | `--smz-table-paginator-padding-y` | dimension | `0.5rem` | Padding vertical do paginador da tabela. |
| `table.paginator.color` | `--smz-table-paginator-color` | color | `{color.fg.default}` | Texto do paginador da tabela. |
| `table.paginator.page.current.background` | `--smz-table-paginator-page-current-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo do botão da página atual no paginador da tabela. |
| `table.paginator.page.current.color` | `--smz-table-paginator-page-current-color` | color | `{color.primary.default}` | Texto do botão da página atual no paginador da tabela. |
| `table.paginator.page.current.fontWeight` | `--smz-table-paginator-page-current-font-weight` | fontWeight | `500` | Peso da fonte do botão da página atual no paginador da tabela. |
| `table.rowMenu.height` | `--smz-table-row-menu-height` | dimension | `{button.sm.height}` | Altura do botão "…" do menu de linha nos tamanhos `small` e `extra-small` da tabela. |
| `table.rowMenu.color` | `--smz-table-row-menu-color` | color | `{color.fg.default}` | Ícone do botão "…" do menu de linha nos tamanhos `small` e `extra-small` da tabela. |
| `table.newTag.radius` | `--smz-table-new-tag-radius` | dimension | `0.25rem` | Raio da etiqueta de item novo na coluna de expansão da tabela. |
| `table.newTag.background` | `--smz-table-new-tag-background` | color | `#22d3ee` | Fundo da etiqueta de item novo na coluna de expansão da tabela. |
| `table.newTag.color` | `--smz-table-new-tag-color` | color | `#ffffff` | Texto da etiqueta de item novo na coluna de expansão da tabela. |

<a id="c-tabs"></a>

### Componente `tabs`

Galeria: `tabs`. Tokens: 21.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `tabs.color` | `--smz-tabs-color` | color | `{color.fg.default}` | Texto das abas e dos seus painéis. |
| `tabs.list.borderColor` | `--smz-tabs-list-border-color` | color | `{color.line.default}` | Linha abaixo da lista de abas. |
| `tabs.list.background` | `--smz-tabs-list-background` | color | `transparent` | Fundo da lista de abas. |
| `tabs.tab.gap` | `--smz-tabs-tab-gap` | dimension | `0.5rem` | Espaço entre o ícone e o rótulo da aba. |
| `tabs.tab.paddingX` | `--smz-tabs-tab-padding-x` | dimension | `1rem` | Padding horizontal da aba. |
| `tabs.tab.paddingY` | `--smz-tabs-tab-padding-y` | dimension | `0.75rem` | Padding vertical da aba. |
| `tabs.tab.fontSize` | `--smz-tabs-tab-font-size` | dimension | `{text.md}` | Tamanho de fonte da aba. |
| `tabs.tab.fontWeight` | `--smz-tabs-tab-font-weight` | fontWeight | `500` | Peso da fonte da aba. |
| `tabs.tab.color` | `--smz-tabs-tab-color` | color | `{color.fg.muted}` | Texto da aba inativa. |
| `tabs.tab.borderColor` | `--smz-tabs-tab-border-color` | color | `transparent` | Linha sob a aba inativa. |
| `tabs.tab.borderWidth` | `--smz-tabs-tab-border-width` | dimension | `2px` | Espessura da linha sob a aba (a barra da aba ativa). |
| `tabs.tab.background` | `--smz-tabs-tab-background` | color | `transparent` | Fundo da aba inativa. |
| `tabs.tab.duration` | `--smz-tabs-tab-duration` | duration | `{duration.default}` | Duração da transição de cor da aba. |
| `tabs.tab.hover.color` | `--smz-tabs-tab-hover-color` | color | `{color.fg.default}` | Texto da aba inativa sob o ponteiro. |
| `tabs.tab.hover.background` | `--smz-tabs-tab-hover-background` | color | `transparent` | Fundo da aba inativa sob o ponteiro. |
| `tabs.tab.active.color` | `--smz-tabs-tab-active-color` | color | `{color.primary.default}` | Texto da aba ativa. |
| `tabs.tab.active.borderColor` | `--smz-tabs-tab-active-border-color` | color | `{color.primary.default}` | Linha sob a aba ativa. |
| `tabs.tab.active.background` | `--smz-tabs-tab-active-background` | color | `transparent` | Fundo da aba ativa. |
| `tabs.tab.focus.ringColor` | `--smz-tabs-tab-focus-ring-color` | color | `{color.focus}` | Anel de foco da aba. |
| `tabs.tab.disabled.opacity` | `--smz-tabs-tab-disabled-opacity` | number | `{opacity.disabled}` | Opacidade da aba desabilitada. |
| `tabs.panels.padding` | `--smz-tabs-panels-padding` | dimension | `1rem` | Espaço entre a lista de abas e o conteúdo do painel. |

<a id="c-tag"></a>

### Componente `tag`

Galeria: `tag`. Tokens: 17.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `tag.gap` | `--smz-tag-gap` | dimension | `0.25rem` | Espaço entre o ícone e o texto da tag. |
| `tag.paddingX` | `--smz-tag-padding-x` | dimension | `0.5rem` | Padding horizontal da tag. |
| `tag.paddingY` | `--smz-tag-padding-y` | dimension | `0.125rem` | Padding vertical da tag. |
| `tag.radius` | `--smz-tag-radius` | dimension | `{radius.control}` | Raio da tag. |
| `tag.rounded.radius` | `--smz-tag-rounded-radius` | dimension | `{radius.pill}` | Raio da tag arredondada (`rounded`). |
| `tag.fontSize` | `--smz-tag-font-size` | dimension | `{text.xs}` | Tamanho de fonte da tag. |
| `tag.fontWeight` | `--smz-tag-font-weight` | fontWeight | `500` | Peso da fonte da tag. |
| `tag.primary.background` | `--smz-tag-primary-background` | color | `{color.primary.default}` | Fundo da tag primário. |
| `tag.primary.color` | `--smz-tag-primary-color` | color | `{color.primary.contrast}` | Texto e ícone da tag primário. |
| `tag.secondary.background` | `--smz-tag-secondary-background` | color | `{color.surface.3}` | Fundo da tag secundário. |
| `tag.secondary.color` | `--smz-tag-secondary-color` | color | `{color.fg.default}` | Texto e ícone da tag secundário. |
| `tag.danger.background` | `--smz-tag-danger-background` | color | `{color.danger.default}` | Fundo da tag de perigo. |
| `tag.danger.color` | `--smz-tag-danger-color` | color | `{color.danger.contrast}` | Texto e ícone da tag de perigo. |
| `tag.success.background` | `--smz-tag-success-background` | color | `{color.success.default}` | Fundo da tag de sucesso. |
| `tag.success.color` | `--smz-tag-success-color` | color | `{color.success.contrast}` | Texto e ícone da tag de sucesso. |
| `tag.warning.background` | `--smz-tag-warning-background` | color | `{color.warning.default}` | Fundo da tag de alerta. |
| `tag.warning.color` | `--smz-tag-warning-color` | color | `{color.warning.contrast}` | Texto e ícone da tag de alerta. |

<a id="c-theme-editor"></a>

### Componente `themeEditor`

Galeria: `smz-theme-editor`. Tokens: 99.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `themeEditor.zIndex` | `--smz-theme-editor-z-index` | number | `900` | Camada (z-index) do painel do editor de tema, abaixo dos overlays do kit. |
| `themeEditor.width` | `--smz-theme-editor-width` | dimension | `26.875rem` | Largura do painel do editor de tema ancorado à direita. |
| `themeEditor.background` | `--smz-theme-editor-background` | color | `{color.surface.1}` | Fundo do painel do editor de tema. |
| `themeEditor.color` | `--smz-theme-editor-color` | color | `{color.fg.default}` | Texto do painel do editor de tema. |
| `themeEditor.borderColor` | `--smz-theme-editor-border-color` | color | `{color.line.strong}` | Borda entre o painel do editor de tema e o app. |
| `themeEditor.sheet.height` | `--smz-theme-editor-sheet-height` | dimension | `66vh` | Altura do painel do editor de tema quando vira folha inferior (tela estreita). |
| `themeEditor.sheet.shadow` | `--smz-theme-editor-sheet-shadow` | shadow | `{shadow.overlay}` | Sombra do painel do editor de tema como folha inferior, sobre o app. |
| `themeEditor.header.paddingX` | `--smz-theme-editor-header-padding-x` | dimension | `0.875rem` | Espaço horizontal interno do cabeçalho do editor de tema. |
| `themeEditor.header.paddingY` | `--smz-theme-editor-header-padding-y` | dimension | `0.625rem` | Espaço vertical interno do cabeçalho do editor de tema. |
| `themeEditor.header.gap` | `--smz-theme-editor-header-gap` | dimension | `0.375rem` | Espaço entre o título, o estado do rascunho e as ações do cabeçalho do editor de tema. |
| `themeEditor.header.borderColor` | `--smz-theme-editor-header-border-color` | color | `{color.line.default}` | Linha sob o cabeçalho do editor de tema. |
| `themeEditor.title.fontSize` | `--smz-theme-editor-title-font-size` | dimension | `{text.lg}` | Tamanho da fonte do título do editor de tema. |
| `themeEditor.title.fontWeight` | `--smz-theme-editor-title-font-weight` | fontWeight | `600` | Peso da fonte do título do editor de tema. |
| `themeEditor.status.gap` | `--smz-theme-editor-status-gap` | dimension | `0.375rem` | Espaço entre o marcador e o texto do estado do rascunho. |
| `themeEditor.status.fontSize` | `--smz-theme-editor-status-font-size` | dimension | `{text.xs}` | Tamanho da fonte do estado do rascunho no cabeçalho do editor de tema. |
| `themeEditor.status.fontWeight` | `--smz-theme-editor-status-font-weight` | fontWeight | `500` | Peso da fonte do estado do rascunho. |
| `themeEditor.status.color` | `--smz-theme-editor-status-color` | color | `{color.fg.muted}` | Texto do estado do rascunho. |
| `themeEditor.statusDot.size` | `--smz-theme-editor-status-dot-size` | dimension | `0.5rem` | Diâmetro do marcador do estado do rascunho. |
| `themeEditor.statusDot.radius` | `--smz-theme-editor-status-dot-radius` | dimension | `{radius.pill}` | Raio do marcador do estado do rascunho. |
| `themeEditor.statusDot.background` | `--smz-theme-editor-status-dot-background` | color | `{color.fg.subtle}` | Marcador do estado do rascunho quando não há alterações. |
| `themeEditor.statusDot.draft.background` | `--smz-theme-editor-status-dot-draft-background` | color | `{color.warning.default}` | Marcador do estado do rascunho com alterações ainda não gravadas no arquivo de tema. |
| `themeEditor.statusDot.saved.background` | `--smz-theme-editor-status-dot-saved-background` | color | `{color.success.default}` | Marcador do estado do rascunho quando as alterações já foram gravadas no arquivo de tema. |
| `themeEditor.body.paddingX` | `--smz-theme-editor-body-padding-x` | dimension | `0.875rem` | Espaço horizontal interno do corpo (aba ativa) do editor de tema. |
| `themeEditor.body.paddingY` | `--smz-theme-editor-body-padding-y` | dimension | `0.75rem` | Espaço vertical interno do corpo do editor de tema. |
| `themeEditor.body.gap` | `--smz-theme-editor-body-gap` | dimension | `0.75rem` | Espaço entre os blocos do corpo do editor de tema. |
| `themeEditor.launcherBadge.background` | `--smz-theme-editor-launcher-badge-background` | color | `{color.warning.default}` | Fundo do selo DEV do botão que abre o editor de tema. |
| `themeEditor.launcherBadge.color` | `--smz-theme-editor-launcher-badge-color` | color | `{color.warning.contrast}` | Texto do selo DEV do botão que abre o editor de tema. |
| `themeEditor.launcherBadge.fontSize` | `--smz-theme-editor-launcher-badge-font-size` | dimension | `0.5625rem` | Tamanho da fonte do selo DEV do botão que abre o editor de tema. |
| `themeEditor.launcherBadge.fontWeight` | `--smz-theme-editor-launcher-badge-font-weight` | fontWeight | `700` | Peso da fonte do selo DEV do botão que abre o editor de tema. |
| `themeEditor.launcherBadge.radius` | `--smz-theme-editor-launcher-badge-radius` | dimension | `{radius.pill}` | Raio do selo DEV do botão que abre o editor de tema. |
| `themeEditor.launcherBadge.paddingX` | `--smz-theme-editor-launcher-badge-padding-x` | dimension | `0.25rem` | Espaço horizontal interno do selo DEV do botão que abre o editor de tema. |
| `themeEditor.tree.layer.borderColor` | `--smz-theme-editor-tree-layer-border-color` | color | `{color.line.default}` | Borda do bloco de cada camada (primitivos, semânticos, componentes) na árvore de tokens do editor de tema. |
| `themeEditor.tree.layer.radius` | `--smz-theme-editor-tree-layer-radius` | dimension | `{radius.control}` | Raio do bloco de cada camada na árvore de tokens do editor de tema. |
| `themeEditor.tree.layer.fontWeight` | `--smz-theme-editor-tree-layer-font-weight` | fontWeight | `600` | Peso da fonte do nome da camada na árvore de tokens do editor de tema. |
| `themeEditor.tree.node.radius` | `--smz-theme-editor-tree-node-radius` | dimension | `0.375rem` | Raio do cabeçalho de grupo e da linha de token na árvore do editor de tema. |
| `themeEditor.tree.node.hover.background` | `--smz-theme-editor-tree-node-hover-background` | color | `{color.surface.3}` | Fundo do cabeçalho de grupo sob o ponteiro na árvore de tokens do editor de tema. |
| `themeEditor.tree.branch.borderColor` | `--smz-theme-editor-tree-branch-border-color` | color | `{color.line.default}` | Linha-guia à esquerda dos filhos de um grupo aberto na árvore de tokens do editor de tema. |
| `themeEditor.tree.count.background` | `--smz-theme-editor-tree-count-background` | color | `{color.surface.3}` | Fundo do contador de tokens de um grupo na árvore do editor de tema. |
| `themeEditor.tree.count.color` | `--smz-theme-editor-tree-count-color` | color | `{color.fg.muted}` | Texto do contador de tokens de um grupo na árvore do editor de tema. |
| `themeEditor.tree.count.radius` | `--smz-theme-editor-tree-count-radius` | dimension | `0.5rem` | Raio do contador de tokens de um grupo na árvore do editor de tema. |
| `themeEditor.tree.changed.color` | `--smz-theme-editor-tree-changed-color` | color | `{color.warning.active}` | Texto do aviso "N alterados" de um grupo na árvore de tokens do editor de tema. |
| `themeEditor.tree.changed.fontWeight` | `--smz-theme-editor-tree-changed-font-weight` | fontWeight | `600` | Peso da fonte do aviso "N alterados" de um grupo na árvore de tokens do editor de tema. |
| `themeEditor.tree.row.hover.background` | `--smz-theme-editor-tree-row-hover-background` | color | `{color.surface.3}` | Fundo da linha de token sob o ponteiro na árvore do editor de tema. |
| `themeEditor.tree.row.selected.background` | `--smz-theme-editor-tree-row-selected-background` | color | `color-mix(in srgb, {color.primary.default} 9%, transparent)` | Fundo da linha do token selecionado (controle aberto) na árvore do editor de tema. |
| `themeEditor.tree.marker.size` | `--smz-theme-editor-tree-marker-size` | dimension | `0.5rem` | Diâmetro do marcador de token alterado na árvore do editor de tema. |
| `themeEditor.tree.marker.radius` | `--smz-theme-editor-tree-marker-radius` | dimension | `{radius.pill}` | Raio do marcador de token alterado na árvore do editor de tema. |
| `themeEditor.tree.marker.background` | `--smz-theme-editor-tree-marker-background` | color | `{color.warning.default}` | Cor do marcador de token alterado na árvore do editor de tema. |
| `themeEditor.search.mark.background` | `--smz-theme-editor-search-mark-background` | color | `color-mix(in srgb, {color.warning.default} 45%, transparent)` | Realce do trecho que casou com a busca de tokens do editor de tema. |
| `themeEditor.search.mark.radius` | `--smz-theme-editor-search-mark-radius` | dimension | `0.125rem` | Raio do realce do trecho que casou com a busca de tokens do editor de tema. |
| `themeEditor.search.summary.fontWeight` | `--smz-theme-editor-search-summary-font-weight` | fontWeight | `600` | Peso da fonte do resumo dos resultados da busca de tokens do editor de tema. |
| `themeEditor.control.background` | `--smz-theme-editor-control-background` | color | `{color.surface.0}` | Fundo do cartão de edição do token selecionado no editor de tema. |
| `themeEditor.control.borderColor` | `--smz-theme-editor-control-border-color` | color | `{color.line.strong}` | Borda do cartão de edição do token selecionado no editor de tema. |
| `themeEditor.control.radius` | `--smz-theme-editor-control-radius` | dimension | `{radius.control}` | Raio do cartão de edição do token selecionado no editor de tema. |
| `themeEditor.control.padding` | `--smz-theme-editor-control-padding` | dimension | `0.75rem` | Espaço interno do cartão de edição do token selecionado no editor de tema. |
| `themeEditor.control.gap` | `--smz-theme-editor-control-gap` | dimension | `0.625rem` | Espaço entre os blocos do cartão de edição do token selecionado no editor de tema. |
| `themeEditor.control.path.fontWeight` | `--smz-theme-editor-control-path-font-weight` | fontWeight | `600` | Peso da fonte do caminho do token no cartão de edição do editor de tema. |
| `themeEditor.control.preview.background` | `--smz-theme-editor-control-preview-background` | color | `{color.surface.1}` | Fundo da amostra (raio, borda, sombra, tipografia) nos controles do editor de tema. |
| `themeEditor.control.preview.borderColor` | `--smz-theme-editor-control-preview-border-color` | color | `{color.line.default}` | Borda da amostra de sombra e de tipografia nos controles do editor de tema. |
| `themeEditor.control.preview.radius` | `--smz-theme-editor-control-preview-radius` | dimension | `{radius.control}` | Raio da amostra de sombra e de tipografia nos controles do editor de tema. |
| `themeEditor.control.preview.accent.borderColor` | `--smz-theme-editor-control-preview-accent-border-color` | color | `{color.primary.default}` | Borda da amostra de raio e de largura de borda nos controles do editor de tema. |
| `themeEditor.control.track.background` | `--smz-theme-editor-control-track-background` | color | `{color.surface.3}` | Trilho da amostra de duração nos controles do editor de tema. |
| `themeEditor.control.track.radius` | `--smz-theme-editor-control-track-radius` | dimension | `{radius.pill}` | Raio do trilho e do marcador da amostra de duração nos controles do editor de tema. |
| `themeEditor.control.thumb.background` | `--smz-theme-editor-control-thumb-background` | color | `{color.primary.default}` | Marcador que percorre o trilho da amostra de duração nos controles do editor de tema. |
| `themeEditor.swatch.size` | `--smz-theme-editor-swatch-size` | dimension | `1.125rem` | Lado da amostra de valor na linha de token do editor de tema. |
| `themeEditor.swatch.radius` | `--smz-theme-editor-swatch-radius` | dimension | `0.25rem` | Raio da amostra de valor na linha de token do editor de tema. |
| `themeEditor.swatch.borderColor` | `--smz-theme-editor-swatch-border-color` | color | `{color.line.strong}` | Borda da amostra de valor na linha de token e da amostra grande de cor do editor de tema. |
| `themeEditor.swatch.large.height` | `--smz-theme-editor-swatch-large-height` | dimension | `2.75rem` | Altura da amostra grande de cor no controle de cor do editor de tema. |
| `themeEditor.swatch.large.radius` | `--smz-theme-editor-swatch-large-radius` | dimension | `{radius.control}` | Raio da amostra grande de cor no controle de cor do editor de tema. |
| `themeEditor.toolbar.background` | `--smz-theme-editor-toolbar-background` | color | `{color.surface.0}` | Fundo da barra de modo, densidade, escala e prévia do editor de tema. |
| `themeEditor.toolbar.borderColor` | `--smz-theme-editor-toolbar-border-color` | color | `{color.line.default}` | Linha sob a barra de modo, densidade, escala e prévia do editor de tema. |
| `themeEditor.toolbar.paddingX` | `--smz-theme-editor-toolbar-padding-x` | dimension | `0.875rem` | Espaço horizontal interno da barra do editor de tema. |
| `themeEditor.toolbar.paddingY` | `--smz-theme-editor-toolbar-padding-y` | dimension | `0.5rem` | Espaço vertical interno da barra do editor de tema. |
| `themeEditor.toolbar.gap` | `--smz-theme-editor-toolbar-gap` | dimension | `0.75rem` | Espaço entre os controles da barra do editor de tema. |
| `themeEditor.inspector.row.paddingX` | `--smz-theme-editor-inspector-row-padding-x` | dimension | `0.5rem` | Espaço horizontal interno da linha de token no inspetor do editor de tema. |
| `themeEditor.inspector.row.paddingY` | `--smz-theme-editor-inspector-row-padding-y` | dimension | `0.25rem` | Espaço vertical interno da linha de token no inspetor do editor de tema. |
| `themeEditor.inspector.row.gap` | `--smz-theme-editor-inspector-row-gap` | dimension | `0.5rem` | Espaço entre a amostra, o nome e o valor da linha de token no inspetor. |
| `themeEditor.inspector.row.radius` | `--smz-theme-editor-inspector-row-radius` | dimension | `{radius.control}` | Raio da linha de token no inspetor do editor de tema. |
| `themeEditor.inspector.row.hover.background` | `--smz-theme-editor-inspector-row-hover-background` | color | `{color.surface.3}` | Fundo da linha de token do inspetor sob o ponteiro. |
| `themeEditor.inspector.swatch.size` | `--smz-theme-editor-inspector-swatch-size` | dimension | `1rem` | Lado da amostra de cor da linha de token no inspetor. |
| `themeEditor.inspector.swatch.radius` | `--smz-theme-editor-inspector-swatch-radius` | dimension | `0.25rem` | Raio da amostra de cor da linha de token no inspetor. |
| `themeEditor.inspector.swatch.borderColor` | `--smz-theme-editor-inspector-swatch-border-color` | color | `{color.line.strong}` | Borda da amostra de cor da linha de token no inspetor. |
| `themeEditor.inspector.highlight.borderColor` | `--smz-theme-editor-inspector-highlight-border-color` | color | `{color.focus}` | Contorno do elemento do app apontado ou selecionado pelo inspetor do editor de tema. |
| `themeEditor.inspector.highlight.borderWidth` | `--smz-theme-editor-inspector-highlight-border-width` | dimension | `2px` | Espessura do contorno do elemento apontado ou selecionado pelo inspetor. |
| `themeEditor.contrast.pair.padding` | `--smz-theme-editor-contrast-pair-padding` | dimension | `0.5rem` | Espaço interno do cartão de um par de texto e fundo no verificador de contraste. |
| `themeEditor.contrast.pair.gap` | `--smz-theme-editor-contrast-pair-gap` | dimension | `0.625rem` | Espaço entre a amostra, os tokens e as razões de um par no verificador de contraste. |
| `themeEditor.contrast.pair.radius` | `--smz-theme-editor-contrast-pair-radius` | dimension | `{radius.control}` | Raio do cartão de um par no verificador de contraste. |
| `themeEditor.contrast.pair.borderColor` | `--smz-theme-editor-contrast-pair-border-color` | color | `{color.line.default}` | Borda do cartão de um par que passa em AA no verificador de contraste. |
| `themeEditor.contrast.pair.fail.borderColor` | `--smz-theme-editor-contrast-pair-fail-border-color` | color | `{color.danger.default}` | Borda do cartão de um par abaixo de AA no modo em edição. |
| `themeEditor.contrast.sample.width` | `--smz-theme-editor-contrast-sample-width` | dimension | `3.25rem` | Largura da amostra "Aa" de um par no verificador de contraste. |
| `themeEditor.contrast.sample.height` | `--smz-theme-editor-contrast-sample-height` | dimension | `2.5rem` | Altura da amostra "Aa" de um par no verificador de contraste. |
| `themeEditor.contrast.sample.radius` | `--smz-theme-editor-contrast-sample-radius` | dimension | `0.375rem` | Raio da amostra "Aa" de um par no verificador de contraste. |
| `themeEditor.contrast.sample.borderColor` | `--smz-theme-editor-contrast-sample-border-color` | color | `{color.line.strong}` | Borda da amostra "Aa" de um par no verificador de contraste. |
| `themeEditor.contrast.sample.fontWeight` | `--smz-theme-editor-contrast-sample-font-weight` | fontWeight | `600` | Peso da fonte da amostra "Aa" de um par no verificador de contraste. |
| `themeEditor.palette.shades.radius` | `--smz-theme-editor-palette-shades-radius` | dimension | `{radius.control}` | Raio da faixa com os 11 tons no gerador de paleta. |
| `themeEditor.palette.shades.borderColor` | `--smz-theme-editor-palette-shades-border-color` | color | `{color.line.strong}` | Borda da faixa com os 11 tons no gerador de paleta. |
| `themeEditor.palette.shade.height` | `--smz-theme-editor-palette-shade-height` | dimension | `3.875rem` | Altura de cada tom da faixa no gerador de paleta. |
| `themeEditor.palette.shade.fontSize` | `--smz-theme-editor-palette-shade-font-size` | dimension | `0.5625rem` | Tamanho da fonte do número e do contraste de cada tom no gerador de paleta. |
| `themeEditor.palette.shade.label.fontSize` | `--smz-theme-editor-palette-shade-label-font-size` | dimension | `0.5rem` | Tamanho da fonte do papel (default, hover, active, base) marcado sobre um tom. |
| `themeEditor.palette.shade.label.fontWeight` | `--smz-theme-editor-palette-shade-label-font-weight` | fontWeight | `700` | Peso da fonte do papel marcado sobre um tom no gerador de paleta. |

<a id="c-timeline"></a>

### Componente `timeline`

Galeria: `timeline`. Tokens: 9.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `timeline.color` | `--smz-timeline-color` | color | `{color.fg.default}` | Texto da linha do tempo. |
| `timeline.marker.radius` | `--smz-timeline-marker-radius` | dimension | `{radius.pill}` | Raio do marcador padrão da linha do tempo. |
| `timeline.marker.background` | `--smz-timeline-marker-background` | color | `{color.surface.1}` | Fundo do marcador padrão da linha do tempo. |
| `timeline.marker.borderColor` | `--smz-timeline-marker-border-color` | color | `{color.primary.default}` | Borda do marcador padrão da linha do tempo. |
| `timeline.connector.background` | `--smz-timeline-connector-background` | color | `{color.line.default}` | Linha que liga os marcadores da linha do tempo. |
| `timeline.content.paddingX` | `--smz-timeline-content-padding-x` | dimension | `1rem` | Espaço entre a linha e o conteúdo (ou o lado oposto) na linha do tempo vertical. |
| `timeline.content.paddingY` | `--smz-timeline-content-padding-y` | dimension | `1rem` | Espaço abaixo do conteúdo de cada evento na linha do tempo vertical. |
| `timeline.horizontal.content.paddingX` | `--smz-timeline-horizontal-content-padding-x` | dimension | `0.5rem` | Padding horizontal do conteúdo de cada evento na linha do tempo horizontal. |
| `timeline.horizontal.content.paddingY` | `--smz-timeline-horizontal-content-padding-y` | dimension | `0.5rem` | Espaço entre a linha e o conteúdo (ou o lado oposto) na linha do tempo horizontal. |

<a id="c-toast"></a>

### Componente `toast`

Galeria: `toast`. Tokens: 70.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `toast.width` | `--smz-toast-width` | dimension | `24rem` | Largura da pilha de toasts. |
| `toast.maxWidth` | `--smz-toast-max-width` | dimension | `95vw` | Largura máxima da pilha de toasts. |
| `toast.zIndex` | `--smz-toast-z-index` | number | `2000` | Ordem de empilhamento da pilha de toasts dentro da camada superior. |
| `toast.focus.ringColor` | `--smz-toast-focus-ring-color` | color | `{color.focus}` | Anel de foco dos botões de ação e de fechar do toast. |
| `toast.slot.padding` | `--smz-toast-slot-padding` | dimension | `0.5rem` | Espaço entre um toast e o seguinte na pilha. |
| `toast.card.gap` | `--smz-toast-card-gap` | dimension | `0.75rem` | Espaço entre o ícone, o texto e o botão fechar do toast. |
| `toast.card.radius` | `--smz-toast-card-radius` | dimension | `{radius.overlay}` | Raio do toast. |
| `toast.card.paddingX` | `--smz-toast-card-padding-x` | dimension | `0.75rem` | Padding do toast no lado do botão fechar. |
| `toast.card.paddingY` | `--smz-toast-card-padding-y` | dimension | `0.75rem` | Padding vertical do toast. |
| `toast.card.color` | `--smz-toast-card-color` | color | `{color.fg.default}` | Texto do título do toast e do detalhe sem título. |
| `toast.card.shadow` | `--smz-toast-card-shadow` | shadow | `0 12px 32px -8px rgb(0 0 0 / 0.28), 0 2px 8px rgb(0 0 0 / 0.08)` | Sombra do toast. |
| `toast.card.start.paddingX` | `--smz-toast-card-start-padding-x` | dimension | `0.875rem` | Padding do toast no lado do ícone. |
| `toast.icon.size` | `--smz-toast-icon-size` | dimension | `30px` | Largura e altura do círculo do ícone e da área do indicador de carregamento do toast. |
| `toast.icon.radius` | `--smz-toast-icon-radius` | dimension | `{radius.pill}` | Raio do círculo do ícone do toast. |
| `toast.icon.fontSize` | `--smz-toast-icon-font-size` | dimension | `14px` | Tamanho do ícone próprio (`icon`) do toast. |
| `toast.spinner.size` | `--smz-toast-spinner-size` | dimension | `22px` | Largura e altura do indicador de carregamento do toast. |
| `toast.spinner.color` | `--smz-toast-spinner-color` | color | `{color.fg.muted}` | Cor do indicador de carregamento do toast. |
| `toast.summary.gap` | `--smz-toast-summary-gap` | dimension | `0.5rem` | Espaço entre o título e o contador do toast. |
| `toast.summary.fontSize` | `--smz-toast-summary-font-size` | dimension | `{text.md}` | Tamanho de fonte do título do toast. |
| `toast.summary.fontWeight` | `--smz-toast-summary-font-weight` | fontWeight | `600` | Peso da fonte do título do toast. |
| `toast.detail.fontSize` | `--smz-toast-detail-font-size` | dimension | `{text.sm}` | Tamanho de fonte do detalhe do toast. |
| `toast.detail.color` | `--smz-toast-detail-color` | color | `{color.fg.muted}` | Texto do detalhe do toast abaixo do título. |
| `toast.count.radius` | `--smz-toast-count-radius` | dimension | `{radius.pill}` | Raio do contador de mensagens repetidas do toast. |
| `toast.count.paddingX` | `--smz-toast-count-padding-x` | dimension | `7px` | Padding horizontal do contador de mensagens repetidas do toast. |
| `toast.count.fontSize` | `--smz-toast-count-font-size` | dimension | `11px` | Tamanho de fonte do contador de mensagens repetidas do toast. |
| `toast.count.fontWeight` | `--smz-toast-count-font-weight` | fontWeight | `500` | Peso da fonte do contador de mensagens repetidas do toast. |
| `toast.count.lineHeight` | `--smz-toast-count-line-height` | dimension | `18px` | Altura de linha do contador de mensagens repetidas do toast. |
| `toast.action.radius` | `--smz-toast-action-radius` | dimension | `{radius.control}` | Raio do botão de ação do toast. |
| `toast.action.paddingX` | `--smz-toast-action-padding-x` | dimension | `0.625rem` | Padding horizontal do botão de ação do toast. |
| `toast.action.paddingY` | `--smz-toast-action-padding-y` | dimension | `0.125rem` | Padding vertical do botão de ação do toast. |
| `toast.action.fontSize` | `--smz-toast-action-font-size` | dimension | `{text.sm}` | Tamanho de fonte do botão de ação do toast. |
| `toast.action.fontWeight` | `--smz-toast-action-font-weight` | fontWeight | `600` | Peso da fonte do botão de ação do toast. |
| `toast.action.color` | `--smz-toast-action-color` | color | `{color.fg.default}` | Texto do botão de ação do toast. |
| `toast.action.duration` | `--smz-toast-action-duration` | duration | `{duration.default}` | Duração da transição de cor do botão de ação do toast. |
| `toast.close.size` | `--smz-toast-close-size` | dimension | `26px` | Largura e altura do botão fechar do toast. |
| `toast.close.radius` | `--smz-toast-close-radius` | dimension | `{radius.pill}` | Raio do botão fechar do toast. |
| `toast.close.color` | `--smz-toast-close-color` | color | `{color.fg.muted}` | Ícone do botão fechar do toast. |
| `toast.close.duration` | `--smz-toast-close-duration` | duration | `{duration.default}` | Duração da transição de cor do botão fechar do toast. |
| `toast.close.hover.background` | `--smz-toast-close-hover-background` | color | `color-mix(in srgb, {color.fg.default} 10%, transparent)` | Fundo do botão fechar do toast sob o ponteiro. |
| `toast.close.hover.color` | `--smz-toast-close-hover-color` | color | `{color.fg.default}` | Ícone do botão fechar do toast sob o ponteiro. |
| `toast.primary.background` | `--smz-toast-primary-background` | color | `color-mix(in srgb, {color.primary.default} 7%, {color.surface.2})` | Fundo do toast primário: a superfície com uma tinta leve da severidade. |
| `toast.primary.borderColor` | `--smz-toast-primary-border-color` | color | `color-mix(in srgb, {color.primary.default} 40%, transparent)` | Borda do toast primário. |
| `toast.primary.solid.background` | `--smz-toast-primary-solid-background` | color | `{color.primary.default}` | Fundo do círculo do ícone, do contador e da barra de progresso do toast primário. |
| `toast.primary.solid.color` | `--smz-toast-primary-solid-color` | color | `{color.primary.contrast}` | Ícone e texto do contador do toast primário. |
| `toast.primary.action.borderColor` | `--smz-toast-primary-action-border-color` | color | `color-mix(in srgb, {color.primary.default} 50%, transparent)` | Borda do botão de ação do toast primário. |
| `toast.primary.action.hover.background` | `--smz-toast-primary-action-hover-background` | color | `color-mix(in srgb, {color.primary.default} 15%, transparent)` | Fundo do botão de ação do toast primário sob o ponteiro. |
| `toast.secondary.background` | `--smz-toast-secondary-background` | color | `color-mix(in srgb, {color.fg.muted} 7%, {color.surface.2})` | Fundo do toast secundário: a superfície com uma tinta leve da severidade. |
| `toast.secondary.borderColor` | `--smz-toast-secondary-border-color` | color | `{color.line.strong}` | Borda do toast secundário. |
| `toast.secondary.solid.background` | `--smz-toast-secondary-solid-background` | color | `{color.fg.muted}` | Fundo do círculo do ícone, do contador e da barra de progresso do toast secundário. |
| `toast.secondary.solid.color` | `--smz-toast-secondary-solid-color` | color | `{color.surface.1}` | Ícone e texto do contador do toast secundário. |
| `toast.secondary.action.borderColor` | `--smz-toast-secondary-action-border-color` | color | `{color.line.strong}` | Borda do botão de ação do toast secundário. |
| `toast.secondary.action.hover.background` | `--smz-toast-secondary-action-hover-background` | color | `color-mix(in srgb, {color.fg.muted} 15%, transparent)` | Fundo do botão de ação do toast secundário sob o ponteiro. |
| `toast.danger.background` | `--smz-toast-danger-background` | color | `color-mix(in srgb, {color.danger.default} 7%, {color.surface.2})` | Fundo do toast de perigo: a superfície com uma tinta leve da severidade. |
| `toast.danger.borderColor` | `--smz-toast-danger-border-color` | color | `color-mix(in srgb, {color.danger.default} 40%, transparent)` | Borda do toast de perigo. |
| `toast.danger.solid.background` | `--smz-toast-danger-solid-background` | color | `{color.danger.default}` | Fundo do círculo do ícone, do contador e da barra de progresso do toast de perigo. |
| `toast.danger.solid.color` | `--smz-toast-danger-solid-color` | color | `{color.danger.contrast}` | Ícone e texto do contador do toast de perigo. |
| `toast.danger.action.borderColor` | `--smz-toast-danger-action-border-color` | color | `color-mix(in srgb, {color.danger.default} 50%, transparent)` | Borda do botão de ação do toast de perigo. |
| `toast.danger.action.hover.background` | `--smz-toast-danger-action-hover-background` | color | `color-mix(in srgb, {color.danger.default} 15%, transparent)` | Fundo do botão de ação do toast de perigo sob o ponteiro. |
| `toast.success.background` | `--smz-toast-success-background` | color | `color-mix(in srgb, {color.success.default} 7%, {color.surface.2})` | Fundo do toast de sucesso: a superfície com uma tinta leve da severidade. |
| `toast.success.borderColor` | `--smz-toast-success-border-color` | color | `color-mix(in srgb, {color.success.default} 40%, transparent)` | Borda do toast de sucesso. |
| `toast.success.solid.background` | `--smz-toast-success-solid-background` | color | `{color.success.default}` | Fundo do círculo do ícone, do contador e da barra de progresso do toast de sucesso. |
| `toast.success.solid.color` | `--smz-toast-success-solid-color` | color | `{color.success.contrast}` | Ícone e texto do contador do toast de sucesso. |
| `toast.success.action.borderColor` | `--smz-toast-success-action-border-color` | color | `color-mix(in srgb, {color.success.default} 50%, transparent)` | Borda do botão de ação do toast de sucesso. |
| `toast.success.action.hover.background` | `--smz-toast-success-action-hover-background` | color | `color-mix(in srgb, {color.success.default} 15%, transparent)` | Fundo do botão de ação do toast de sucesso sob o ponteiro. |
| `toast.warning.background` | `--smz-toast-warning-background` | color | `color-mix(in srgb, {color.warning.default} 9%, {color.surface.2})` | Fundo do toast de alerta: a superfície com uma tinta leve da severidade. |
| `toast.warning.borderColor` | `--smz-toast-warning-border-color` | color | `color-mix(in srgb, {color.warning.default} 50%, transparent)` | Borda do toast de alerta. |
| `toast.warning.solid.background` | `--smz-toast-warning-solid-background` | color | `{color.warning.default}` | Fundo do círculo do ícone, do contador e da barra de progresso do toast de alerta. |
| `toast.warning.solid.color` | `--smz-toast-warning-solid-color` | color | `{color.warning.contrast}` | Ícone e texto do contador do toast de alerta. |
| `toast.warning.action.borderColor` | `--smz-toast-warning-action-border-color` | color | `color-mix(in srgb, {color.warning.default} 60%, transparent)` | Borda do botão de ação do toast de alerta. |
| `toast.warning.action.hover.background` | `--smz-toast-warning-action-hover-background` | color | `color-mix(in srgb, {color.warning.default} 15%, transparent)` | Fundo do botão de ação do toast de alerta sob o ponteiro. |

<a id="c-toggle-switch"></a>

### Componente `toggleSwitch`

Galeria: `toggle-switch`. Tokens: 14.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `toggleSwitch.width` | `--smz-toggle-switch-width` | dimension | `2.75rem` | Largura do trilho do interruptor. |
| `toggleSwitch.height` | `--smz-toggle-switch-height` | dimension | `1.5rem` | Altura do trilho do interruptor. |
| `toggleSwitch.radius` | `--smz-toggle-switch-radius` | dimension | `{radius.pill}` | Raio do trilho do interruptor. |
| `toggleSwitch.background` | `--smz-toggle-switch-background` | color | `{color.line.strong}` | Fundo do trilho do interruptor desligado. |
| `toggleSwitch.borderColor` | `--smz-toggle-switch-border-color` | color | `transparent` | Borda do trilho do interruptor. |
| `toggleSwitch.duration` | `--smz-toggle-switch-duration` | duration | `{duration.default}` | Duração da transição do trilho e do pino do interruptor. |
| `toggleSwitch.checked.background` | `--smz-toggle-switch-checked-background` | color | `{color.primary.default}` | Fundo do trilho do interruptor ligado. |
| `toggleSwitch.focus.ringColor` | `--smz-toggle-switch-focus-ring-color` | color | `{color.focus}` | Cor do anel de foco do interruptor. |
| `toggleSwitch.invalid.borderColor` | `--smz-toggle-switch-invalid-border-color` | color | `{color.danger.default}` | Borda do trilho do interruptor quando o controle está inválido e sujo. |
| `toggleSwitch.disabled.opacity` | `--smz-toggle-switch-disabled-opacity` | number | `{opacity.disabled}` | Opacidade do interruptor desabilitado. |
| `toggleSwitch.thumb.size` | `--smz-toggle-switch-thumb-size` | dimension | `1.25rem` | Largura e altura do pino do interruptor. |
| `toggleSwitch.thumb.radius` | `--smz-toggle-switch-thumb-radius` | dimension | `{radius.pill}` | Raio do pino do interruptor. |
| `toggleSwitch.thumb.background` | `--smz-toggle-switch-thumb-background` | color | `{color.surface.1}` | Fundo do pino do interruptor. |
| `toggleSwitch.thumb.shadow` | `--smz-toggle-switch-thumb-shadow` | shadow | `{shadow.card}` | Sombra do pino do interruptor. |

<a id="c-toolbar"></a>

### Componente `toolbar`

Galeria: `toolbar`. Tokens: 6.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `toolbar.gap` | `--smz-toolbar-gap` | dimension | `0.5rem` | Espaço entre os itens da barra de ferramentas. |
| `toolbar.radius` | `--smz-toolbar-radius` | dimension | `{radius.control}` | Raio da barra de ferramentas. |
| `toolbar.padding` | `--smz-toolbar-padding` | dimension | `0.75rem` | Padding da barra de ferramentas. |
| `toolbar.background` | `--smz-toolbar-background` | color | `{color.surface.1}` | Fundo da barra de ferramentas. |
| `toolbar.color` | `--smz-toolbar-color` | color | `{color.fg.default}` | Texto da barra de ferramentas. |
| `toolbar.borderColor` | `--smz-toolbar-border-color` | color | `{color.line.default}` | Borda da barra de ferramentas. |

<a id="c-tooltip"></a>

### Componente `tooltip`

Galeria: `tooltip`. Tokens: 41.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `tooltip.maxWidth` | `--smz-tooltip-max-width` | dimension | `min(280px, calc(100vw - 16px))` | Largura máxima do tooltip. |
| `tooltip.radius` | `--smz-tooltip-radius` | dimension | `{radius.control}` | Raio do tooltip. |
| `tooltip.paddingX` | `--smz-tooltip-padding-x` | dimension | `0.625rem` | Padding horizontal do tooltip só com texto. |
| `tooltip.paddingY` | `--smz-tooltip-padding-y` | dimension | `0.375rem` | Padding vertical do tooltip só com texto. |
| `tooltip.fontSize` | `--smz-tooltip-font-size` | dimension | `{text.sm}` | Tamanho de fonte do tooltip. |
| `tooltip.shadow` | `--smz-tooltip-shadow` | shadow | `{shadow.overlay}` | Sombra do tooltip. |
| `tooltip.gap` | `--smz-tooltip-gap` | dimension | `0.625rem` | Espaço entre o texto e o atalho de teclado do tooltip. |
| `tooltip.rich.paddingX` | `--smz-tooltip-rich-padding-x` | dimension | `0.75rem` | Padding horizontal do tooltip com título ou conteúdo livre. |
| `tooltip.rich.paddingY` | `--smz-tooltip-rich-padding-y` | dimension | `0.5rem` | Padding vertical do tooltip com título ou conteúdo livre. |
| `tooltip.title.fontWeight` | `--smz-tooltip-title-font-weight` | fontWeight | `600` | Peso da fonte do título do tooltip. |
| `tooltip.shortcut.gap` | `--smz-tooltip-shortcut-gap` | dimension | `3px` | Espaço entre as teclas do atalho no tooltip. |
| `tooltip.key.radius` | `--smz-tooltip-key-radius` | dimension | `0.25rem` | Raio da tecla de atalho no tooltip. |
| `tooltip.key.paddingX` | `--smz-tooltip-key-padding-x` | dimension | `5px` | Padding horizontal da tecla de atalho no tooltip. |
| `tooltip.key.fontSize` | `--smz-tooltip-key-font-size` | dimension | `11px` | Tamanho de fonte da tecla de atalho no tooltip. |
| `tooltip.key.lineHeight` | `--smz-tooltip-key-line-height` | dimension | `18px` | Altura de linha da tecla de atalho no tooltip. |
| `tooltip.dark.background` | `--smz-tooltip-dark-background` | color | `{color.fg.default}` | Fundo do tooltip escuro. |
| `tooltip.dark.color` | `--smz-tooltip-dark-color` | color | `{color.surface.1}` | Texto do tooltip escuro. |
| `tooltip.dark.borderColor` | `--smz-tooltip-dark-border-color` | color | `transparent` | Borda do tooltip escuro. |
| `tooltip.dark.description.color` | `--smz-tooltip-dark-description-color` | color | `color-mix(in srgb, {color.surface.1} 75%, transparent)` | Texto de descrição (abaixo do título) do tooltip escuro. |
| `tooltip.dark.key.background` | `--smz-tooltip-dark-key-background` | color | `color-mix(in srgb, {color.surface.1} 15%, transparent)` | Fundo da tecla de atalho no tooltip escuro. |
| `tooltip.light.background` | `--smz-tooltip-light-background` | color | `{color.surface.2}` | Fundo do tooltip claro. |
| `tooltip.light.color` | `--smz-tooltip-light-color` | color | `{color.fg.default}` | Texto do tooltip claro. |
| `tooltip.light.borderColor` | `--smz-tooltip-light-border-color` | color | `{color.line.strong}` | Borda do tooltip claro. |
| `tooltip.light.description.color` | `--smz-tooltip-light-description-color` | color | `{color.fg.muted}` | Texto de descrição (abaixo do título) do tooltip claro. |
| `tooltip.light.key.background` | `--smz-tooltip-light-key-background` | color | `{color.surface.3}` | Fundo da tecla de atalho no tooltip claro. |
| `tooltip.severity.key.background` | `--smz-tooltip-severity-key-background` | color | `rgb(0 0 0 / 0.15)` | Fundo da tecla de atalho nos tooltips com severidade. |
| `tooltip.primary.background` | `--smz-tooltip-primary-background` | color | `{color.primary.default}` | Fundo do tooltip primário. |
| `tooltip.primary.color` | `--smz-tooltip-primary-color` | color | `{color.primary.contrast}` | Texto do tooltip primário. |
| `tooltip.primary.borderColor` | `--smz-tooltip-primary-border-color` | color | `transparent` | Borda do tooltip primário. |
| `tooltip.secondary.background` | `--smz-tooltip-secondary-background` | color | `{color.surface.3}` | Fundo do tooltip secundário. |
| `tooltip.secondary.color` | `--smz-tooltip-secondary-color` | color | `{color.fg.default}` | Texto do tooltip secundário. |
| `tooltip.secondary.borderColor` | `--smz-tooltip-secondary-border-color` | color | `{color.line.strong}` | Borda do tooltip secundário. |
| `tooltip.danger.background` | `--smz-tooltip-danger-background` | color | `{color.danger.default}` | Fundo do tooltip de perigo. |
| `tooltip.danger.color` | `--smz-tooltip-danger-color` | color | `{color.danger.contrast}` | Texto do tooltip de perigo. |
| `tooltip.danger.borderColor` | `--smz-tooltip-danger-border-color` | color | `transparent` | Borda do tooltip de perigo. |
| `tooltip.success.background` | `--smz-tooltip-success-background` | color | `{color.success.hover}` | Fundo do tooltip de sucesso. |
| `tooltip.success.color` | `--smz-tooltip-success-color` | color | `{color.success.contrast}` | Texto do tooltip de sucesso. |
| `tooltip.success.borderColor` | `--smz-tooltip-success-border-color` | color | `transparent` | Borda do tooltip de sucesso. |
| `tooltip.warning.background` | `--smz-tooltip-warning-background` | color | `{color.warning.default}` | Fundo do tooltip de alerta. |
| `tooltip.warning.color` | `--smz-tooltip-warning-color` | color | `{color.warning.contrast}` | Texto do tooltip de alerta. |
| `tooltip.warning.borderColor` | `--smz-tooltip-warning-border-color` | color | `transparent` | Borda do tooltip de alerta. |

<a id="c-tree"></a>

### Componente `tree`

Galeria: `tree`, `smz-trees`. Tokens: 48.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `tree.radius` | `--smz-tree-radius` | dimension | `{radius.control}` | Raio da árvore. |
| `tree.padding` | `--smz-tree-padding` | dimension | `0.5rem` | Padding da árvore. |
| `tree.fontSize` | `--smz-tree-font-size` | dimension | `{text.md}` | Tamanho de fonte da árvore. |
| `tree.background` | `--smz-tree-background` | color | `{color.surface.1}` | Fundo da árvore. |
| `tree.color` | `--smz-tree-color` | color | `{color.fg.default}` | Texto da árvore. |
| `tree.borderColor` | `--smz-tree-border-color` | color | `{color.line.default}` | Borda da árvore. |
| `tree.loading.background` | `--smz-tree-loading-background` | color | `color-mix(in srgb, {color.surface.1} 70%, transparent)` | Véu sobre a árvore em carregamento. |
| `tree.loading.icon.fontSize` | `--smz-tree-loading-icon-font-size` | dimension | `{text.xl}` | Tamanho do ícone de carregamento da árvore. |
| `tree.header.margin` | `--smz-tree-header-margin` | dimension | `0.5rem` | Espaço abaixo do cabeçalho da árvore. |
| `tree.header.title.fontSize` | `--smz-tree-header-title-font-size` | dimension | `1.0625rem` | Tamanho de fonte do título do cabeçalho do smz-ui-tree. |
| `tree.header.title.fontWeight` | `--smz-tree-header-title-font-weight` | fontWeight | `700` | Peso da fonte do título do cabeçalho do smz-ui-tree. |
| `tree.header.title.color` | `--smz-tree-header-title-color` | color | `{color.fg.default}` | Cor do título do cabeçalho do smz-ui-tree. |
| `tree.header.title.margin` | `--smz-tree-header-title-margin` | dimension | `0.5rem` | Margem do título do cabeçalho do smz-ui-tree (abreviação CSS). |
| `tree.footer.margin` | `--smz-tree-footer-margin` | dimension | `0.5rem` | Espaço acima do rodapé da árvore. |
| `tree.filter.margin` | `--smz-tree-filter-margin` | dimension | `0.5rem` | Espaço abaixo do filtro da árvore. |
| `tree.filter.field.height` | `--smz-tree-filter-field-height` | dimension | `{control.height.sm}` | Altura do campo de filtro da árvore. |
| `tree.filter.field.radius` | `--smz-tree-filter-field-radius` | dimension | `{radius.control}` | Raio do campo de filtro da árvore. |
| `tree.filter.field.paddingX` | `--smz-tree-filter-field-padding-x` | dimension | `{control.paddingX.sm}` | Padding horizontal do campo de filtro da árvore. |
| `tree.filter.field.fontSize` | `--smz-tree-filter-field-font-size` | dimension | `{text.sm}` | Tamanho de fonte do campo de filtro da árvore. |
| `tree.filter.field.background` | `--smz-tree-filter-field-background` | color | `{color.surface.1}` | Fundo do campo de filtro da árvore. |
| `tree.filter.field.borderColor` | `--smz-tree-filter-field-border-color` | color | `{color.line.strong}` | Borda do campo de filtro da árvore. |
| `tree.filter.field.focus.ringColor` | `--smz-tree-filter-field-focus-ring-color` | color | `{color.focus}` | Anel de foco do campo de filtro da árvore. |
| `tree.node.gap` | `--smz-tree-node-gap` | dimension | `0.25rem` | Espaço entre o botão de expandir, a caixa de marcação, o ícone e o rótulo do nó da árvore. |
| `tree.node.radius` | `--smz-tree-node-radius` | dimension | `{radius.control}` | Raio do nó da árvore. |
| `tree.node.paddingX` | `--smz-tree-node-padding-x` | dimension | `0.5rem` | Padding à direita do nó da árvore (e horizontal da mensagem de árvore vazia). |
| `tree.node.paddingY` | `--smz-tree-node-padding-y` | dimension | `0.25rem` | Padding vertical do nó da árvore. |
| `tree.node.duration` | `--smz-tree-node-duration` | duration | `{duration.default}` | Duração da transição de cor do nó da árvore. |
| `tree.node.focus.ringColor` | `--smz-tree-node-focus-ring-color` | color | `{color.focus}` | Anel de foco do nó da árvore. |
| `tree.node.hover.background` | `--smz-tree-node-hover-background` | color | `{color.surface.3}` | Fundo do nó da árvore sob o ponteiro. |
| `tree.node.selected.background` | `--smz-tree-node-selected-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo do nó selecionado da árvore. |
| `tree.node.selected.color` | `--smz-tree-node-selected-color` | color | `{color.primary.default}` | Texto do nó selecionado da árvore. |
| `tree.node.drop.ringColor` | `--smz-tree-node-drop-ring-color` | color | `{color.primary.default}` | Anel do nó da árvore que vai receber o nó arrastado como filho. |
| `tree.dropIndicator.background` | `--smz-tree-drop-indicator-background` | color | `{color.primary.default}` | Linha que mostra onde o nó arrastado será solto, acima ou abaixo de um nó da árvore. |
| `tree.toggler.size` | `--smz-tree-toggler-size` | dimension | `1.5rem` | Largura e altura do botão de expandir da árvore. |
| `tree.toggler.radius` | `--smz-tree-toggler-radius` | dimension | `{radius.pill}` | Raio do botão de expandir da árvore. |
| `tree.toggler.color` | `--smz-tree-toggler-color` | color | `{color.fg.muted}` | Seta do botão de expandir da árvore. |
| `tree.toggler.duration` | `--smz-tree-toggler-duration` | duration | `{duration.default}` | Duração do giro da seta do botão de expandir da árvore. |
| `tree.toggler.hover.background` | `--smz-tree-toggler-hover-background` | color | `{color.surface.3}` | Fundo do botão de expandir da árvore sob o ponteiro. |
| `tree.checkbox.radius` | `--smz-tree-checkbox-radius` | dimension | `0.25rem` | Raio da caixa de marcação da árvore. |
| `tree.checkbox.background` | `--smz-tree-checkbox-background` | color | `{color.surface.1}` | Fundo da caixa de marcação desmarcada da árvore. |
| `tree.checkbox.borderColor` | `--smz-tree-checkbox-border-color` | color | `{color.line.strong}` | Borda da caixa de marcação desmarcada da árvore. |
| `tree.checkbox.checked.background` | `--smz-tree-checkbox-checked-background` | color | `{color.primary.default}` | Fundo da caixa de marcação marcada da árvore. |
| `tree.checkbox.checked.color` | `--smz-tree-checkbox-checked-color` | color | `{color.primary.contrast}` | Ícone da caixa de marcação marcada da árvore. |
| `tree.checkbox.checked.borderColor` | `--smz-tree-checkbox-checked-border-color` | color | `{color.primary.default}` | Borda da caixa de marcação marcada da árvore. |
| `tree.checkbox.partial.background` | `--smz-tree-checkbox-partial-background` | color | `color-mix(in srgb, {color.primary.default} 20%, transparent)` | Fundo da caixa de marcação parcialmente marcada da árvore. |
| `tree.checkbox.partial.color` | `--smz-tree-checkbox-partial-color` | color | `{color.primary.default}` | Ícone da caixa de marcação parcialmente marcada da árvore. |
| `tree.checkbox.partial.borderColor` | `--smz-tree-checkbox-partial-border-color` | color | `{color.primary.default}` | Borda da caixa de marcação parcialmente marcada da árvore. |
| `tree.empty.color` | `--smz-tree-empty-color` | color | `{color.fg.muted}` | Texto da mensagem de árvore vazia. |

<a id="c-tree-select"></a>

### Componente `treeSelect`

Galeria: `tree-select`. Tokens: 37.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `treeSelect.trigger.height` | `--smz-tree-select-trigger-height` | dimension | `{input.md.height}` | Altura do campo do tree-select. |
| `treeSelect.trigger.gap` | `--smz-tree-select-trigger-gap` | dimension | `0.5rem` | Espaço entre o valor, o botão de limpar e a seta do tree-select. |
| `treeSelect.trigger.radius` | `--smz-tree-select-trigger-radius` | dimension | `{input.radius}` | Raio do campo do tree-select. |
| `treeSelect.trigger.paddingX` | `--smz-tree-select-trigger-padding-x` | dimension | `{input.md.paddingX}` | Padding horizontal do campo do tree-select. |
| `treeSelect.trigger.fontSize` | `--smz-tree-select-trigger-font-size` | dimension | `{input.md.fontSize}` | Tamanho de fonte do campo do tree-select. |
| `treeSelect.trigger.background` | `--smz-tree-select-trigger-background` | color | `{input.background}` | Fundo do campo do tree-select. |
| `treeSelect.trigger.color` | `--smz-tree-select-trigger-color` | color | `{input.color}` | Texto dos nós selecionados no campo do tree-select. |
| `treeSelect.trigger.borderColor` | `--smz-tree-select-trigger-border-color` | color | `{input.borderColor}` | Borda do campo do tree-select. |
| `treeSelect.trigger.duration` | `--smz-tree-select-trigger-duration` | duration | `{input.duration}` | Duração da transição de cor do campo do tree-select. |
| `treeSelect.trigger.focus.borderColor` | `--smz-tree-select-trigger-focus-border-color` | color | `{input.focus.borderColor}` | Borda do campo e do filtro do tree-select em foco. |
| `treeSelect.trigger.focus.ringColor` | `--smz-tree-select-trigger-focus-ring-color` | color | `{input.focus.ringColor}` | Anel de foco do campo e do filtro do tree-select. |
| `treeSelect.trigger.invalid.borderColor` | `--smz-tree-select-trigger-invalid-border-color` | color | `{input.invalid.borderColor}` | Borda do campo do tree-select quando o controle está inválido e sujo. |
| `treeSelect.trigger.disabled.opacity` | `--smz-tree-select-trigger-disabled-opacity` | number | `{input.disabled.opacity}` | Opacidade do campo do tree-select desabilitado. |
| `treeSelect.trigger.disabled.background` | `--smz-tree-select-trigger-disabled-background` | color | `{treeSelect.trigger.background}` | Fundo do campo do tree-select desabilitado. |
| `treeSelect.trigger.disabled.color` | `--smz-tree-select-trigger-disabled-color` | color | `{treeSelect.trigger.color}` | Texto do campo do tree-select desabilitado. |
| `treeSelect.trigger.disabled.borderColor` | `--smz-tree-select-trigger-disabled-border-color` | color | `{treeSelect.trigger.borderColor}` | Borda do campo do tree-select desabilitado. |
| `treeSelect.placeholder.color` | `--smz-tree-select-placeholder-color` | color | `{input.placeholder.color}` | Texto do placeholder do tree-select. |
| `treeSelect.clear.radius` | `--smz-tree-select-clear-radius` | dimension | `{radius.pill}` | Raio do botão de limpar do tree-select. |
| `treeSelect.clear.color` | `--smz-tree-select-clear-color` | color | `{color.fg.muted}` | Ícone do botão de limpar do tree-select. |
| `treeSelect.clear.hover.background` | `--smz-tree-select-clear-hover-background` | color | `{color.surface.3}` | Fundo do botão de limpar do tree-select sob o ponteiro. |
| `treeSelect.chevron.color` | `--smz-tree-select-chevron-color` | color | `{color.fg.muted}` | Seta do campo do tree-select. |
| `treeSelect.panel.offset` | `--smz-tree-select-panel-offset` | dimension | `4px` | Distância entre o campo e o painel do tree-select. |
| `treeSelect.panel.maxHeight` | `--smz-tree-select-panel-max-height` | dimension | `20rem` | Altura máxima do painel do tree-select. |
| `treeSelect.panel.padding` | `--smz-tree-select-panel-padding` | dimension | `0.25rem` | Padding do painel do tree-select. |
| `treeSelect.panel.radius` | `--smz-tree-select-panel-radius` | dimension | `{radius.overlay}` | Raio do painel do tree-select. |
| `treeSelect.panel.fontSize` | `--smz-tree-select-panel-font-size` | dimension | `{text.md}` | Tamanho de fonte do painel do tree-select. |
| `treeSelect.panel.background` | `--smz-tree-select-panel-background` | color | `{color.surface.2}` | Fundo do painel do tree-select. |
| `treeSelect.panel.color` | `--smz-tree-select-panel-color` | color | `{color.fg.default}` | Texto do painel do tree-select. |
| `treeSelect.panel.borderColor` | `--smz-tree-select-panel-border-color` | color | `{color.line.default}` | Borda do painel do tree-select. |
| `treeSelect.panel.shadow` | `--smz-tree-select-panel-shadow` | shadow | `{shadow.overlay}` | Sombra do painel do tree-select. |
| `treeSelect.filter.padding` | `--smz-tree-select-filter-padding` | dimension | `0.25rem` | Padding da área do filtro no painel do tree-select. |
| `treeSelect.filter.field.height` | `--smz-tree-select-filter-field-height` | dimension | `{control.height.sm}` | Altura do campo de filtro do tree-select. |
| `treeSelect.filter.field.radius` | `--smz-tree-select-filter-field-radius` | dimension | `{radius.control}` | Raio do campo de filtro do tree-select. |
| `treeSelect.filter.field.paddingX` | `--smz-tree-select-filter-field-padding-x` | dimension | `{input.paddingX.sm}` | Padding horizontal do campo de filtro do tree-select. |
| `treeSelect.filter.field.fontSize` | `--smz-tree-select-filter-field-font-size` | dimension | `{text.sm}` | Tamanho de fonte do campo de filtro do tree-select. |
| `treeSelect.filter.field.background` | `--smz-tree-select-filter-field-background` | color | `{color.surface.1}` | Fundo do campo de filtro do tree-select. |
| `treeSelect.filter.field.borderColor` | `--smz-tree-select-filter-field-border-color` | color | `{color.line.strong}` | Borda do campo de filtro do tree-select. |

<a id="c-tree-table"></a>

### Componente `treeTable`

Galeria: `tree-table`. Tokens: 42.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `treeTable.radius` | `--smz-tree-table-radius` | dimension | `{radius.control}` | Raio da tabela em árvore. |
| `treeTable.fontSize` | `--smz-tree-table-font-size` | dimension | `{text.md}` | Tamanho de fonte da tabela em árvore. |
| `treeTable.background` | `--smz-tree-table-background` | color | `{color.surface.1}` | Fundo da tabela em árvore. |
| `treeTable.color` | `--smz-tree-table-color` | color | `{color.fg.default}` | Texto da tabela em árvore. |
| `treeTable.borderColor` | `--smz-tree-table-border-color` | color | `{color.line.default}` | Borda da tabela em árvore. |
| `treeTable.caption.paddingX` | `--smz-tree-table-caption-padding-x` | dimension | `1rem` | Padding horizontal do título (caption) da tabela em árvore. |
| `treeTable.caption.paddingY` | `--smz-tree-table-caption-padding-y` | dimension | `0.75rem` | Padding vertical do título (caption) da tabela em árvore. |
| `treeTable.caption.borderColor` | `--smz-tree-table-caption-border-color` | color | `{color.line.default}` | Divisor abaixo do título (caption) da tabela em árvore. |
| `treeTable.header.paddingX` | `--smz-tree-table-header-padding-x` | dimension | `1rem` | Padding horizontal da célula de cabeçalho da tabela em árvore. |
| `treeTable.header.paddingY` | `--smz-tree-table-header-padding-y` | dimension | `0.75rem` | Padding vertical da célula de cabeçalho da tabela em árvore. |
| `treeTable.header.fontWeight` | `--smz-tree-table-header-font-weight` | fontWeight | `600` | Peso da fonte do cabeçalho da tabela em árvore. |
| `treeTable.header.background` | `--smz-tree-table-header-background` | color | `{color.surface.1}` | Fundo do cabeçalho da tabela em árvore. |
| `treeTable.header.borderColor` | `--smz-tree-table-header-border-color` | color | `{color.line.default}` | Divisor abaixo do cabeçalho da tabela em árvore. |
| `treeTable.header.sorted.color` | `--smz-tree-table-header-sorted-color` | color | `{color.primary.default}` | Texto do cabeçalho da coluna ordenada da tabela em árvore. |
| `treeTable.sortIcon.color` | `--smz-tree-table-sort-icon-color` | color | `{color.fg.muted}` | Setas do ícone de ordenação da tabela em árvore. |
| `treeTable.sortIcon.active.stroke` | `--smz-tree-table-sort-icon-active-stroke` | color | `{color.primary.default}` | Seta do sentido de ordenação em uso na tabela em árvore. |
| `treeTable.cell.paddingX` | `--smz-tree-table-cell-padding-x` | dimension | `1rem` | Padding horizontal da célula da tabela em árvore. |
| `treeTable.cell.paddingY` | `--smz-tree-table-cell-padding-y` | dimension | `0.75rem` | Padding vertical da célula da tabela em árvore. |
| `treeTable.cell.borderColor` | `--smz-tree-table-cell-border-color` | color | `{color.line.default}` | Divisor abaixo de cada linha da tabela em árvore. |
| `treeTable.row.duration` | `--smz-tree-table-row-duration` | duration | `{duration.default}` | Duração da transição de cor da linha da tabela em árvore. |
| `treeTable.row.hover.background` | `--smz-tree-table-row-hover-background` | color | `{color.surface.3}` | Fundo da linha da tabela em árvore sob o ponteiro. |
| `treeTable.row.selected.background` | `--smz-tree-table-row-selected-background` | color | `color-mix(in srgb, {color.primary.default} 10%, transparent)` | Fundo da linha selecionada da tabela em árvore. |
| `treeTable.toggler.radius` | `--smz-tree-table-toggler-radius` | dimension | `{radius.pill}` | Raio do botão de expandir da tabela em árvore. |
| `treeTable.toggler.color` | `--smz-tree-table-toggler-color` | color | `{color.fg.muted}` | Seta do botão de expandir da tabela em árvore. |
| `treeTable.toggler.duration` | `--smz-tree-table-toggler-duration` | duration | `{duration.default}` | Duração da transição de cor e do giro da seta do botão de expandir da tabela em árvore. |
| `treeTable.toggler.hover.background` | `--smz-tree-table-toggler-hover-background` | color | `{color.surface.3}` | Fundo do botão de expandir da tabela em árvore sob o ponteiro. |
| `treeTable.toggler.focus.ringColor` | `--smz-tree-table-toggler-focus-ring-color` | color | `{color.focus}` | Anel de foco do botão de expandir da tabela em árvore. |
| `treeTable.checkbox.radius` | `--smz-tree-table-checkbox-radius` | dimension | `0.25rem` | Raio da caixa de marcação da tabela em árvore. |
| `treeTable.checkbox.duration` | `--smz-tree-table-checkbox-duration` | duration | `{duration.default}` | Duração da transição de cor da caixa de marcação da tabela em árvore. |
| `treeTable.checkbox.background` | `--smz-tree-table-checkbox-background` | color | `{color.surface.1}` | Fundo da caixa de marcação desmarcada da tabela em árvore. |
| `treeTable.checkbox.borderColor` | `--smz-tree-table-checkbox-border-color` | color | `{color.line.strong}` | Borda da caixa de marcação desmarcada da tabela em árvore. |
| `treeTable.checkbox.focus.ringColor` | `--smz-tree-table-checkbox-focus-ring-color` | color | `{color.focus}` | Anel de foco da caixa de marcação da tabela em árvore. |
| `treeTable.checkbox.checked.background` | `--smz-tree-table-checkbox-checked-background` | color | `{color.primary.default}` | Fundo da caixa de marcação marcada ou parcial da tabela em árvore. |
| `treeTable.checkbox.checked.color` | `--smz-tree-table-checkbox-checked-color` | color | `{color.primary.contrast}` | Ícone da caixa de marcação marcada ou parcial da tabela em árvore. |
| `treeTable.checkbox.checked.borderColor` | `--smz-tree-table-checkbox-checked-border-color` | color | `{color.primary.default}` | Borda da caixa de marcação marcada ou parcial da tabela em árvore. |
| `treeTable.empty.color` | `--smz-tree-table-empty-color` | color | `{color.fg.muted}` | Texto da mensagem de tabela em árvore vazia. |
| `treeTable.loading.background` | `--smz-tree-table-loading-background` | color | `color-mix(in srgb, {color.surface.1} 60%, transparent)` | Véu sobre a tabela em árvore em carregamento. |
| `treeTable.loading.color` | `--smz-tree-table-loading-color` | color | `{color.primary.default}` | Indicador de carregamento da tabela em árvore. |
| `treeTable.paginator.borderColor` | `--smz-tree-table-paginator-border-color` | color | `{color.line.default}` | Divisor acima do paginador da tabela em árvore. |
| `treeTable.summary.paddingX` | `--smz-tree-table-summary-padding-x` | dimension | `1rem` | Padding horizontal do resumo da tabela em árvore. |
| `treeTable.summary.paddingY` | `--smz-tree-table-summary-padding-y` | dimension | `0.75rem` | Padding vertical do resumo da tabela em árvore. |
| `treeTable.summary.borderColor` | `--smz-tree-table-summary-border-color` | color | `{color.line.default}` | Divisor acima do resumo da tabela em árvore. |

<a id="c-tree-with-details"></a>

### Componente `treeWithDetails`

Galeria: `smz-tree-with-details`. Tokens: 7.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `treeWithDetails.panel.radius` | `--smz-tree-with-details-panel-radius` | dimension | `0.25rem` | Raio do painel da árvore e do painel de detalhes. |
| `treeWithDetails.panel.background` | `--smz-tree-with-details-panel-background` | color | `{color.surface.1}` | Fundo do painel da árvore e do painel de detalhes. |
| `treeWithDetails.panel.color` | `--smz-tree-with-details-panel-color` | color | `{color.fg.default}` | Texto do painel da árvore e do painel de detalhes. |
| `treeWithDetails.panel.borderColor` | `--smz-tree-with-details-panel-border-color` | color | `{color.line.default}` | Borda do painel da árvore e do painel de detalhes. |
| `treeWithDetails.empty.fontSize` | `--smz-tree-with-details-empty-font-size` | dimension | `{text.xl}` | Tamanho de fonte da mensagem de nenhum item selecionado no painel de detalhes. |
| `treeWithDetails.empty.icon.fontSize` | `--smz-tree-with-details-empty-icon-font-size` | dimension | `3rem` | Tamanho do ícone da mensagem de nenhum item selecionado no painel de detalhes. |
| `treeWithDetails.empty.icon.color` | `--smz-tree-with-details-empty-icon-color` | color | `#eab308` | Cor do ícone da mensagem de nenhum item selecionado no painel de detalhes. |

<a id="c-tenant-switch"></a>

### Componente `tenantSwitch`

Galeria: sem entrada na galeria. Tokens: 1.

| Caminho | Variável CSS | Tipo | Padrão | Descrição |
|---|---|---|---|---|
| `tenantSwitch.minWidth` | `--smz-tenant-switch-min-width` | dimension | `auto` | Largura mínima da troca de tenant (o seletor encolhe até o nome do tenant mais longo sem ela). |
