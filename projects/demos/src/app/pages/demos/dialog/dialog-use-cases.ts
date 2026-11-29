import { SmzDialogBuilder, SmzDialogsService, SmzTableBuilder } from '@ngx-smz/core';
import { of } from 'rxjs';
import { DelayedValidComponent } from './delayed-valid.component';

export interface DialogUseCase {
  id: string;
  title: string;
  description: string;
  open: (service: SmzDialogsService) => void;
  snippet: string;
}

export interface DialogUseCaseSection {
  id: string;
  label: string;
  useCases: DialogUseCase[];
}

// ────────────────────────────────────────────────────────
// Header
// ────────────────────────────────────────────────────────

function openHeaderWithTitle(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .debugMode()
      .withDialogTestId('header-title')
      .setTitle('Header With Title Demo')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 8)
      .form()
        .debugMode()
        .group()
          .setLayout('EXTRA_SMALL', 12)
          .text('name', 'Nome')
            .disable()
            .validators()
              .required()
              .input
            .group
          .file('data', 'Planilha')
            .acceptXlsx()
            .maxDisplayName(40)
            .validators().required()
            .input
            .group
          .form
        .dialog
      .build()
  );
}

function openHeaderHidden(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('header-hidden')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 8)
      .hideHeader()
      .buttons()
        .ok()
          .buttons
        .dialog
      .build()
  );
}

function openHeaderWithMaximize(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('header-maximize')
      .setTitle('Maximize Demo')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 8)
      .allowMaximize()
      .build()
  );
}

function openMaximizeWithTable(service: SmzDialogsService): void {
  const items = Array.from({ length: 14 }, (_, index) => ({
    id: String(index + 1),
    name: `Produto ${index + 1}`,
    category: `Categoria ${(index % 4) + 1}`,
    supplier: `Fornecedor ${(index % 5) + 1} com nome longo`,
    price: `R$ ${(index + 1) * 12},90`,
    stock: `${(index + 3) * 7}`,
  }));
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('maximize-table')
      .setTitle('Maximize com tabela')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 8)
      .allowMaximize()
      .table(of(items), new SmzTableBuilder<(typeof items)[number]>()
        .columns()
          .text('name', 'Nome').disableFilter().columns
          .text('category', 'Categoria').disableFilter().columns
          .text('supplier', 'Fornecedor').disableFilter().columns
          .text('price', 'Preço').disableFilter().columns
          .text('stock', 'Estoque').disableFilter().columns
          .table
        .build())
      .build()
  );
}

function openHeaderWithMinimize(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('header-minimize')
      .setTitle('Minimize Demo')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 8)
      .allowMinimize('DEMO A')
      .build()
  );
}

// ────────────────────────────────────────────────────────
// Controls
// ────────────────────────────────────────────────────────

function openCloseOnEscape(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('close-on-escape')
      .setTitle('Close On Escape')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 8)
      .closeOnEscape()
      .build()
  );
}

function openConfirmOnEnter(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('confirm-on-enter')
      .setTitle('Confirm On Enter')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 8)
      .confirmOnEnter()
      .buttons()
        .confirm()
          .callback(() => { /* demo: confirmed via Enter */ })
          .buttons
        .dialog
      .build()
  );
}

function openDismissableMask(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('dismissable-mask')
      .setTitle('Dismissable Mask')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 8)
      .dismissableMask()
      .build()
  );
}

function openOpenMaximized(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('open-maximized')
      .setTitle('Open Maximized')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 8)
      .openMaximized()
      .build()
  );
}

function openHideRestoreButton(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('hide-restore')
      .setTitle('Hide Restore Button')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 8)
      .openMaximized()
      .hideRestoreButton()
      .build()
  );
}

// ────────────────────────────────────────────────────────
// Buttons
// ────────────────────────────────────────────────────────

