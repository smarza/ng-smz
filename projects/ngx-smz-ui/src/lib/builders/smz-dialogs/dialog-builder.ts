import { BehaviorSubject, Observable } from 'rxjs';
import { ComponentData, ComponentDataBase } from '../../common/modules/inject-content/models/injectable.model';
import { SmzFormBuilder } from '../smz-forms/form-builder';
import { getSmzTemplate } from '../smz-forms/form-group-builder';
import { SmzForm } from '../../modules/smz-forms/models/smz-forms';
import { SmzDialog, SmzDialogFeature } from '../../modules/smz-dialogs/models/smz-dialogs';
import { SmzDialogButtonsBuilder } from './dialog-buttons-builder';
import { SmzDialogUiDefinitionBuilder } from './dialog-ui-definition-builder';
import { SmzTableState } from '../../modules/smz-tables/models/table-state';
import { SmzDocumentState } from '../../modules/smz-documents/models/smz-document';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzPresetTypes } from '../../modules/smz-dialogs/models/smz-presets';
import { SmzDialogOverlayPanelBuilder } from './dialog-overlay-panel-builder';
import { SmzUiGuidesState } from '../../standalones/smz-ui-guides/models/smz-ui-guides-state';
import { GlobalInjector } from '../../common/services/global-injector';
import { Type } from '@angular/core';

/** Literal class strings so Tailwind JIT can detect and emit arbitrary min-height utilities. */
const smzDialogMinHeightClassByViewportPercent: Record<
  50 | 60 | 65 | 70 | 75 | 80 | 85 | 90,
  string
> = {
  50: 'min-h-[50vh]',
  60: 'min-h-[60vh]',
  65: 'min-h-[65vh]',
  70: 'min-h-[70vh]',
  75: 'min-h-[75vh]',
  80: 'min-h-[80vh]',
  85: 'min-h-[85vh]',
  90: 'min-h-[90vh]',
};

/**
 * Fluent builder for a modal (or inline) dialog: title, feature stack (form, table, custom component, …),
 * and button/callback configuration. Chains to {@link SmzFormBuilder} for form content via
 * {@link SmzDialogBuilder.form} — that is the recommended entry to compose form UIs that open in dialogs.
 */
export class SmzDialogBuilder<TResponse> extends SmzBuilderUtilities<SmzDialogBuilder<TResponse>> {
  protected override that = this;
  private defaultConfig = GlobalInjector.config.dialogs;
  public dialogState: SmzDialog<TResponse> = {
    title: null,
    callbacks: {
      onCancel: null,
      onClose: null,
      onConfirm: null,
      onOk: null,
      onSaveAction: null,
      postProcessResponse: null
    },
    customButtons: [],
    customButtonsOrder: 'last',
    topbarButtons: [],
    behaviors: {
      showCancelButton: true,
      showConfirmButton: true,
      showCloseButton: true,
      showOkButton: false,
      showSaveButton: false,
      confirmOnEnter: false,
      showMaximizeButton: false,
      openMaximized: false,
      hideRestoreButton: false,
      showMinimizeButton: false,
      minimizeLabel: null,
      minimizeDockImagePath: 'assets/images/dock/dialog.svg',
      useAdvancedResponse: false,
      closeOnEscape: false,
      showHeader: true,
      showFooter: true,
      dismissableMask: false,
      contentPadding: '1.5em',
      baseZIndex: 0,
      includeComponentResponses: false,
      showAsLinkedOverlayPanel: false,
      autoFocus: true,
      ...this.defaultConfig?.dialogs?.behaviors
    },
    builtInButtons: {
      confirmName: 'CONFIRMAR',
      confirmDependsOnValidation: true,
      cancelName: 'CANCELAR',
      cancelClass: 'p-button-outlined',
      okName: 'OK',
      okDependsOnValidation: false,
      ...this.defaultConfig?.dialogs?.builtInButtons
    },
    dialogTemplate:  {
      extraSmall: { row: 'col-12' },
      large: { row: 'col-8' },
      extraLarge: { row: 'col-6' },
      ...this.defaultConfig?.dialogs?.dialogTemplate
    },
    presetId: null,
    features: [],
    contentClass: '',
    featureContainerClass: null,
    contentStyleClass: ''
  };

  public createdByUiDefinitions = false;

