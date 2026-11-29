import { SmzForm } from '../../smz-forms/models/smz-forms';
import { ComponentData } from '../../../common/modules/inject-content/models/injectable.model';
import { SmzDialogButtonsPreset } from '../smz-dialogs.config';
import { SmzTemplate } from '../../../common/models/templates';
import { SmzFormsBehaviorsConfig } from '../../smz-forms/models/behaviors';
import { SmzPresetTypes } from './smz-presets';
import { DynamicDialogConfig } from '../dynamicdialog/dynamicdialog-config';
import { BehaviorSubject, Observable } from 'rxjs';
import { SmzUiGuidesState, SmzUiGuidesStep } from '../../../standalones/smz-ui-guides/models/smz-ui-guides-state';
import { Message } from '../../smz-toast/toast';

export class SmzDynamicDialogConfig extends DynamicDialogConfig {
  public declare data?: SmzDialog<unknown>;
}

export interface SmzDialog<T>
{
    isDebug?: boolean;
    /**
    * Uso privado da lib. Não mexer.
    */
    _context?: SmzDialogContext<T>;
    /**
    * Título do Dialogo
    */
    title?: string;
    /**
    * Callbacks
    */
    callbacks?: SmzDialogCallbacks<T>;
    /**
    * Comportamento referente as funcionalidades do dialogo
    */
    behaviors?: SmzDialogBehaviors;
    /**
    * Configuração para os casos onde o dialog será aberto como um overlaypanel
    */
    overlayPanel?: SmzDialogOverlayPanel;
    /**
    * Botões padrões
    */
    builtInButtons?: SmzDialogButtonsPreset;
    /**
    * As Features são blocos que compoem o conteúdo do dialogo.
    */
    features: SmzDialogFeature[];
    /**
    * Criar botões customizados extras.
    */
    customButtons?: SmzDialogCustomButton<T>[];
    /**
    * Ordem que os botões customizados irão aparecer em relação aos botões padrões.
    */
    customButtonsOrder?: 'first' | 'last';
    /**
    * Responsividade e largura do Dialogo na tela.
    */
    /**
    * Criar botões customizados extras.
    */
    topbarButtons?: SmzDialogTopbarButton[];
    dialogTemplate?: SmzTemplate;
    /**
    * Código do Preset que será utilizado para configurar o dialogo.
    */
    presetId?: SmzPresetTypes;
    /**
    * Id que será registrado no elemento html do dialogo.
    * Pode usar esse Id para criar styles de scss específicos
    */
    domElementId?: string;

    /**
     * If set, the dialog shell and built-in chrome expose hierarchical `data-testid` values
     * derived from this root (`{dialogTestId}`, `{dialogTestId}-confirm`, …).
     */
    dialogTestId?: string;

    contentClass?: string;
    contentStyleClass?: string;
    containerStyleClass?: string;
    featureContainerClass?: string;

}

export interface SmzDialogPreset
{
    dialog: {
        behaviors: SmzDialogBehaviors;
        builtInButtons: Partial<SmzDialogButtonsPreset>;
        dialogTemplate: SmzTemplate;
    };
    features: {
        formBehaviors: SmzFormsBehaviorsConfig;
        featureTemplate: SmzTemplate;
        formGroupTemplate: SmzTemplate;
        formControlTemplate: SmzTemplate;
    },
    globals?: {
        globalStyleScale: number;
        spacer: string;
    }
}

export type FeatureType = 'form' | 'message' | 'messageFromSubject' | 'component' | 'html' | 'table' | 'document' | 'markdown';

export interface SmzDialogFeature
{
    type: FeatureType,
    data: SmzForm<unknown> | string | string[] | ComponentData | BehaviorSubject<string[]>; // | SmzDialogTable;
    template?: SmzTemplate;
}