function openBuiltInButtons(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('builtin-buttons')
      .setTitle('Built-in Buttons')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 8)
      .buttons()
        .cancel()
          .callback(() => { /* demo: cancel */ })
          .buttons
        .ok()
          .callback(() => { /* demo: ok */ })
          .buttons
        .confirm()
          .callback(() => { /* demo: confirm */ })
          .buttons
        .dialog
      .build()
  );
}

function openSaveButton(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('save-button')
      .setTitle('Save Button')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 8)
      .buttons()
        .cancel()
          .buttons
        .save()
          .buttons
        .dialog
      .build()
  );
}

function openRenamedButtons(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('renamed-buttons')
      .setTitle('Renamed Buttons')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 8)
      .buttons()
        .cancel('NO')
          .callback(() => { /* demo: NO */ })
          .buttons
        .ok('YES')
          .callback(() => { /* demo: YES */ })
          .buttons
        .dialog
      .build()
  );
}

function openStyledButtons(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('styled-buttons')
      .setTitle('Styled Buttons')
      .buttons()
        .custom('OUTLINED DANGER')
          .setClass('p-button-outlined p-button-danger')
          .buttons
        .custom('OUTLINED INFO')
          .setClass('p-button-outlined p-button-info')
          .buttons
        .custom('OUTLINED HELP')
          .setClass('p-button-outlined p-button-help')
          .buttons
        .custom('PRIMARY')
          .setClass('p-button-primary')
          .buttons
        .custom('SECONDARY')
          .setClass('p-button-secondary')
          .buttons
        .custom('SUCCESS')
          .setClass('p-button-success')
          .buttons
        .dialog
      .build()
  );
}

function clearFooterGap(): void {
  document.documentElement.style.removeProperty('--smz-dialog-footer-gap');
}

function openIconButtons(service: SmzDialogsService): void {
  clearFooterGap();
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('icon-buttons')
      .setTitle('Icon Buttons')
      .buttons()
        .custom('EXPORT')
          .setIcon('fa-solid fa-file-export')
          .setClass('p-button-outlined')
          .withTestId('export')
          .buttons
        .custom('DUPLICATE')
          .setIcon('fa-solid fa-copy')
          .withTestId('duplicate')
          .buttons
        .dialog
      .build()
  );
}

function openCustomButtonsOrder(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('custom-buttons-order')
      .setTitle('Custom buttons order')
      .buttons()
        .custom('RESTAURAR')
          .withTestId('restore')
          .buttons
        .customButtonsOrder('first')
        .cancel('CANCELAR').buttons
        .confirm('CONFIRMAR').buttons
        .dialog
      .build()
  );
}

function openFooterGap(service: SmzDialogsService): void {
  document.documentElement.style.setProperty('--smz-dialog-footer-gap', '1.5rem');
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('footer-gap')
      .setTitle('Footer Gap')
      .buttons()
        .custom('EXPORT')
          .setIcon('fa-solid fa-file-export')
          .setClass('p-button-outlined')
          .withTestId('export')
          .buttons
        .cancel('CANCELAR')
          .callback(clearFooterGap)
          .buttons
        .confirm('CONFIRMAR')
          .callback(clearFooterGap)
          .buttons
        .dialog
      .build()
  );
}

function openTopbarButtons(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('topbar-buttons')
      .setTitle('Topbar Buttons')
      .buttons()
        .topbar()
          .setIcon('fa-solid fa-question')
          .setCallback(() => { /* demo: Help */ })
          .setTooltip('Ajuda')
          .buttons
        .topbar()
          .setIcon('fa-solid fa-bug')
          .setCallback(() => { /* demo: Report */ })
          .setTooltip('Reportar Bug')
          .setClass('text-red-500')
          .buttons
        .dialog
      .build()
  );
}

function openCloseDialogButton(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('close-dialog')
      .setTitle('Close Dialog Button')
      .buttons()
        .custom('CLOSE')
          .withTestId('close')
          .closeDialog()
          .buttons
        .dialog
      .build()
  );
}