  /**
   * Sets {@link SmzDialog.dialogTestId}: exposed as hierarchical `data-testid` values on the dialog shell.
   * Pass a blank string to clear a previously set id.
   */
  public withDialogTestId(testId: string): SmzDialogBuilder<TResponse> {
    const trimmed = testId?.trim();

    if (trimmed === '' || trimmed === undefined) {
      this.dialogState.dialogTestId = undefined;
    }
    else {
      this.dialogState.dialogTestId = trimmed;
    }

    return this;
  }

  /** Shown in the dialog header. Pass `null` to clear the title. */
  public setTitle(title: string | null = null): SmzDialogBuilder<TResponse> {
    this.dialogState.title = title;
    return this;
  }

  public useAdvancedResponse(): SmzDialogBuilder<TResponse> {
    this.dialogState.behaviors.useAdvancedResponse = true;
    return this;
  }

  public closeOnEscape(): SmzDialogBuilder<TResponse> {
    this.dialogState.behaviors.closeOnEscape = true;
    return this;
  }

  public allowMaximize(): SmzDialogBuilder<TResponse> {
    this.dialogState.behaviors.showMaximizeButton = true;
    return this;
  }

  public openMaximized(): SmzDialogBuilder<TResponse> {
    this.dialogState.behaviors.openMaximized = true;
    return this;
  }

  public disableAutoFocus(): SmzDialogBuilder<TResponse> {
    this.dialogState.behaviors.autoFocus = false;
    return this;
  }

  public hideRestoreButton(): SmzDialogBuilder<TResponse> {

    if (this.dialogState.behaviors.showMaximizeButton) {
      throw new Error('You cannot set hide restore button \'hideRestoreButton\' on maximizable dialogs.');
    }

    this.dialogState.behaviors.hideRestoreButton = true;
    return this;
  }

  public allowMinimize(label?: string): SmzDialogBuilder<TResponse> {
    this.dialogState.behaviors.showMinimizeButton = true;
    this.dialogState.behaviors.minimizeLabel = label;
    return this;
  }

  public setMinimizeDockImage(imagePath: string): SmzDialogBuilder<TResponse> {
    this.dialogState.behaviors.minimizeDockImagePath = imagePath;
    return this;
  }

  public setMinHeight(percentageOfScreen: 50 | 60 | 65 | 70 | 75 | 80 | 85 | 90): SmzDialogBuilder<TResponse> {
    this.dialogState.containerStyleClass = smzDialogMinHeightClassByViewportPercent[percentageOfScreen];
    return this;
  }

  public overrideFeatureContainerStyles(styleClassParam: string): SmzDialogBuilder<TResponse> {
    this.dialogState.featureContainerClass = styleClassParam;
    return this;
  }
  public setContainerStyles(styleClassParam: string): SmzDialogBuilder<TResponse> {
    this.dialogState.contentStyleClass = styleClassParam;
    return this;
  }

  public hideHeader(): SmzDialogBuilder<TResponse> {
    this.dialogState.behaviors.showHeader = false;
    return this;
  }

  public hideFooter(): SmzDialogBuilder<TResponse> {
    this.dialogState.behaviors.showFooter = false;
    return this;
  }

  public dismissableMask(): SmzDialogBuilder<TResponse> {
    this.dialogState.behaviors.dismissableMask = true;
    return this;
  }

  public confirmOnEnter(): SmzDialogBuilder<TResponse> {
    this.dialogState.behaviors.confirmOnEnter = true;
    return this;
  }

  public padding(padding: string): SmzDialogBuilder<TResponse> {
    this.dialogState.behaviors.contentPadding = padding;
    return this;
  }

  public baseZIndex(zIndex: number): SmzDialogBuilder<TResponse> {
    this.dialogState.behaviors.baseZIndex = zIndex;
    return this;
  }

  public includeComponentResponses(): SmzDialogBuilder<TResponse> {
    this.dialogState.behaviors.includeComponentResponses = true;
    return this;
  }

  public onSave(callback: (dialog: SmzDialog<TResponse>) => void): SmzDialogBuilder<TResponse> {
    this.dialogState.callbacks.onSaveAction = callback;
    return this;
  }

  public postProcessResponse(callback: (data: TResponse, dialog: SmzDialog<TResponse>) => TResponse): SmzDialogBuilder<TResponse> {
    this.dialogState.callbacks.postProcessResponse = callback;
    return this;
  }

