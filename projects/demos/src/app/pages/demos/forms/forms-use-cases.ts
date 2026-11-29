import {
  SimpleNamedEntity,
  SmzFormBuilder,
  SmzFormsResponse,
  SmzFormViewdata,
} from '@ngx-smz/core';
import { Observable, of } from 'rxjs';
import { UntypedFormControl } from '@angular/forms';

/** Data fixa para os defaults de calendario: os baselines visuais do e2e (e2e/layout) foram gerados em 17/10/2026 e `new Date()` mudava o screenshot a cada dia. */
const DEMO_DEFAULT_DATE = new Date(2026, 9, 17);

export interface FormUseCase {
  id: string;
  title: string;
  getConfig: () => ReturnType<SmzFormBuilder<unknown>['build']>;
  snippet: string;
}

type FormConfig = ReturnType<SmzFormBuilder<unknown>['build']>;

function buildVisibilityCondition(): FormConfig {
  return new SmzFormBuilder<{
    multiselect1Ids: string[],
    check1: boolean,
    check2: boolean,
    check3: boolean
  }>()
  .withFormTestId('visibility-condition')
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .multiselect('multiselect1', 'Multiselect', [
        { id: '1', name: 'Option 1' },
        { id: '2', name: 'Option 2' },
        { id: '3', name: 'Option 3' },
      ], [])
        .validators()
          .required()
          .input
        .group

      .text('text1', 'Multiselect has Option 1')
        .setVisibilityFunction((formValues) => formValues.multiselect1Ids?.includes('1'))
        .validators()
          .required()
          .input
        .group

      .checkbox('check2', 'Multiselect has Option 2')
        .setVisibilityFunction((formValues) => formValues.multiselect1Ids?.includes('2'))
        .group

      .checkbox('check3', 'Multiselect has Option 3')
        .setVisibilityFunction((formValues) => formValues.multiselect1Ids?.includes('3'))
        .group

      .radioGroup('inspectionDataLoadBehavior', 'Método de carregamento', [
        { id: 'hephaestus', name: 'Via Hephaestus' },
        { id: 'spreadsheet', name: 'Via Upload de Planilha' },
      ])
        .setVisibilityFunction((formValues) => formValues.multiselect1Ids?.includes('3'))
        .overrideResponseFormat('Raw')
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildAllInputs(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .withNestedResponseKeySeparator('_')
    .disableFlattenResponse()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .text('info_input1', 'I\'m required', 'sample')
        .setLayout('EXTRA_SMALL', 4)
        .validators()
          .required()
          .input
        .group

      .checkbox('info_input3', 'I\'m required')
        .setLayout('EXTRA_SMALL', 4)
        .useLabel('Label Text')
        .validators()
          .required()
          .input
        .group

      .checkboxGroup('info_input4', 'I\'m required', [
        { id: '1', name: 'Option 1 1' },
        { id: '2', name: 'Option 2' },
        { id: '3', name: 'Option 3' },
      ])
        .setLayout('EXTRA_SMALL', 4)
        .validators()
          .input
        .group

      .calendar('info_input2', 'Date', DEMO_DEFAULT_DATE)
        .setLayout('EXTRA_SMALL', 4)
        .validators()
          .required()
          .input
        .group

      .dropdown('info_input6', 'I\'m required', [
        { id: '1', name: 'Option 1' },
        { id: '2', name: 'Option 2' },
        { id: '3', name: 'Option 3' },
      ])
        .validators()
          .required()
          .input
        .group

      .multiselect('info_input9', 'I\'m required', [
        { id: '1', name: 'Option 1' },
        { id: '2', name: 'Option 2' },
        { id: '3', name: 'Option 3' },
      ])
        .validators()
          .required()
          .input
        .group

      .colorPicker('info_input12', 'I\'m required')
        .validators()
          .required()
          .input
        .group

      .currency('metadata_input13', 'I\'m required')
        .validators()
          .required()
          .input
        .group

      .number('metadata_input14', 'Fraction Number')
        .setFraction(2, 2)
        .setLocale('pt-BR')
        .validators()
          .required()
          .input
        .group

      .radioGroup('metadata_input15', 'Radio', [
        { id: 'Nenhum', name: 'Nenhum' },
        { id: 'Irregularidade', name: 'Irregularidade' },
        { id: 'Tortuosidade', name: 'Tortuosidade' },
      ], 'Irregularidade')
        .validators()
          .required()
          .input
        .group

      .switch('metadata_input16', 'IsContracted')
        .validators()
          .required()
          .input
        .group

      .password('metadata_input21', 'Password')
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildCalendar(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .calendar('input1', 'I\'m not required')
        .group

      .calendar('input2', 'With default', DEMO_DEFAULT_DATE)
        .group

      .calendar('input3', 'I\'m required')
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildCheckbox(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .checkbox('input1', 'I\'m not required')
        .group

      .checkbox('input2', 'I\'m required')
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildCheckboxGroup(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .checkboxGroup('input1', 'I\'m required', [
        { id: '1', name: 'Option 1' },
        { id: '2', name: 'Option 2' },
        { id: '3', name: 'Option 3' },
      ])
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildDropdown(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .dropdown('input1', 'I\'m required', [
        { id: '1', name: 'Option 1' },
        { id: '2', name: 'Option 2' },
        { id: '3', name: 'Option 3' },
      ])
        .showFilter()
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildLinkedDropdown(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .disableFlattenResponse()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .dropdown('plant', 'Planta', [
        { id: 'A', name: 'Plant A' },
        { id: 'B', name: 'Plant B' },
      ], 'A')
        .validators()
          .required()
          .input
        .group

      .linkedDropdown('year', 'plant', 'Ano', [
        {
          parentId: 'A',
          data: [
            { id: 'A1', name: '2024' },
            { id: 'A2', name: '2025' },
          ],
        },
        {
          parentId: 'B',
          data: [
            { id: 'B1', name: '2024' },
            { id: 'B2', name: '2025' },
          ],
        },
      ], 'A1')
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildLinkedDropdownCustomBehavior(): FormConfig {
  const years = [
    { parentId: 'A', data: [{ id: 'A1', name: '2024' }, { id: 'A2', name: '2025' }] },
    { parentId: 'B', data: [{ id: 'B1', name: '2026' }, { id: 'B2', name: '2027' }] },
  ];

  return new SmzFormBuilder<unknown>()
    .withFormTestId('linked-dropdown-custom-behavior')
    .disableFlattenResponse()
    .setCustomBehavior((data, config, form) => {
      // Linked dropdown vazio: aplica a primeira opção da planta selecionada.
      const values = data.data as { plant?: { id: string }; year?: unknown };
      const options = years.find((x) => x.parentId === values.plant?.id)?.data ?? [];
      if (!values.year && options.length > 0) {
        form.get('year').patchValue(options[0], { emitEvent: false });
        config.context.cdf.markForCheck();
      }
    })
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .dropdown('plant', 'Planta', [
        { id: 'A', name: 'Plant A' },
        { id: 'B', name: 'Plant B' },
      ], 'B')
        .group

      .linkedDropdown('year', 'plant', 'Ano', years)
        .group

      .form
    .build();
}

function buildDropdownVisibilityCondition(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .dropdown('category', 'Category', [
        { id: 'A', name: 'General' },
        { id: 'B', name: 'Premium' },
        { id: 'C', name: 'Enterprise' },
      ], 'A')
        .validators()
          .required()
          .input
        .group

      .text('premiumNotes', 'Premium notes', '')
        .setVisibilityCondition('category', false, ['B'])
        .validators()
          .required()
          .input
        .group

      .text('paidPlanNotes', 'Notes for Premium or Enterprise', '')
        .setVisibilityCondition('category', false, ['B', 'C'])
        .group

      .form
    .build();
}

function buildVisibilityCascade(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .radioGroup('importRtiData', 'Import RTI data?', [
        { id: 'no', name: 'No' },
        { id: 'yes', name: 'Yes' },
      ], 'no')
        .group

      .radioGroup('rtiMappingBehavior', 'RTI mapping', [
        { id: 'new', name: 'Create new' },
        { id: 'existing', name: 'Continue from an existing one' },
      ], 'new')
        .setVisibilityCondition('importRtiData', false, ['yes'])
        .group

      .dropdown('existingPlanningWithRti', 'Choose a planning', [
        { id: 'p1', name: 'Planning 1' },
        { id: 'p2', name: 'Planning 2' },
      ])
        .setVisibilityCondition('rtiMappingBehavior', false, ['existing'])
        .group

      .form
    .build();
}

function buildVisibleDropdownCondition(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .checkbox('showRegion', 'Select a region', false)
        .group

      .dropdown('region', 'Region', [
        { id: 'br', name: 'Brazil' },
        { id: 'us', name: 'United States' },
        { id: 'eu', name: 'Europe' },
      ])
        .setVisibilityCondition('showRegion', false, [true])
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildDropdownVisibilityFunction(): FormConfig {
  return new SmzFormBuilder<{
    categoryId: string;
    premiumNotes: string;
    paidPlanNotes: string;
  }>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .dropdown('category', 'Category', [
        { id: 'A', name: 'General' },
        { id: 'B', name: 'Premium' },
        { id: 'C', name: 'Enterprise' },
      ], 'A')
        .validators()
          .required()
          .input
        .group

      .text('premiumNotes', 'Premium notes', '')
        .setVisibilityFunction((formValues) => formValues.categoryId === 'B')
        .validators()
          .required()
          .input
        .group

      .text('paidPlanNotes', 'Notes for Premium or Enterprise', '')
        .setVisibilityFunction((formValues) => ['B', 'C'].includes(formValues.categoryId))
        .group

      .form
    .build();
}

function buildVisibleDropdownFunction(): FormConfig {
  return new SmzFormBuilder<{
    showRegion: boolean;
    regionId: string;
  }>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .checkbox('showRegion', 'Select a region', false)
        .group

      .dropdown('region', 'Region', [
        { id: 'br', name: 'Brazil' },
        { id: 'us', name: 'United States' },
        { id: 'eu', name: 'Europe' },
      ])
        .setVisibilityFunction((formValues) => formValues.showRegion === true)
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildMultiselect(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .multiselect('input1', 'I\'m required', [
        { id: '1', name: 'Option 1' },
        { id: '2', name: 'Option 2' },
        { id: '3', name: 'Option 3' },
      ])
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildLinkedMultiselect(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .dropdown('input1', 'I\'m required', [
        { id: 'A', name: 'Group A' },
        { id: 'B', name: 'Group B' },
      ], 'B')
        .validators()
          .required()
          .input
        .group

      .linkedMultiselect('input2', 'input1', 'I\'m required', [
        {
          parentId: 'A',
          data: [
            { id: 'A1', name: 'Option A1' },
            { id: 'A2', name: 'Option A2' },
          ],
        },
        {
          parentId: 'B',
          data: [
            { id: 'B1', name: 'Option B1' },
            { id: 'B2', name: 'Option B2' },
          ],
        },
      ], ['B1', 'B2'])
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildColorPicker(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .colorPicker('input1', 'I\'m not required')
        .group

      .colorPicker('input2', 'I\'m required')
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildCurrency(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .currency('input1', 'I\'m not required')
        .group

      .currency('input2', 'I\'m required')
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildNumber(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .emitChangesOnFocusExit()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .number('input1', 'I\'m not required')
        .group

      .number('input2', 'I\'m required')
        .validators()
          .required()
          .input
        .group

      .number('input3', 'Fraction Number')
        .setFraction(2, 2)
        .setLocale('pt-BR')
        .group

      .form
    .build();
}

function buildRadioGroup(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .radioGroup('radio', 'Radio', [
        { id: 'Nenhum', name: 'Nenhum' },
        { id: 'Irregularidade', name: 'Irregularidade' },
        { id: 'Tortuosidade', name: 'Tortuosidade' },
      ], 'Irregularidade')
        .group

      .form
    .build();
}

function buildSwitch(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .switch('isContracted', 'IsContracted')
        .validators()
          .required()
          .input
        .group

      .switch('isContracted2', 'Disabled', true)
        .disable()
        .group

      .form
    .build();
}

function buildText(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .text('input1', 'I\'m not required')
        .group

      .text('input2', 'I\'m required', 'sample')
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildLabelHelpTooltipPopover(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .text('fieldWithHelp', 'With help (defaults)')
        .withHelp('Default question icon and blue hint class; position top.')
          .input
        .group

      .text('fieldWithHelpStyled', 'With help (customized)')
        .withHelp('You can override style class and tooltip position.')
          .withStyleClass('text-amber-600')
          .withPosition('right')
          .input
        .group

      .text('fieldCustomTooltip', 'Custom tooltip')
        .withCustomTooltip('Full control over icon CSS classes.')
          .withStyleClass('fa-solid fa-circle-info text-emerald-600')
          .withPosition('bottom')
          .input
        .group

      .text('fieldPopover', 'With popover')
        .withPopover('Popover accepts <strong>HTML</strong> content.')
          .withButtonIcon('fa-regular fa-circle-question')
          .withButtonStyleClass('p-button-secondary')
          .input
        .group

      .text('fieldConditionalTooltip', 'Conditional tooltip (type "show" to reveal)')
        .withConditionalTooltip((formValues: { fieldConditionalTooltip: string }) => formValues.fieldConditionalTooltip === 'show' ? 'Tooltip when the condition is met.' : null)
          .withStyleClass('fa-solid fa-exclamation-triangle text-purple-500')
          .withPosition('top')
          .input
        .group

      .form
    .build();
}

function buildTextButton(): FormConfig {
  return new SmzFormBuilder<{ key: string }>()
    .showMultipleErrorsMessages()
    .group('Chave correta: access')

      .textButton(
        'key',
        'Chave',
        '',
        (
          response: SmzFormsResponse<{ key: string }>,
          utils: SmzFormViewdata
        ): Observable<{ isValid: boolean, messages?: string[] }> => {
          if (response.data.key === 'access') {
            utils.updateInputValue('name', 'user.name');
            utils.updateInputValue('email', 'user@email.com');
            return of({ isValid: true });
          }
          utils.updateInputValue('name', '');
          utils.updateInputValue('email', '');
          return of({ isValid: false, messages: ['Chave inválida'] });
        }
      )
        .useLabel('Buscar')
        .validators()
          .required()
          .custom((control: UntypedFormControl): { [key: string]: unknown } => {
            if (control.value === '123') {
              return null;
            }
            return { testValidation: true };
          })
          .input
        .group

      .form

    .group('Preenchimento automático')

      .text('name', 'Nome')
        .disable()
        .validators()
          .required()
          .input
        .group

      .text('email', 'Email')
        .disable()
        .validators()
          .required()
          .email()
          .input
        .group

      .form
    .build();
}

function buildFile(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .text('input1', 'I\'m not required', 'Texto')
        .group

      .file('first', 'Confirmação First')
        .acceptImages()
        .validators()
          .required()
          .input
        .group

      .file('second', 'Confirmação Second')
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildListDialogCrud(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .list('input1', 'I\'m not required', ['Option 1', 'Option 2', 'Option 3'])
        .useDialogEditMode()
        .buttons()
          .add()
          .clear()
          .edit()
          .move()
          .remove()
          .sort()
          .list
        .group

      .form
    .build();
}

function buildListInlineCrud(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .list('input1', 'I\'m not required', ['Option 1', 'Option 2', 'Option 3'])
        .buttons()
          .add()
          .clear()
          .edit()
          .move()
          .remove()
          .sort()
          .list
        .group

      .form
    .build();
}

function buildPassword(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .password('password', 'Password')
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildPasswordWithConfirmation(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .password('password', 'Password')
        .validators()
          .required()
          .input
        .group

      .addPasswordConfirmation('password', 'Confirmation')
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildTagArea(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .tagArea('description', 'Descrição')
        .validators()
          .required()
          .input
        .setTagCharacters('<', '>')
        .addOption('#', [{ id: 'M0-10', value: 'M0-10' }])
        .group

      .form
    .build();
}

function buildMultipleGroups(): FormConfig {
  return new SmzFormBuilder<unknown>()
    .runCustomFunctionsOnLoad()
    .group('Main')
      .setLayout('EXTRA_SMALL', 12)

      .dropdown('input1', 'I\'m required', [
        { id: 'both', name: 'Show Both Groups' },
        { id: '1', name: 'Only Group 1' },
        { id: '2', name: 'Only Group 2' },
      ], 'both')
        .addGroupReaction<SimpleNamedEntity>('group1', (option) => option.id === '1' || option.id === 'both')
        .addGroupReaction<SimpleNamedEntity>('group2', (option) => option.id === '2' || option.id === 'both')
        .showFilter()
        .validators()
          .required()
          .input
        .group

      .form

    .group('Group 1', 'group1')
      .hide()
      .setLayout('EXTRA_SMALL', 6)

      .dropdown('country1', 'Países', [
        { id: '55e08b38-cec6-4063-acd0-25747f31dc59', name: 'Brazil' },
      ])
        .validators()
          .required()
          .input
        .group

      .form

    .group('Group 2', 'group2')
      .hide()
      .setLayout('EXTRA_SMALL', 6)

      .dropdown('country2', 'Países', [
        { id: '55e08b38-cec6-4063-acd0-25747f31dc59', name: 'Brazil' },
      ])
        .validators()
          .required()
          .input
        .group

      .form
    .build();
}

function buildValidatorUtilities(): FormConfig {
  /**
   * Altere para false e recompile o demo: chamadas dentro de .if()…endIf não rodam.
   * Avaliação em tempo de montagem do builder, não em tempo de execução do formulário.
   */
  const strictBuildTimeRules = true;

  return new SmzFormBuilder<{
    demoProductCode: string;
    demoOptionalNotes: string;
    demoNickname: string;
    demoWorkEmail: string;
  }>()
    .group()
      .setLayout('EXTRA_SMALL', 12)

      .text('demoProductCode', 'Código do produto', 'Ex.: AB12 (2–12 caracteres)')
        .setLayout('EXTRA_SMALL', 12)
        .validators()
          .length(2, 12)
          .if(strictBuildTimeRules)
            .required()
          .endIf
        .input
        .withHelp(
          'Sempre: .length(2, 12). Dentro de .if(strictBuildTimeRules): .required(). ' +
            'strictBuildTimeRules está em forms-use-cases.ts (recompile após mudar).'
        )
        .input
        .group

      .text('demoOptionalNotes', 'Notas opcionais', 'Pode ficar vazio — não é obrigatório')
        .setLayout('EXTRA_SMALL', 12)
        .validators()
        .input
        .withHelp(
          'Somente .validators().input — sem .required(). Mostra que chamar validators() ' +
            'não torna o campo obrigatório por causa do preset isRequired: false.'
        )
        .input
        .group

      .text('demoNickname', 'Apelido', 'Se strict = true: mín. 3 e máx. 32 caracteres')
        .setLayout('EXTRA_SMALL', 12)
        .validators()
          .if(strictBuildTimeRules)
            .length(3, 32)
          .endIf
        .input
        .withHelp(
          'Só aplica .length(3, 32) quando strictBuildTimeRules é true. ' +
            'Se false e recompilar, o campo não tem regra de tamanho.'
        )
        .input
        .group

      .text('demoWorkEmail', 'E-mail corporativo', 'Formato válido se preenchido')
        .setLayout('EXTRA_SMALL', 12)
        .validators()
          .if(strictBuildTimeRules)
            .email()
          .endIf
        .input
        .withHelp(
          'Dentro de .if(strictBuildTimeRules): .email() (valida formato quando há texto). ' +
            'Não chama .required() — vazio é aceito.'
        )
        .input
        .group

      .form
    .build();
}

// ────────────────────────────────────────────────────────
// Snippets
// ────────────────────────────────────────────────────────

const SNIPPET_VISIBILITY = `new SmzFormBuilder()
  .group()
    .multiselect('multiselect1', 'Multiselect', options, [])
      .validators().required().input
      .group
    .text('text1', 'Visible when Option 1 selected')
      .setVisibilityFunction((formValues) => formValues.multiselect1Ids?.includes('1'))
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_ALL_INPUTS = `new SmzFormBuilder<any>()
  .group()
    .text('info_input1', "I'm required", 'sample')
      .validators().required().input
      .group
    .checkbox('info_input3', "I'm required")
      .validators().required().input
      .group
    .calendar('info_input2', 'Date', new Date())
      .validators().required().input
      .group
    .dropdown('info_input6', "I'm required", options)
      .validators().required().input
      .group
    .multiselect('info_input9', "I'm required", options)
      .validators().required().input
      .group
    .currency('metadata_input13', "I'm required")
      .validators().required().input
      .group
    .radioGroup('metadata_input15', 'Radio', options, 'Irregularidade')
      .group
    .switch('metadata_input16', 'IsContracted')
      .validators().required().input
      .group
    .password('metadata_input21', 'Password')
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_CALENDAR = `new SmzFormBuilder<any>()
  .group()
    .calendar('input1', "I'm not required")
      .group
    .calendar('input2', 'With default', new Date())
      .group
    .calendar('input3', "I'm required")
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_CHECKBOX = `new SmzFormBuilder<any>()
  .group()
    .checkbox('input1', "I'm not required")
      .group
    .checkbox('input2', "I'm required")
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_CHECKBOX_GROUP = `new SmzFormBuilder<any>()
  .group()
    .checkboxGroup('input1', "I'm required", [
      { id: '1', name: 'Option 1' },
      { id: '2', name: 'Option 2' },
    ])
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_DROPDOWN = `new SmzFormBuilder<any>()
  .group()
    .dropdown('input1', "I'm required", options)
      .showFilter()
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_LINKED_DROPDOWN = `new SmzFormBuilder<any>()
  .disableFlattenResponse()
  .group()
    .dropdown('plant', 'Planta', plants, 'A')
      .validators().required().input
      .group
    .linkedDropdown('year', 'plant', 'Ano', linkedData, 'A1')
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_LINKED_DROPDOWN_CUSTOM_BEHAVIOR = `// Sem runCustomFunctionsOnLoad: o customBehavior roda quando o linked dropdown recebe as opções do pai.
new SmzFormBuilder<any>()
  .disableFlattenResponse()
  .setCustomBehavior((data, config, form) => {
    const options = years.find((x) => x.parentId === data.data.plant?.id)?.data ?? [];
    if (!data.data.year && options.length > 0) {
      form.get('year').patchValue(options[0], { emitEvent: false });
      config.context.cdf.markForCheck();
    }
  })
  .group()
    .dropdown('plant', 'Planta', plants, 'B').group
    .linkedDropdown('year', 'plant', 'Ano', years).group
    .form
  .build();`;

const SNIPPET_DROPDOWN_VISIBILITY_CONDITION = `// Show/hide fields from dropdown option ids (value compared to option.id).
// reversed=false → visible when the dropdown matches one of the conditions.
new SmzFormBuilder<any>()
  .group()
    .dropdown('category', 'Category', [
      { id: 'A', name: 'General' },
      { id: 'B', name: 'Premium' },
      { id: 'C', name: 'Enterprise' },
    ], 'A')
      .validators().required().input
      .group
    .text('premiumNotes', 'Premium notes', '')
      .setVisibilityCondition('category', false, ['B'])
      .validators().required().input
      .group
    .text('paidPlanNotes', 'Notes for Premium or Enterprise', '')
      .setVisibilityCondition('category', false, ['B', 'C'])
      .group
    .form
  .build();`;

const SNIPPET_VISIBILITY_CASCADE = `// Chained visibility: hiding the first input hides the whole chain; showing it again
// re-evaluates the dependents from the current value of each control.
new SmzFormBuilder<any>()
  .group()
    .radioGroup('importRtiData', 'Import RTI data?', [{ id: 'no', name: 'No' }, { id: 'yes', name: 'Yes' }], 'no')
      .group
    .radioGroup('rtiMappingBehavior', 'RTI mapping', [{ id: 'new', name: 'Create new' }, { id: 'existing', name: 'Continue from an existing one' }], 'new')
      .setVisibilityCondition('importRtiData', false, ['yes'])
      .group
    .dropdown('existingPlanningWithRti', 'Choose a planning', options)
      .setVisibilityCondition('rtiMappingBehavior', false, ['existing'])
      .group
    .form
  .build();`;

const SNIPPET_VISIBLE_DROPDOWN_CONDITION = `// setVisibilityCondition on the dropdown itself (driven by another control).
new SmzFormBuilder<any>()
  .group()
    .checkbox('showRegion', 'Select a region', false)
      .group
    .dropdown('region', 'Region', [
      { id: 'br', name: 'Brazil' },
      { id: 'us', name: 'United States' },
      { id: 'eu', name: 'Europe' },
    ])
      .setVisibilityCondition('showRegion', false, [true])
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_DROPDOWN_VISIBILITY_FUNCTION = `// Same idea as setVisibilityCondition, using a function over flattened form values.
// With flattenResponse, dropdown id is available as categoryId.
new SmzFormBuilder<any>()
  .group()
    .dropdown('category', 'Category', [
      { id: 'A', name: 'General' },
      { id: 'B', name: 'Premium' },
      { id: 'C', name: 'Enterprise' },
    ], 'A')
      .validators().required().input
      .group
    .text('premiumNotes', 'Premium notes', '')
      .setVisibilityFunction((formValues) => formValues.categoryId === 'B')
      .validators().required().input
      .group
    .text('paidPlanNotes', 'Notes for Premium or Enterprise', '')
      .setVisibilityFunction((formValues) => ['B', 'C'].includes(formValues.categoryId))
      .group
    .form
  .build();`;

const SNIPPET_VISIBLE_DROPDOWN_FUNCTION = `// setVisibilityFunction on the dropdown itself (driven by another control).
new SmzFormBuilder<any>()
  .group()
    .checkbox('showRegion', 'Select a region', false)
      .group
    .dropdown('region', 'Region', [
      { id: 'br', name: 'Brazil' },
      { id: 'us', name: 'United States' },
      { id: 'eu', name: 'Europe' },
    ])
      .setVisibilityFunction((formValues) => formValues.showRegion === true)
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_MULTISELECT = `new SmzFormBuilder<any>()
  .group()
    .multiselect('input1', "I'm required", options)
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_LINKED_MULTISELECT = `new SmzFormBuilder<any>()
  .group()
    .dropdown('input1', 'Parent', parentOptions, 'B')
      .validators().required().input
      .group
    .linkedMultiselect('input2', 'input1', 'Child', linkedData, ['B1', 'B2'])
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_COLOR_PICKER = `new SmzFormBuilder<any>()
  .group()
    .colorPicker('input1', "I'm not required")
      .group
    .colorPicker('input2', "I'm required")
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_CURRENCY = `new SmzFormBuilder<any>()
  .group()
    .currency('input1', "I'm not required")
      .group
    .currency('input2', "I'm required")
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_NUMBER = `new SmzFormBuilder<any>()
  .emitChangesOnFocusExit()
  .group()
    .number('input1', "I'm not required")
      .group
    .number('input2', "I'm required")
      .validators().required().input
      .group
    .number('input3', 'Fraction')
      .setFraction(2, 2)
      .setLocale('pt-BR')
      .group
    .form
  .build();`;

const SNIPPET_RADIO_GROUP = `new SmzFormBuilder<any>()
  .group()
    .radioGroup('radio', 'Radio', [
      { id: 'A', name: 'Option A' },
      { id: 'B', name: 'Option B' },
    ], 'A')
      .group
    .form
  .build();`;

const SNIPPET_SWITCH = `new SmzFormBuilder<any>()
  .group()
    .switch('isContracted', 'IsContracted')
      .validators().required().input
      .group
    .switch('disabled', 'Disabled', true)
      .disable()
      .group
    .form
  .build();`;

const SNIPPET_TEXT = `new SmzFormBuilder<any>()
  .group()
    .text('input1', "I'm not required")
      .group
    .text('input2', "I'm required", 'sample')

      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_LABEL_HELP_TOOLTIP_POPOVER = `new SmzFormBuilder<any>()
  .group()
    .text('fieldWithHelp', 'With help (defaults)')
      .withHelp('Default question icon and blue hint class.')
        .input
      .group
    .text('fieldWithHelpStyled', 'With help (customized)')
      .withHelp('Override style class and position.')
        .withStyleClass('text-amber-600')
        .withPosition('right')
        .input
      .group
    .text('fieldCustomTooltip', 'Custom tooltip')
      .withCustomTooltip('Full control over icon classes.')
        .withStyleClass('fa-solid fa-circle-info text-emerald-600')
        .withPosition('bottom')
        .input
      .group
    .text('fieldPopover', 'With popover')
      .withPopover('HTML <strong>content</strong>.')
        .withButtonIcon('fa-regular fa-circle-question')
        .withButtonStyleClass('p-button-secondary')
        .input
      .group
    .text('fieldConditionalTooltip', 'Conditional tooltip (type "show" to reveal)')
      .withConditionalTooltip((formValues: { fieldConditionalTooltip: string }) => formValues.fieldConditionalTooltip === 'show' ? 'Tooltip when the condition is met.' : null)
        .withStyleClass('fa-solid fa-exclamation-triangle text-purple-500')
        .withPosition('top')
        .input
      .group
    .form
  .build();`;

const SNIPPET_TEXT_BUTTON = `new SmzFormBuilder<any>()
  .showMultipleErrorsMessages()
  .group('Chave correta: access')
    .textButton('key', 'Chave', '', callback)
      .useLabel('Buscar')
      .validators().required().input
      .group
    .form
  .group('Preenchimento automático')
    .text('name', 'Nome')
      .disable()
      .group
    .text('email', 'Email')
      .disable()
      .group
    .form
  .build();`;

const SNIPPET_FILE = `new SmzFormBuilder<any>()
  .group()
    .file('first', 'File')
      .acceptImages()
      .validators().required().input
      .group
    .file('second', 'Second')
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_LIST_DIALOG = `new SmzFormBuilder<any>()
  .group()
    .list('input1', 'List', ['Option 1', 'Option 2'])
      .useDialogEditMode()
      .buttons()
        .add().clear().edit().move().remove().sort()
        .list
      .group
    .form
  .build();`;

const SNIPPET_LIST_INLINE = `new SmzFormBuilder<any>()
  .group()
    .list('input1', 'List', ['Option 1', 'Option 2'])
      .buttons()
        .add().clear().edit().move().remove().sort()
        .list
      .group
    .form
  .build();`;

const SNIPPET_PASSWORD = `new SmzFormBuilder<any>()
  .group()
    .password('password', 'Password')
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_PASSWORD_CONFIRMATION = `new SmzFormBuilder<any>()
  .group()
    .password('password', 'Password')
      .validators().required().input
      .group
    .addPasswordConfirmation('password', 'Confirmation')
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_TAG_AREA = `new SmzFormBuilder<any>()
  .group()
    .tagArea('description', 'Descrição')
      .validators().required().input
      .setTagCharacters('<', '>')
      .addOption('#', [{ id: 'M0-10', value: 'M0-10' }])
      .group
    .form
  .build();`;

const SNIPPET_MULTIPLE_GROUPS = `new SmzFormBuilder<any>()
  .runCustomFunctionsOnLoad()
  .group('Main')
    .dropdown('input1', 'Choose', options, 'both')
      .addGroupReaction('group1', (opt) => opt.id === '1' || opt.id === 'both')
      .addGroupReaction('group2', (opt) => opt.id === '2' || opt.id === 'both')
      .showFilter()
      .validators().required().input
      .group
    .form
  .group('Group 1', 'group1')
    .hide()
    .dropdown('country1', 'Países', countries)
      .validators().required().input
      .group
    .form
  .group('Group 2', 'group2')
    .hide()
    .dropdown('country2', 'Países', countries)
      .validators().required().input
      .group
    .form
  .build();`;

const SNIPPET_VALIDATOR_UTILITIES = `// strictBuildTimeRules: evaluated when the spec is built (change + rebuild), not when the user types.
const strictBuildTimeRules = true;

new SmzFormBuilder()
  .group()
    .text('demoProductCode', 'Código do produto', 'AB12')
      .validators()
        .length(2, 12)
        .if(strictBuildTimeRules)
          .required()
        .endIf
      .input
      .withHelp('Tooltip explica o padrão .if / .endIf nos validators')
      .input
      .group
    .text('demoOptionalNotes', 'Notas opcionais', '')
      .validators().input
      .group
  .form
  .build();`;

export const FORMS_USE_CASES: FormUseCase[] = [
  {
    id: 'visibility-condition',
    title: 'Visibility condition',
    getConfig: buildVisibilityCondition,
    snippet: SNIPPET_VISIBILITY,
  },
  {
    id: 'visibility-cascade',
    title: 'Visibility condition (cascade)',
    getConfig: buildVisibilityCascade,
    snippet: SNIPPET_VISIBILITY_CASCADE,
  },
  {
    id: 'validator-utilities',
    title: 'Validators: if / endIf (build-time)',
    getConfig: buildValidatorUtilities,
    snippet: SNIPPET_VALIDATOR_UTILITIES,
  },
  {
    id: 'all-inputs',
    title: 'All inputs',
    getConfig: buildAllInputs,
    snippet: SNIPPET_ALL_INPUTS,
  },
  {
    id: 'calendar',
    title: 'Calendar',
    getConfig: buildCalendar,
    snippet: SNIPPET_CALENDAR,
  },
  {
    id: 'checkbox',
    title: 'Checkbox',
    getConfig: buildCheckbox,
    snippet: SNIPPET_CHECKBOX,
  },
  {
    id: 'checkbox-group',
    title: 'Checkbox group',
    getConfig: buildCheckboxGroup,
    snippet: SNIPPET_CHECKBOX_GROUP,
  },
  {
    id: 'dropdown',
    title: 'Dropdown',
    getConfig: buildDropdown,
    snippet: SNIPPET_DROPDOWN,
  },
  {
    id: 'linked-dropdown',
    title: 'Linked dropdown',
    getConfig: buildLinkedDropdown,
    snippet: SNIPPET_LINKED_DROPDOWN,
  },
  {
    id: 'dropdown-visibility-condition',
    title: 'Dropdown visibility condition',
    getConfig: buildDropdownVisibilityCondition,
    snippet: SNIPPET_DROPDOWN_VISIBILITY_CONDITION,
  },
  {
    id: 'visible-dropdown-condition',
    title: 'Visible dropdown (setVisibilityCondition)',
    getConfig: buildVisibleDropdownCondition,
    snippet: SNIPPET_VISIBLE_DROPDOWN_CONDITION,
  },
  {
    id: 'dropdown-visibility-function',
    title: 'Dropdown visibility function',
    getConfig: buildDropdownVisibilityFunction,
    snippet: SNIPPET_DROPDOWN_VISIBILITY_FUNCTION,
  },
  {
    id: 'visible-dropdown-function',
    title: 'Visible dropdown (setVisibilityFunction)',
    getConfig: buildVisibleDropdownFunction,
    snippet: SNIPPET_VISIBLE_DROPDOWN_FUNCTION,
  },
  {
    id: 'multiselect',
    title: 'Multiselect',
    getConfig: buildMultiselect,
    snippet: SNIPPET_MULTISELECT,
  },
  {
    id: 'linked-multiselect',
    title: 'Linked multiselect',
    getConfig: buildLinkedMultiselect,
    snippet: SNIPPET_LINKED_MULTISELECT,
  },
  {
    id: 'color-picker',
    title: 'Color picker',
    getConfig: buildColorPicker,
    snippet: SNIPPET_COLOR_PICKER,
  },
  {
    id: 'currency',
    title: 'Currency',
    getConfig: buildCurrency,
    snippet: SNIPPET_CURRENCY,
  },
  {
    id: 'number',
    title: 'Number',
    getConfig: buildNumber,
    snippet: SNIPPET_NUMBER,
  },
  {
    id: 'radio-group',
    title: 'Radio group',
    getConfig: buildRadioGroup,
    snippet: SNIPPET_RADIO_GROUP,
  },
  {
    id: 'switch',
    title: 'Switch',
    getConfig: buildSwitch,
    snippet: SNIPPET_SWITCH,
  },
  {
    id: 'text',
    title: 'Text',
    getConfig: buildText,
    snippet: SNIPPET_TEXT,
  },
  {
    id: 'label-help-tooltip-popover',
    title: 'Help, custom tooltip & popover',
    getConfig: buildLabelHelpTooltipPopover,
    snippet: SNIPPET_LABEL_HELP_TOOLTIP_POPOVER,
  },
  {
    id: 'text-button',
    title: 'Text button',
    getConfig: buildTextButton,
    snippet: SNIPPET_TEXT_BUTTON,
  },
  {
    id: 'file',
    title: 'File',
    getConfig: buildFile,
    snippet: SNIPPET_FILE,
  },
  {
    id: 'list-dialog-crud',
    title: 'List (dialog CRUD)',
    getConfig: buildListDialogCrud,
    snippet: SNIPPET_LIST_DIALOG,
  },
  {
    id: 'list-inline-crud',
    title: 'List (inline CRUD)',
    getConfig: buildListInlineCrud,
    snippet: SNIPPET_LIST_INLINE,
  },
  {
    id: 'password',
    title: 'Password',
    getConfig: buildPassword,
    snippet: SNIPPET_PASSWORD,
  },
  {
    id: 'password-with-confirmation',
    title: 'Password with confirmation',
    getConfig: buildPasswordWithConfirmation,
    snippet: SNIPPET_PASSWORD_CONFIRMATION,
  },
  {
    id: 'tag-area',
    title: 'Tag area',
    getConfig: buildTagArea,
    snippet: SNIPPET_TAG_AREA,
  },
  {
    id: 'multiple-groups',
    title: 'Multiple groups',
    getConfig: buildMultipleGroups,
    snippet: SNIPPET_MULTIPLE_GROUPS,
  },
  {
    id: 'linked-dropdown-custom-behavior',
    title: 'Linked dropdown + customBehavior (sem runCustomFunctionsOnLoad)',
    getConfig: buildLinkedDropdownCustomBehavior,
    snippet: SNIPPET_LINKED_DROPDOWN_CUSTOM_BEHAVIOR,
  },
];