function openTableSelectionRequired(service: SmzDialogsService): void {
  const items = [{ id: '1', name: 'Alpha' }, { id: '2', name: 'Beta' }];
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('table-selection-required')
      .setTitle('Selecione ao menos um item')
      .table(of(items), new SmzTableBuilder<{ id: string; name: string }>()
        .withTableTestId('dlg-table')
        .allowDefaultMultiSelection()
        .setSelectionAsRequired()
        .setMultiSelectionCallback((selection) => {
          document.body.dataset['dlgSelection'] = (selection as { id: string }[]).map((item) => item.id).join(',');
        })
        .columns()
          .text('name', 'Nome', '16em')
            .disableFilter()
            .columns
          .table
        .build())
      .buttons()
        .confirm('VERIFICAR')
          .dependsOnValidation()
          .callback(() => { document.body.dataset['dlgConfirmed'] = 'yes'; })
          .buttons
        .dialog
      .build()
  );
}

function openDependsOnValidationDelayed(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('depends-validation-delayed')
      .setTitle('Depends On Validation (componente valida depois)')
      .component(DelayedValidComponent).dialog
      .buttons()
        .custom('CRIAR')
          .withTestId('create')
          .dependsOnValidation()
          .closeDialog()
          .buttons
        .dialog
      .build()
  );
}

function openDependsOnValidation(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('depends-validation')
      .setTitle('Depends On Validation')
      .form()
        .group()
          .setLayout('EXTRA_SMALL', 12)
          .checkbox('input', 'Is Valid ?', false)
            .validators().required().input
          .group
        .form
      .dialog
      .buttons()
        .custom('CLOSE IF VALID')
          .dependsOnValidation()
          .closeDialog()
          .buttons
        .dialog
      .build()
  );
}

// ────────────────────────────────────────────────────────
// Footer
// ────────────────────────────────────────────────────────

function openHiddenFooter(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('hidden-footer')
      .setTitle('Hidden Footer')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 8)
      .hideFooter()
      .build()
  );
}

// ────────────────────────────────────────────────────────
// Content
// ────────────────────────────────────────────────────────

function openMessage(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('message')
      .setTitle('Message Content')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 6)
      .message([
        'This is the first line of the message.',
        '',
        'This is the <strong>third line</strong> with HTML support.',
        'And a fourth line for good measure.'
      ])
      .buttons()
        .ok()
          .buttons
        .dialog
      .build()
  );
}

function openMarkdown(service: SmzDialogsService): void {
  const markdown = `## Markdown __rulez__!
---

### Syntax highlight
\`\`\`typescript
const language = 'typescript';
\`\`\`

### Lists
1. Ordered list
2. Another bullet point
    - Unordered list
    - Another unordered bullet

### Blockquote
> Blockquote to the max`;

  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('markdown')
      .setTitle('Dialog with Markdown')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 8)
      .markdown(markdown)
      .build()
  );
}

function openWithForm(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('with-form')
      .setTitle('Dialog with Form')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 6)
      .form()
        .withFormTestId('with-form-form')
        .group('Personal Info')
          .setLayout('EXTRA_SMALL', 12)
          .text('name', 'Nome')
            .validators().required().input
            .group
          .text('email', 'Email')
            .validators().required().email().input
            .group
          .dropdown('country', 'País', [
            { id: 'BR', name: 'Brazil' },
            { id: 'US', name: 'United States' },
            { id: 'PT', name: 'Portugal' },
          ])
            .validators().required().input
            .group
          .form
        .dialog
      .buttons()
        .confirm()
          .dependsOnValidation()
          .callback(() => { /* demo: form data */ })
          .buttons
        .dialog
      .build()
  );
}

function openWithFormAndCalendar(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('form-calendar')
      .setTitle('Form with Calendar')
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 6)
      .closeOnEscape()
      .dismissableMask()
      .confirmOnEnter()
      .form()
        .group()
          .calendar('date', 'Agendamento')
            .useDateAndTime()
            .group
          .dropdown('priority', 'Prioridade', [
            { id: '1', name: 'Alta' },
            { id: '2', name: 'Média' },
            { id: '3', name: 'Baixa' },
          ])
            .validators().required().input
            .group
          .form
        .dialog
      .buttons()
        .confirm()
          .dependsOnValidation()
          .callback(() => { /* demo: form data */ })
          .buttons
        .dialog
      .build()
  );
}