  public setLayout(breakpoint: 'EXTRA_SMALL' | 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE',
    colType: 'col-1' | 'col-2' | 'col-3' | 'col-4' | 'col-5' | 'col-6' | 'col-7' | 'col-8' | 'col-9' | 'col-10' | 'col-11' | 'col-12' = null): SmzDialogBuilder<TResponse> {
    const template = getSmzTemplate(breakpoint, colType) as Record<string, unknown>;
    this.dialogState.dialogTemplate = { ...this.dialogState.dialogTemplate, ...template };
    return this;
  }

  public setPreset(preset: SmzPresetTypes): SmzDialogBuilder<TResponse> {
    this.dialogState.presetId = preset;
    return this;
  }

  public useAsOverlayPanel(elementId: string, guideState: SmzUiGuidesState): SmzDialogOverlayPanelBuilder<TResponse> {
    this.dialogState.behaviors.showAsLinkedOverlayPanel = true;
    return new SmzDialogOverlayPanelBuilder(this, elementId, guideState);
  }

  public buttons(): SmzDialogButtonsBuilder<TResponse> {
    return new SmzDialogButtonsBuilder(this);
  }

  /**
   * Start dialog construction from a server-side UI definition. Mutually exclusive with manual
   * `form()` / `component()` / … chains until the definition layer finishes hydrating state.
   */
  public fromUiDefinition(entityName: string): SmzDialogUiDefinitionBuilder<TResponse> {
    this.createdByUiDefinitions = true;
    return new SmzDialogUiDefinitionBuilder(this, entityName);
  }

  /**
   * Appends a **form** feature and returns {@link SmzFormBuilder} to define groups/controls in the
   * usual way. **Primary entry** for “dialog + form” product flows. Pass a prebuilt {@link SmzForm} to
   * edit existing state, or omit/`null` to start an empty form model owned by the returned builder.
   */
  public form(form: SmzForm<TResponse> = null): SmzFormBuilder<TResponse> {
    if (this.createdByUiDefinitions) {
      const firstFeature = this.dialogState.features[0];
      const formBuilder = new SmzFormBuilder(this, firstFeature.data as SmzForm<TResponse>);
      return formBuilder;
    }

    const formFeature: SmzDialogFeature = {
      type: 'form',
      data: form !== null && form !== undefined ? form : { groups: [] },
    };

    this.dialogState.features.push(formFeature);

    if (form === null || form === undefined) {
      const formBuilder = new SmzFormBuilder(this);
      formFeature.data = formBuilder.formState;
      return formBuilder;
    }
    return new SmzFormBuilder(this, form);
  }

  /**
   * Like {@link form} but returns {@link SmzDialogFormBuilder} to set layout on the form feature
   * container before calling {@link SmzDialogFormBuilder.form} for the {@link SmzFormBuilder} chain.
   */
  public formFeature(): SmzDialogFormBuilder<TResponse> {
    const formFeatureItem: SmzDialogFeature = {
      type: 'form',
      data: { groups: [] },
    };

    this.dialogState.features.push(formFeatureItem);

    return new SmzDialogFormBuilder(this, formFeatureItem);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public component(component: ComponentDataBase | any): SmzDialogComponentBuilder<TResponse> {
    const compFeature: SmzDialogFeature = {
      type: 'component',
      data: { component: component as unknown as Type<unknown>, inputs: [], outputs: [] },
    };
    this.dialogState.features.push(compFeature);
    return new SmzDialogComponentBuilder(this, compFeature);
  }

  public message(message: string | string[]): SmzDialogBuilder<TResponse> {
    const feature: SmzDialogFeature = {
      type: 'message',
      data: message,
    };

    this.dialogState.features.push(feature);
    return this;
  }

  public messageFromSubject(message: BehaviorSubject<string[]>): SmzDialogBuilder<TResponse> {
    const feature: SmzDialogFeature = {
      type: 'messageFromSubject',
      data: message,
    };

    this.dialogState.features.push(feature);
    return this;
  }

  public html(html: string[]): SmzDialogBuilder<TResponse> {
    const feature: SmzDialogFeature = {
      type: 'html',
      data: html,
    };
    this.dialogState.features.push(feature);
    return this;
  }

  public markdown(mdData: string): SmzDialogBuilder<TResponse> {
    const feature: SmzDialogFeature = {
      type: 'markdown',
      data: mdData,
    };
    this.dialogState.features.push(feature);
    return this;
  }

  public table(items$: Observable<unknown>, state: SmzTableState): SmzDialogBuilder<TResponse> {
    const tableData: { items$: Observable<unknown>; state: SmzTableState } = { items$, state };
    const tableFeature: SmzDialogFeature = {
      type: 'table',
      data: tableData as unknown as SmzDialogFeature['data'],
    };
    this.dialogState.features.push(tableFeature);
    return this;
  }

  public tableFeature(items$: Observable<unknown>): SmzDialogTableBuilder<TResponse> {
    const tableFeatureItem: SmzDialogFeature = {
      type: 'table',
      data: { items$, state: null } as unknown as SmzDialogFeature['data'],
    };

    this.dialogState.features.push(tableFeatureItem);

    return new SmzDialogTableBuilder(this, tableFeatureItem);
  }

  public document(state: SmzDocumentState): SmzDialogBuilder<TResponse> {
    const docData: { state: SmzDocumentState } = { state };
    const docFeature: SmzDialogFeature = {
      type: 'document',
      data: docData as unknown as SmzDialogFeature['data'],
    };
    this.dialogState.features.push(docFeature);
    return this;
  }

  public debugMode(): SmzDialogBuilder<TResponse> {
    this.dialogState.isDebug = true;
    return this;
  }

  public build(): SmzDialog<TResponse> {
    if (this.dialogState.isDebug) {
      // eslint-disable-next-line no-console -- debug mode
      console.log(this.dialogState);
    }

    return this.dialogState;
  }
}

export class SmzDialogComponentBuilder<TResponse> {
  constructor(public dialogBuilderRef: SmzDialogBuilder<TResponse>, public feature: SmzDialogFeature) {
  }

