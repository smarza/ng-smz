import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import type { FormGroup } from '@angular/forms';
import {
  isCatalogSubmitFormActionName,
  isJsonRenderCatalogActionName,
  isJsonRenderHostOtherCatalogActionName,
  type JsonRenderCatalogActionName,
} from '@ngx-smz/ui-spec';
import {
  applySubmitAttemptValidationFeedback,
  collectFormModelsFromSpecRoot,
  collectFormValidationIssues,
  createFormGroupFromFormSubtree,
  createSmzRenderContext,
  type CollectedFormModels,
  type JsonRenderTreeNode,
  type JsonRenderTreeSpec,
  type SmzBeforeCatalogActionEvent,
  type SmzBeforeCatalogActionMetadata,
  type SmzRendererActionEvent,
  resolveNavigateDestinationFromParams,
  SmzJsonNodeHostComponent,
} from '@ngx-smz/ui-spec-render';

import { normalizeValidatedUiSpecificationToJsonRenderTree } from '../catalog/normalize-validated-ui-specification-to-json-render-tree';
import { collectBindingDescriptorsFromSmzRoot } from '../integration/collect-binding-descriptors-from-smz-spec';
import type { UiRenderStateBindingPatchEvent } from '../integration/ui-render-state-binding.types';
import { wireUiRenderStateBindingSubscriptions } from '../integration/wire-ui-render-state-binding-subscriptions';
import {
  UiRenderHostPreExecutionIssueCode,
  type UiRenderHostOutcome,
} from '../host-channel/ui-render-host-outcome.types';
import { resolveUiRenderSpecificationHostOutcome } from '../specification-input/resolve-ui-render-specification-host-outcome';
import type { UiRenderSpecificationInput } from '../specification-input/ui-render-specification-input';
import { normalizeUiRenderSpecificationInput } from '../specification-input/ui-render-specification-input';

/**
 * Declarative renderer: validates with `@ngx-smz/ui-spec`, renders protocol-normalized trees,
 * and surfaces outcomes on the host channel (**FR-005**, **FR-010**, **FR-014**).
 */