function openConditionalDialog(service: SmzDialogsService): void {
  service.open(
    new SmzDialogBuilder<void>()
      .withDialogTestId('conditional')
      .if(true)
        .setTitle('Title inside first if')
        .endIf
      .if(false)
        .setTitle('Title inside second if')
        .endIf
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('EXTRA_LARGE', 8)
      .message(['This dialog title was set conditionally using .if()'])
      .buttons()
        .ok()
          .buttons
        .dialog
      .build()
  );
}

// ────────────────────────────────────────────────────────
// Snippets
// ────────────────────────────────────────────────────────

const SNIPPET_HEADER_TITLE = `new SmzDialogBuilder<void>()
  .withDialogTestId('header-title')
  .setTitle('Header With Title Demo')
  .setLayout('EXTRA_SMALL', 12)
  .setLayout('EXTRA_LARGE', 8)
  .build();`;

const SNIPPET_HEADER_HIDDEN = `new SmzDialogBuilder<void>()
  .withDialogTestId('header-hidden')
  .hideHeader()
  .buttons()
    .ok().buttons
    .dialog
  .build();`;

const SNIPPET_HEADER_MAXIMIZE = `new SmzDialogBuilder<void>()
  .withDialogTestId('header-maximize')
  .setTitle('Maximize Demo')
  .allowMaximize()
  .build();`;

const SNIPPET_HEADER_MINIMIZE = `new SmzDialogBuilder<void>()
  .withDialogTestId('header-minimize')
  .setTitle('Minimize Demo')
  .allowMinimize('DEMO A')
  .build();`;

const SNIPPET_CLOSE_ON_ESCAPE = `new SmzDialogBuilder<void>()
  .withDialogTestId('close-on-escape')
  .setTitle('Close On Escape')
  .closeOnEscape()
  .build();`;

const SNIPPET_CONFIRM_ON_ENTER = `new SmzDialogBuilder<void>()
  .withDialogTestId('confirm-on-enter')
  .setTitle('Confirm On Enter')
  .confirmOnEnter()
  .buttons()
    .confirm()
      .callback(() => { /* demo: confirmed */ })
      .buttons
    .dialog
  .build();`;

const SNIPPET_DISMISSABLE_MASK = `new SmzDialogBuilder<void>()
  .withDialogTestId('dismissable-mask')
  .setTitle('Dismissable Mask')
  .dismissableMask()
  .build();`;

const SNIPPET_OPEN_MAXIMIZED = `new SmzDialogBuilder<void>()
  .withDialogTestId('open-maximized')
  .setTitle('Open Maximized')
  .openMaximized()
  .build();`;

const SNIPPET_HIDE_RESTORE = `new SmzDialogBuilder<void>()
  .withDialogTestId('hide-restore')
  .setTitle('Hide Restore Button')
  .openMaximized()
  .hideRestoreButton()
  .build();`;

const SNIPPET_BUILTIN_BUTTONS = `new SmzDialogBuilder<void>()
  .withDialogTestId('builtin-buttons')
  .setTitle('Built-in Buttons')
  .buttons()
    .cancel().callback(() => { /* demo: cancel */ }).buttons
    .ok().callback(() => { /* demo: ok */ }).buttons
    .confirm().callback(() => { /* demo: confirm */ }).buttons
    .dialog
  .build();`;

const SNIPPET_SAVE_BUTTON = `new SmzDialogBuilder<void>()
  .withDialogTestId('save-button')
  .setTitle('Save Button')
  .buttons()
    .cancel().buttons
    .save().buttons
    .dialog
  .build();`;