export interface SmzDialogContext<T>
{
    id: string;
    injectables: SmzInjectable[];
    behaviors: SmzDialogBehaviors;
    builtInButtons: SmzDialogButtonsPreset;
    customButtons: SmzDialogCustomButton<T>[];
    customButtonsOrder: 'first' | 'last';
    topbarButtons: SmzDialogTopbarButton[];
    advancedResponse: { [key: string]: unknown }; // cada formulário armazena suas respostas separadamente pelo form id. Atenção: os components injetáveis sempre armazenam em objetos com o nome do component (case sensitive)
    simpleResponse: unknown; // todos os formulários armazenam as respostas na raiz. Atenção: os components injetáveis sempre armazenam em objetos com o nome do component (case sensitive)
    featureTemplate: SmzTemplate;
    dialogTemplate: SmzTemplate;
    apiErrors: Message[];
    isGlobalDisabled: boolean;
    isLoading: boolean;
}

export interface SmzInjectable extends ComponentData
{
    template: SmzTemplate;
    type: FeatureType;
}

/**
 * Ação disparada pelo botão salvar: a classe de uma ação NGXS. O diálogo faz `store.dispatch(new action(payload))`,
 * por isso o tipo é um construtor e não uma função.
 */
export type SmzDialogSaveAction<TPayload = unknown> = new (payload: TPayload) => unknown;

export interface SmzDialogCallbacks<T>
{
    onConfirm?: (data: T) => void;
    onOk?: (data: T) => void;
    onCancel?: () => void;
    onClose?: () => void;
    onSaveAction?: SmzDialogSaveAction;
    postProcessResponse?: (data: T, dialog: SmzDialog<T>) => T

}

export interface SmzDialogOverlayPanel
{
    targetElementId?: string;
    width: string;
    height: string;
    styleClass: string;
    baseZIndex: number;
    centerX: boolean;
    centerY: boolean;
    offsetX: number;
    offsetY: number;
    highlight: boolean;
    hightlightMargin: number;
    hightlightStyleClass: string;
    overlayPanelStylesClass: string;
    overlayBlendStylesClass: string;
    callbacks: {
        init: (step: SmzUiGuidesStep) => void;
        concluded: (step: SmzUiGuidesStep) => void;
    }
    state: SmzUiGuidesState;
}

export interface SmzDialogBehaviors
{
    showCancelButton?: boolean;
    showConfirmButton?: boolean;
    showCloseButton?: boolean;
    showMaximizeButton?: boolean;
    openMaximized?: boolean;
    hideRestoreButton?: boolean;
    showMinimizeButton?: boolean;
    minimizeLabel?: string;
    minimizeDockImagePath?: string;
    showOkButton?: boolean;
    showSaveButton?: boolean;

    /**
     * Cada Feature armazena suas respostas separadamente pelo form id.
     * Atenção: os components injetáveis sempre armazenam em objetos com o nome do component (case sensitive).
     */
    useAdvancedResponse?: boolean;
    closeOnEscape?: boolean;
    confirmOnEnter?: boolean;
    showHeader?: boolean;
    showFooter?: boolean;
    dismissableMask?: boolean;
    /**
     * Espaçamento do conteúdo do Dialogo.
     * Padrão 1em.
     * Entre com 0px caso precise que o conteúdo ocupe toda a região.
     */
    contentPadding?: string;
    baseZIndex?: number;
    /**
     * Se ligado, as Features do type component irão incluir seus outputs na resposta do dialogo.
     */
    includeComponentResponses?: boolean;
    showAsLinkedOverlayPanel?: boolean;
    autoFocus?: boolean;

}

export interface SmzDialogCustomButton<T>
{
    name: string;
    class?: string;
    dependsOnValidation: boolean;
    closeDialog: boolean;
    onClick: (data: T, features?: SmzDialogFeature[]) => void;
    visible?: boolean;
    disabled?: boolean;
    tooltip?: string;
    /** Optional icon class (e.g. `fa-solid fa-plus`) rendered before the label. */
    icon?: string;
    /**
     * Optional stable key for `data-testid` (`{dialogTestId}-custom-{testId}`).
     * When omitted, the button `name` is slugified.
     */
    testId?: string;
    blockUi?: {
        successAction: unknown;
        erroredAction: unknown;
    }

}

export interface SmzDialogTopbarButton
{
    class?: string;
    onClick: () => void;
    visible?: boolean;
    tooltip?: string;
    /**
     * Optional stable key for `data-testid` (`{dialogTestId}-topbar-{testId}`).
     * When omitted, the button index is used.
     */
    testId?: string;
}

export interface SmzDialogTable {
    items$: Observable<unknown[]>;
    state: unknown;
}