@Component({
  selector: 'ngx-smz-ui-declarative-renderer',
  standalone: true,
  imports: [CommonModule, SmzJsonNodeHostComponent],
  templateUrl: './ui-declarative-renderer.component.html',
  styleUrl: './ui-declarative-renderer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiDeclarativeRendererComponent {
  private readonly changeDetectorRef = inject(ChangeDetectorRef);

  private readonly destroyRef = inject(DestroyRef);

  /**
   * Set synchronously when {@link SmzBeforeCatalogActionEvent.cancelDefault} runs for the current activation (**FR-003**).
   */
  private catalogDefaultCancelled = false;

  /**
   * Declarative screen document; may be replaced at runtime (**FR-014**).
   */
  public readonly spec = input.required<UiRenderSpecificationInput>();

  /**
   * Emits validation, catalog, and conversion outcomes for host observability (**FR-010**).
   */
  public readonly hostOutcome = output<UiRenderHostOutcome>();

  /**
   * Emits structured submit or navigate actions from SMZ controls.
   */
  public readonly action = output<SmzRendererActionEvent>();

  /**
   * Fires synchronously **before** the library default handler for this button catalog activation (**FR-002**).
   *
   * **Synchronous contract** (**research.md** R1): subscribers run in the same call stack as the button activation.
   * Call {@link SmzBeforeCatalogActionEvent.cancelDefault} **during** that synchronous handler if you need to veto
   * defaults; `await` before cancel does not reliably veto (**A-001**).
   *
   * If a subscriber **throws**, the default handler does not run and the `hostOutcome` output emits a structured
   * issue ({@link UiRenderHostPreExecutionIssueCode.SUBSCRIBER_ERROR}, **research.md** R6).
   */
  public readonly beforeCatalogAction = output<SmzBeforeCatalogActionEvent>();

  /**
   * Emits patches for `{ "$bindState": "/path" }` fields so the host can update NGXS or other state (**US3b**).
   */
  public readonly stateBindingChange = output<UiRenderStateBindingPatchEvent>();

  protected readonly renderModel = computed(() => {
    const raw = this.spec();
    const outcome = resolveUiRenderSpecificationHostOutcome(raw);

    if (outcome.status !== 'specification_valid') {
      return { outcome, jsonRenderTreeSpec: undefined as JsonRenderTreeSpec | undefined };
    }

    const normalized = normalizeUiRenderSpecificationInput(raw);
    const jsonRenderTreeSpec = normalizeValidatedUiSpecificationToJsonRenderTree(normalized);

    return { outcome, jsonRenderTreeSpec };
  });

  protected readonly invalidSpecificationIssues = computed(() => {
    const outcome = this.renderModel().outcome;

    if (outcome.status === 'specification_invalid') {
      return outcome.issues;
    }

    return [];
  });

  protected readonly unsupportedCatalogIssues = computed(() => {
    const outcome = this.renderModel().outcome;

    if (outcome.status === 'render_unsupported') {
      return outcome.issues;
    }

    return [];
  });

  /**
   * Single materialization of reactive + SMZ form models per valid spec so {@link wireUiRenderStateBindingSubscriptions}
   * listens on the same `FormGroup` instances bound in the template (**US3b**).
   */
  protected readonly collectedFormModels = computed((): CollectedFormModels | undefined => {
    const model = this.renderModel();

    if (model.outcome.status !== 'specification_valid' || model.jsonRenderTreeSpec === undefined) {
      return undefined;
    }

    return collectFormModelsFromSpecRoot(model.jsonRenderTreeSpec.root);
  });

  protected readonly renderContext = computed(() => {
    const forms = this.collectedFormModels();

    if (forms === undefined) {
      return undefined;
    }

    return createSmzRenderContext({
      smzFormByFormId: forms.smzFormByFormId,
      reactiveFormByFormId: forms.reactiveFormByFormId,
      onButtonNodeActivate: (node) => {
        this.emitButtonCatalogAction(node, forms);
      },
      onLinkNodeActivate: (node) => {
        this.emitNavigateActionForLink(node);
      },
    });
  });

  constructor() {
    effect(() => {
      this.hostOutcome.emit(this.renderModel().outcome);
    });

    let releaseBindingSubscriptions: (() => void) | undefined;

    effect(() => {
      releaseBindingSubscriptions?.();
      releaseBindingSubscriptions = undefined;

      const model = this.renderModel();
      const forms = this.collectedFormModels();

      if (model.outcome.status !== 'specification_valid' || model.jsonRenderTreeSpec === undefined || forms === undefined) {
        return;
      }

      const bindings = collectBindingDescriptorsFromSmzRoot(model.jsonRenderTreeSpec.root);

      if (bindings.length === 0) {
        return;
      }

      releaseBindingSubscriptions = wireUiRenderStateBindingSubscriptions(forms, bindings, (event) => {
        this.stateBindingChange.emit(event);
      });
    });

    this.destroyRef.onDestroy(() => {
      releaseBindingSubscriptions?.();
    });
  }

  private emitButtonCatalogAction(node: JsonRenderTreeNode, forms: CollectedFormModels): void {
    const resolved = resolveCatalogActionFromButtonNode(node);

    if (resolved === undefined) {
      return;
    }

    if (!isJsonRenderCatalogActionName(resolved.name)) {
      return;
    }

    const name = resolved.name;

    this.emitBeforeCatalogActionForButton(node, name, resolved.params);

    if (this.catalogDefaultCancelled) {
      return;
    }

    if (isCatalogSubmitFormActionName(name)) {
      this.emitSubmitFormFromResolved(resolved, forms);

      return;
    }

    if (name === 'validateForm') {
      this.emitValidateFormCatalogAction(node, resolved.params, forms);

      return;
    }

    if (name === 'navigate') {
      this.emitNavigateCatalogActionFromParams(resolved.params);

      return;
    }

    if (isJsonRenderHostOtherCatalogActionName(name)) {
      this.action.emit({
        actionName: name,
        params: { ...resolved.params },
      });
    }
  }

  private emitSubmitFormFromResolved(
    resolved: { readonly name: string; readonly params: Record<string, unknown> },
    forms: CollectedFormModels,
  ): void {
    const params = resolved.params;
    const formId = typeof params['formId'] === 'string' ? params['formId'] : '';

    if (formId === '') {
      return;
    }

    const afterValidateStatePath =
      typeof params['afterValidateStatePath'] === 'string' ? params['afterValidateStatePath'] : '';

    queueMicrotask(() => {
      let liveFormGroup = this.resolveLiveFormGroup(formId, forms);

      if (liveFormGroup === undefined) {
        const model = this.renderModel().jsonRenderTreeSpec;

        if (model !== undefined) {
          const formNode = findFormNodeByFormId(model.root, formId);

          if (formNode !== undefined) {
            liveFormGroup = createFormGroupFromFormSubtree(formNode);
          }
        }
      }

      if (liveFormGroup === undefined) {
        return;
      }

      applySubmitAttemptValidationFeedback(liveFormGroup);
      this.changeDetectorRef.markForCheck();

      if (afterValidateStatePath !== '') {
        const specState = this.readRootSpecificationState();
        const snapshot = readStateAtPath(specState, afterValidateStatePath);

        if (!isPlainObject(snapshot) || snapshot['valid'] !== true) {
          return;
        }
      }

      const validationMessagesByField = this.resolveValidationMessagesByField(formId, forms);
      const validationErrors = collectFormValidationIssues(liveFormGroup, validationMessagesByField);
      const value = liveFormGroup.getRawValue() as Record<string, unknown>;

      this.action.emit({
        actionName: 'submit_form',
        params: { ...params, formId },
        formContext: {
          formId,
          value,
          valid: liveFormGroup.valid,
          dirty: liveFormGroup.dirty,
          touched: liveFormGroup.touched,
          validationErrors,
        },
      });
    });
  }

  private emitValidateFormCatalogAction(
    node: JsonRenderTreeNode,
    params: Record<string, unknown>,
    forms: CollectedFormModels,
  ): void {
    const treeSpec = this.renderModel().jsonRenderTreeSpec;

    if (treeSpec === undefined) {
      return;
    }

    const formIdFromParams = typeof params['formId'] === 'string' ? params['formId'] : '';
    const formId =
      formIdFromParams !== '' ? formIdFromParams : findEnclosingFormIdForButton(treeSpec.root, node.id) ?? '';

    if (formId === '') {
      return;
    }

    const statePath = typeof params['statePath'] === 'string' ? params['statePath'] : '';

    if (statePath === '') {
      return;
    }

    queueMicrotask(() => {
      let liveFormGroup = this.resolveLiveFormGroup(formId, forms);

      if (liveFormGroup === undefined) {
        const model = this.renderModel().jsonRenderTreeSpec;

        if (model !== undefined) {
          const formNode = findFormNodeByFormId(model.root, formId);

          if (formNode !== undefined) {
            liveFormGroup = createFormGroupFromFormSubtree(formNode);
          }
        }
      }

      if (liveFormGroup === undefined) {
        return;
      }

      applySubmitAttemptValidationFeedback(liveFormGroup);
      this.changeDetectorRef.markForCheck();

      const validationMessagesByField = this.resolveValidationMessagesByField(formId, forms);
      const validationErrors = collectFormValidationIssues(liveFormGroup, validationMessagesByField);
      const errorsByField: Record<string, string[]> = {};

      for (const issue of validationErrors) {
        errorsByField[issue.controlPath] = issue.messages;
      }

      this.stateBindingChange.emit({
        type: 'state_patch',
        path: statePath,
        value: {
          valid: liveFormGroup.valid,
          errors: errorsByField,
        },
      });
    });
  }

  /**
   * Synchronous pre-execution payload for button-originated catalog activations (**FR-002**).
   *
   * Invokes `beforeCatalogAction` listeners manually: Angular's `OutputEmitterRef.emit` swallows subscriber
   * errors and forwards them to `ErrorHandler` only, so **research.md** R6 cannot be implemented with `emit` alone.
   */
  private emitBeforeCatalogActionForButton(
    node: JsonRenderTreeNode,
    name: JsonRenderCatalogActionName,
    params: Readonly<Record<string, unknown>>,
  ): void {
    this.catalogDefaultCancelled = false;

    const payload = this.createBeforeCatalogActionEvent(node, name, params);

    this.dispatchBeforeCatalogActionListenersWithSubscriberErrorHandling(payload, node, name);
  }

  /**
   * Mirrors `OutputEmitterRef.emit` listener iteration so thrown errors become cancellation + `hostOutcome` (**R6**).
   */
  private dispatchBeforeCatalogActionListenersWithSubscriberErrorHandling(
    payload: SmzBeforeCatalogActionEvent,
    node: JsonRenderTreeNode,
    name: JsonRenderCatalogActionName,
  ): void {
    const emitter = this.beforeCatalogAction as unknown as {
      readonly destroyed: boolean;
      readonly listeners: Array<(value: SmzBeforeCatalogActionEvent) => void> | null;
    };

    if (emitter.destroyed || emitter.listeners === null) {
      return;
    }

    for (const listenerFn of emitter.listeners) {
      try {
        listenerFn(payload);
      }
      catch (error: unknown) {
        this.catalogDefaultCancelled = true;
        this.emitHostOutcomeForPreExecutionSubscriberFailure(error, node, name);

        return;
      }
    }
  }

  private emitHostOutcomeForPreExecutionSubscriberFailure(
    error: unknown,
    node: JsonRenderTreeNode,
    actionName: JsonRenderCatalogActionName,
  ): void {
    const message = error instanceof Error ? error.message : String(error);

    this.hostOutcome.emit({
      status: 'render_unsupported',
      issues: [
        {
          code: UiRenderHostPreExecutionIssueCode.SUBSCRIBER_ERROR,
          message: `beforeCatalogAction subscriber threw for "${actionName}": ${message}`,
          nodeId: node.id,
        },
      ],
    });
  }

  private createBeforeCatalogActionEvent(
    node: JsonRenderTreeNode,
    name: JsonRenderCatalogActionName,
    params: Readonly<Record<string, unknown>>,
  ): SmzBeforeCatalogActionEvent {
    return {
      actionName: name,
      params: { ...params },
      cancelDefault: (): void => {
        this.catalogDefaultCancelled = true;
      },
      metadata: this.resolveBeforeCatalogMetadata(node, name, params),
    };
  }

  private resolveBeforeCatalogMetadata(
    node: JsonRenderTreeNode,
    name: JsonRenderCatalogActionName,
    params: Readonly<Record<string, unknown>>,
  ): Readonly<SmzBeforeCatalogActionMetadata> | undefined {
    const sourceNodeId = node.id;
    const formIdFromParams = typeof params['formId'] === 'string' ? params['formId'] : '';

    if (name === 'validateForm') {
      const treeSpec = this.renderModel().jsonRenderTreeSpec;
      const resolvedFormId =
        formIdFromParams !== ''
          ? formIdFromParams
          : treeSpec !== undefined
            ? findEnclosingFormIdForButton(treeSpec.root, node.id) ?? ''
            : '';

      if (resolvedFormId !== '') {
        return { sourceNodeId, formId: resolvedFormId };
      }

      return { sourceNodeId };
    }

    if (formIdFromParams !== '') {
      return { sourceNodeId, formId: formIdFromParams };
    }

    return { sourceNodeId };
  }

  private readRootSpecificationState(): unknown {
    const raw = this.spec();

    if (!isPlainObject(raw)) {
      return undefined;
    }

    return raw['state'];
  }

  private emitNavigateActionForLink(node: JsonRenderTreeNode): void {
    const action = node.props?.['action'];

    if (!isPlainObject(action) || action['name'] !== 'navigate') {
      return;
    }

    const params = isPlainObject(action['params']) ? action['params'] : undefined;
    const paramsRecord = params !== undefined ? { ...params } : {};

    this.emitNavigateCatalogActionFromParams(paramsRecord);
  }

  private emitNavigateCatalogActionFromParams(params: Record<string, unknown>): void {
    const destination = resolveNavigateDestinationFromParams(params);

    if (destination === undefined || destination === '') {
      return;
    }

    const paramsRecord = { ...params };

    if (paramsRecord['to'] === undefined && paramsRecord['url'] === undefined) {
      paramsRecord['to'] = destination;
    }

    this.action.emit({
      actionName: 'navigate',
      params: paramsRecord,
      destination,
    });
  }

  private resolveLiveFormGroup(formId: string, forms: CollectedFormModels): FormGroup | undefined {
    const smzForm = forms.smzFormByFormId.get(formId);
    const fromSmzContext = smzForm?.context?.form;

    if (fromSmzContext != null) {
      return fromSmzContext as FormGroup;
    }

    return forms.reactiveFormByFormId.get(formId);
  }

  private resolveValidationMessagesByField(formId: string, forms: CollectedFormModels): Record<string, string[]> {
    const smzForm = forms.smzFormByFormId.get(formId);
    const contextDataFactory = smzForm?.context?.data;

    if (typeof contextDataFactory !== 'function') {
      return {};
    }

    const response = contextDataFactory();

    if (response?.validationMessagesByField == null) {
      return {};
    }

    return response.validationMessagesByField;
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function findFormNodeByFormId(root: JsonRenderTreeNode, formId: string): JsonRenderTreeNode | undefined {
  if (root.type === 'Form' && root.props?.['formId'] === formId) {
    return root;
  }

  for (const child of root.children ?? []) {
    const found = findFormNodeByFormId(child, formId);

    if (found !== undefined) {
      return found;
    }
  }

  return undefined;
}

function findEnclosingFormIdForButton(root: JsonRenderTreeNode, buttonId: string): string | undefined {
  function walk(node: JsonRenderTreeNode, enclosingFormId: string | undefined): string | undefined {
    if (node.id === buttonId) {
      return enclosingFormId;
    }

    const nextFormId =
      node.type === 'Form' && typeof node.props?.['formId'] === 'string' ? node.props['formId'] : enclosingFormId;

    for (const child of node.children ?? []) {
      const found = walk(child, nextFormId);

      if (found !== undefined) {
        return found;
      }
    }

    return undefined;
  }

  return walk(root, undefined);
}

function resolveCatalogActionFromButtonNode(
  node: JsonRenderTreeNode,
): { readonly name: string; readonly params: Record<string, unknown> } | undefined {
  const on = node.on;

  if (isPlainObject(on)) {
    const press = on['press'];

    if (isPlainObject(press)) {
      if (typeof press['name'] === 'string' && press['name'] !== '') {
        const pressParams = isPlainObject(press['params']) ? press['params'] : {};

        return { name: press['name'], params: { ...pressParams } };
      }

      if (typeof press['action'] === 'string' && press['action'] !== '') {
        const pressParams = isPlainObject(press['params']) ? press['params'] : {};

        return { name: press['action'], params: { ...pressParams } };
      }
    }
  }

  const action = node.props?.['action'];

  if (isPlainObject(action) && typeof action['name'] === 'string' && action['name'] !== '') {
    const actionParams = isPlainObject(action['params']) ? action['params'] : {};

    return { name: action['name'], params: { ...actionParams } };
  }

  return undefined;
}

function readStateAtPath(state: unknown, path: string): unknown {
  const trimmed = path.replace(/^\//, '');
  const parts = trimmed.split('/').filter((part) => part.length > 0);
  let current: unknown = state;

  for (const part of parts) {
    if (!isPlainObject(current)) {
      return undefined;
    }

    current = current[part];
  }

  return current;
}