const SNIPPET_RENAMED_BUTTONS = `// Rename built-in buttons with custom labels.
new SmzDialogBuilder<void>()
  .withDialogTestId('renamed-buttons')
  .setTitle('Renamed Buttons')
  .buttons()
    .cancel('NO').buttons
    .ok('YES').buttons
    .dialog
  .build();`;

const SNIPPET_ICON_BUTTONS = `// Custom footer buttons with icon; gap via CSS variable --smz-dialog-footer-gap (default 0.5rem).
new SmzDialogBuilder<void>()
  .withDialogTestId('icon-buttons')
  .buttons()
    .custom('EXPORT')
      .setIcon('fa-solid fa-file-export')
      .setClass('p-button-outlined')
      .buttons
    .dialog
  .build();
// :root { --smz-dialog-footer-gap: 1.5rem; }`;

const SNIPPET_CUSTOM_BUTTONS_ORDER = `// Custom buttons before ('first') or after ('last') the built-in buttons.
new SmzDialogBuilder<void>()
  .withDialogTestId('custom-buttons-order')
  .buttons()
    .custom('RESTAURAR').withTestId('restore').buttons
    .customButtonsOrder('first')
    .cancel('CANCELAR').buttons
    .confirm('CONFIRMAR').buttons
    .dialog
  .build();`;

const SNIPPET_STYLED_BUTTONS = `// Multiple custom buttons with PrimeNG styling classes.
new SmzDialogBuilder<void>()
  .withDialogTestId('styled-buttons')
  .setTitle('Styled Buttons')
  .buttons()
    .custom('OUTLINED DANGER').setClass('p-button-outlined p-button-danger').buttons
    .custom('PRIMARY').setClass('p-button-primary').buttons
    .custom('SUCCESS').setClass('p-button-success').buttons
    .dialog
  .build();`;

const SNIPPET_TOPBAR_BUTTONS = `// Buttons in the dialog header (topbar).
new SmzDialogBuilder<void>()
  .withDialogTestId('topbar-buttons')
  .setTitle('Topbar Buttons')
  .buttons()
    .topbar()
      .setIcon('fa-solid fa-question')
      .setCallback(() => { /* demo: Help */ })
      .setTooltip('Ajuda')
      .buttons
    .topbar()
      .setIcon('fa-solid fa-bug')
      .setCallback(() => { /* demo: Report */ })
      .setTooltip('Reportar Bug')
      .setClass('text-red-500')
      .buttons
    .dialog
  .build();`;

const SNIPPET_CLOSE_DIALOG = `new SmzDialogBuilder<void>()
  .withDialogTestId('close-dialog')
  .setTitle('Close Dialog Button')
  .buttons()
    .custom('CLOSE').withTestId('close').closeDialog().buttons
    .dialog
  .build();`;

const SNIPPET_DEPENDS_VALIDATION = `// Button only enabled when form is valid.
new SmzDialogBuilder<void>()
  .withDialogTestId('depends-validation')
  .setTitle('Depends On Validation')
  .form()
    .group()
      .checkbox('input', 'Is Valid ?', false)
        .validators().required().input
      .group.form
    .dialog
  .buttons()
    .custom('CLOSE IF VALID')
      .dependsOnValidation()
      .closeDialog()
      .buttons
    .dialog
  .build();`;

const SNIPPET_HIDDEN_FOOTER = `new SmzDialogBuilder<void>()
  .withDialogTestId('hidden-footer')
  .setTitle('Hidden Footer')
  .hideFooter()
  .build();`;

const SNIPPET_MESSAGE = `new SmzDialogBuilder<void>()
  .withDialogTestId('message')
  .setTitle('Message Content')
  .message([
    'First line of the message.',
    '',
    'Third line with <strong>HTML</strong> support.',
  ])
  .buttons()
    .ok().buttons
    .dialog
  .build();`;

const SNIPPET_MARKDOWN = `const markdown = \`## Markdown __rulez__!
---
### Lists
1. Ordered list
2. Another bullet point
> Blockquote to the max\`;

new SmzDialogBuilder<void>()
  .withDialogTestId('markdown')
  .setTitle('Dialog with Markdown')
  .markdown(markdown)
  .build();`;