  public addInput(input: string, data: unknown): SmzDialogComponentBuilder<TResponse> {
    (this.feature.data as ComponentData).inputs.push({input, data});
    return this;
  }

  public addOutput(output: string, callback: (data: unknown) => void): SmzDialogComponentBuilder<TResponse> {
    (this.feature.data as ComponentData).outputs.push({output, callback});
    return this;
  }

  public setLayout(breakpoint: 'EXTRA_SMALL' | 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE',
    colType: 'col-1' | 'col-2' | 'col-3' | 'col-4' | 'col-5' | 'col-6' | 'col-7' | 'col-8' | 'col-9' | 'col-10' | 'col-11' | 'col-12' = null): SmzDialogComponentBuilder<TResponse> {
    const template = getSmzTemplate(breakpoint, colType) as Record<string, unknown>;
    this.feature.template = { ...this.feature.template, ...template };
    return this;
  }

  public get dialog(): SmzDialogBuilder<TResponse> {
    return this.dialogBuilderRef;
  }
}

export class SmzDialogFormBuilder<TResponse> {
  constructor(public dialogBuilderRef: SmzDialogBuilder<TResponse>, public feature: SmzDialogFeature) {
  }

  public setLayout(breakpoint: 'EXTRA_SMALL' | 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE',
    colType: 'col-1' | 'col-2' | 'col-3' | 'col-4' | 'col-5' | 'col-6' | 'col-7' | 'col-8' | 'col-9' | 'col-10' | 'col-11' | 'col-12' = null): SmzDialogFormBuilder<TResponse> {
    const template = getSmzTemplate(breakpoint, colType) as Record<string, unknown>;
    this.feature.template = { ...this.feature.template, ...template };
    return this;
  }

  public form(): SmzFormBuilder<TResponse> {
    const formBuilder = new SmzFormBuilder(this.dialogBuilderRef);
    this.feature.data = formBuilder.formState;
    return formBuilder;
  }


  public get dialog(): SmzDialogBuilder<TResponse> {
    return this.dialogBuilderRef;
  }
}

export class SmzDialogTableBuilder<TResponse> {
  constructor(public dialogBuilderRef: SmzDialogBuilder<TResponse>, public feature: SmzDialogFeature) {
  }

  public setLayout(breakpoint: 'EXTRA_SMALL' | 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE',
    colType: 'col-1' | 'col-2' | 'col-3' | 'col-4' | 'col-5' | 'col-6' | 'col-7' | 'col-8' | 'col-9' | 'col-10' | 'col-11' | 'col-12' = null): SmzDialogTableBuilder<TResponse> {
    const template = getSmzTemplate(breakpoint, colType) as Record<string, unknown>;
    this.feature.template = { ...this.feature.template, ...template };
    return this;
  }

  public addState(state: SmzTableState): SmzDialogTableBuilder<TResponse> {
    (this.feature.data as { state?: SmzTableState }).state = state;
    return this;
  }

  public get dialog(): SmzDialogBuilder<TResponse> {
    return this.dialogBuilderRef;
  }
}