const SNIPPET_WITH_FORM = `new SmzDialogBuilder<void>()
  .withDialogTestId('with-form')
  .setTitle('Dialog with Form')
  .form()
    .withFormTestId('with-form-form')
    .group('Personal Info')
      .text('name', 'Nome').validators().required().input.group
      .text('email', 'Email').validators().required().email().input.group
      .dropdown('country', 'País', options)
        .validators().required().input.group
      .form
    .dialog
  .buttons()
    .confirm()
      .dependsOnValidation()
      .callback(() => { /* demo: form data */ })
      .buttons
    .dialog
  .build();`;

const SNIPPET_FORM_CALENDAR = `// Form with calendar, dropdown, and keyboard shortcuts.
new SmzDialogBuilder<void>()
  .withDialogTestId('form-calendar')
  .setTitle('Form with Calendar')
  .closeOnEscape()
  .dismissableMask()
  .confirmOnEnter()
  .form()
    .group()
      .calendar('date', 'Agendamento').useDateAndTime().group
      .dropdown('priority', 'Prioridade', options)
        .validators().required().input.group
      .form
    .dialog
  .buttons()
    .confirm().dependsOnValidation()
      .callback((_data: unknown) => { /* demo: data */ }).buttons
    .dialog
  .build();`;

const SNIPPET_CONDITIONAL = `// Conditional builder using .if() / .endIf.
new SmzDialogBuilder<void>()
  .withDialogTestId('conditional')
  .if(true)
    .setTitle('Title inside first if')
    .endIf
  .if(false)
    .setTitle('This title will NOT be applied')
    .endIf
  .message(['Title was set conditionally'])
  .build();`;

// ────────────────────────────────────────────────────────
// Sections
// ────────────────────────────────────────────────────────

export const DIALOG_USE_CASE_SECTIONS: DialogUseCaseSection[] = [
  {
    id: 'header',
    label: 'Header',
    useCases: [
      { id: 'header-title', title: 'With title', description: 'Dialog com título padrão.', open: openHeaderWithTitle, snippet: SNIPPET_HEADER_TITLE },
      { id: 'header-hidden', title: 'Hidden header', description: 'Header oculto, apenas botões.', open: openHeaderHidden, snippet: SNIPPET_HEADER_HIDDEN },
      { id: 'header-maximize', title: 'Maximize', description: 'Botão de maximizar no header.', open: openHeaderWithMaximize, snippet: SNIPPET_HEADER_MAXIMIZE },
      { id: 'maximize-table', title: 'Maximize com tabela', description: 'Maximizar e restaurar um dialog com conteúdo largo volta ao tamanho original.', open: openMaximizeWithTable, snippet: SNIPPET_HEADER_MAXIMIZE },
      { id: 'header-minimize', title: 'Minimize', description: 'Botão de minimizar no header.', open: openHeaderWithMinimize, snippet: SNIPPET_HEADER_MINIMIZE },
    ],
  },
  {
    id: 'controls',
    label: 'Controls',
    useCases: [
      { id: 'close-on-escape', title: 'Close on Escape', description: 'Fecha ao pressionar Escape.', open: openCloseOnEscape, snippet: SNIPPET_CLOSE_ON_ESCAPE },
      { id: 'confirm-on-enter', title: 'Confirm on Enter', description: 'Confirma ao pressionar Enter.', open: openConfirmOnEnter, snippet: SNIPPET_CONFIRM_ON_ENTER },
      { id: 'dismissable-mask', title: 'Dismissable mask', description: 'Fecha ao clicar no overlay.', open: openDismissableMask, snippet: SNIPPET_DISMISSABLE_MASK },
      { id: 'open-maximized', title: 'Open maximized', description: 'Abre já maximizado.', open: openOpenMaximized, snippet: SNIPPET_OPEN_MAXIMIZED },
      { id: 'hide-restore', title: 'Hide restore button', description: 'Maximizado sem botão de restaurar.', open: openHideRestoreButton, snippet: SNIPPET_HIDE_RESTORE },
    ],
  },
  {
    id: 'buttons',
    label: 'Buttons',
    useCases: [
      { id: 'builtin-buttons', title: 'Built-in buttons', description: 'Cancel, OK e Confirm.', open: openBuiltInButtons, snippet: SNIPPET_BUILTIN_BUTTONS },
      { id: 'save-button', title: 'Save button', description: 'Cancel + Save.', open: openSaveButton, snippet: SNIPPET_SAVE_BUTTON },
      { id: 'renamed-buttons', title: 'Renamed buttons', description: 'Botões com label customizado.', open: openRenamedButtons, snippet: SNIPPET_RENAMED_BUTTONS },
      { id: 'icon-buttons', title: 'Icon buttons', description: 'Botões custom com ícone (setIcon).', open: openIconButtons, snippet: SNIPPET_ICON_BUTTONS },
      { id: 'footer-gap', title: 'Footer gap', description: 'Espaçamento do rodapé via --smz-dialog-footer-gap.', open: openFooterGap, snippet: SNIPPET_ICON_BUTTONS },
      { id: 'custom-buttons-order', title: 'Custom buttons order', description: 'Botões custom antes dos built-in (customButtonsOrder).', open: openCustomButtonsOrder, snippet: SNIPPET_CUSTOM_BUTTONS_ORDER },
      { id: 'styled-buttons', title: 'Styled buttons', description: 'Botões com classes PrimeNG.', open: openStyledButtons, snippet: SNIPPET_STYLED_BUTTONS },
      { id: 'topbar-buttons', title: 'Topbar buttons', description: 'Botões no header do dialog.', open: openTopbarButtons, snippet: SNIPPET_TOPBAR_BUTTONS },
      { id: 'close-dialog', title: 'Close dialog button', description: 'Botão custom que fecha o dialog.', open: openCloseDialogButton, snippet: SNIPPET_CLOSE_DIALOG },
      { id: 'table-selection-required', title: 'Tabela com seleção obrigatória', description: 'Confirm depende de selecionar ao menos uma linha.', open: openTableSelectionRequired, snippet: SNIPPET_DEPENDS_VALIDATION },
      { id: 'depends-validation-delayed', title: 'Depends on validation (assíncrono)', description: 'Componente injetado que vira válido depois de 1,5 s.', open: openDependsOnValidationDelayed, snippet: SNIPPET_DEPENDS_VALIDATION },
      { id: 'depends-validation', title: 'Depends on validation', description: 'Botão habilitado só quando form válido.', open: openDependsOnValidation, snippet: SNIPPET_DEPENDS_VALIDATION },
    ],
  },
  {
    id: 'footer',
    label: 'Footer',
    useCases: [
      { id: 'hidden-footer', title: 'Hidden footer', description: 'Footer completamente oculto.', open: openHiddenFooter, snippet: SNIPPET_HIDDEN_FOOTER },
    ],
  },
  {
    id: 'content',
    label: 'Content',
    useCases: [
      { id: 'message', title: 'Message', description: 'Conteúdo com linhas de texto/HTML.', open: openMessage, snippet: SNIPPET_MESSAGE },
      { id: 'markdown', title: 'Markdown', description: 'Conteúdo renderizado em Markdown.', open: openMarkdown, snippet: SNIPPET_MARKDOWN },
      { id: 'with-form', title: 'With form', description: 'Dialog com formulário embutido.', open: openWithForm, snippet: SNIPPET_WITH_FORM },
      { id: 'form-calendar', title: 'Form with calendar', description: 'Formulário com calendar e atalhos.', open: openWithFormAndCalendar, snippet: SNIPPET_FORM_CALENDAR },
      { id: 'conditional', title: 'Conditional (.if)', description: 'Título definido condicionalmente.', open: openConditionalDialog, snippet: SNIPPET_CONDITIONAL },
    ],
  },
];
