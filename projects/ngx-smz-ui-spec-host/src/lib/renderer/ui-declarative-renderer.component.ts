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
import { isJsonRenderCatalogActionName, type JsonRenderCatalogActionName } from '@ngx-smz/ui-spec';
import {
  collectFormModelsFromSpecRoot,
  createSmzRenderContext,
  type CollectedFormModels,
  type JsonRenderTreeNode,
  type JsonRenderTreeSpec,
  type SmzBeforeCatalogActionEvent,
  type SmzBeforeCatalogActionMetadata,
  type SmzRendererActionEvent,
  SmzJsonNodeHostComponent,
} from '@ngx-smz/ui-spec-render';

import {
  createDefaultDeclarativeCatalogActionRegistry,
  type DeclarativeCatalogActionRegistry,
} from '../declarative-default-actions/default-declarative-catalog-action-registry';
import type { DeclarativeCatalogActionHandlerContext } from '../declarative-default-actions/declarative-catalog-action-handler.types';
import { findEnclosingFormIdForButton, isPlainObject } from '../declarative-default-actions/shared/tree-state-helpers';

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

  private readonly defaultCatalogActionRegistry: DeclarativeCatalogActionRegistry =
    createDefaultDeclarativeCatalogActionRegistry();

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
   * Fires synchronously **before** the library default handler for this catalog activation (**Button** or **Link** `navigate`; **FR-002**).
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
        this.emitLinkCatalogAction(node, forms);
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

    this.emitBeforeCatalogActionForActivation(node, name, resolved.params);

    if (this.catalogDefaultCancelled) {
      return;
    }

    const handler = this.defaultCatalogActionRegistry[name];

    if (typeof handler !== 'function') {
      this.emitHostOutcomeForMissingDefaultHandler(node, name);

      return;
    }

    handler(this.buildDeclarativeCatalogHandlerContext(node, resolved.params, name, forms));
  }

  private buildDeclarativeCatalogHandlerContext(
    node: JsonRenderTreeNode,
    params: Record<string, unknown>,
    name: JsonRenderCatalogActionName,
    forms: CollectedFormModels,
  ): DeclarativeCatalogActionHandlerContext {
    return {
      activation: {
        actionName: name,
        params,
        sourceNodeId: node.id,
        forms,
      },
      emitAction: (event) => this.action.emit(event),
      emitStateBindingChange: (event) => this.stateBindingChange.emit(event),
      changeDetectorRef: this.changeDetectorRef,
      readSpecificationState: () => this.readRootSpecificationState(),
      readJsonRenderTreeSpec: () => this.renderModel().jsonRenderTreeSpec,
    };
  }

  /**
   * **`navigate`** on **Link** uses the same pre-execution, cancellation, registry dispatch, and missing-handler
   * behavior as the button path (**A-002**).
   */
  private emitLinkCatalogAction(node: JsonRenderTreeNode, forms: CollectedFormModels): void {
    const action = node.props?.['action'];

    if (!isPlainObject(action) || action['name'] !== 'navigate') {
      return;
    }

    const params = isPlainObject(action['params']) ? action['params'] : undefined;
    const paramsRecord = params !== undefined ? { ...params } : {};
    const name: JsonRenderCatalogActionName = 'navigate';

    this.emitBeforeCatalogActionForActivation(node, name, paramsRecord);

    if (this.catalogDefaultCancelled) {
      return;
    }

    const handler = this.defaultCatalogActionRegistry[name];

    if (typeof handler !== 'function') {
      this.emitHostOutcomeForMissingDefaultHandler(node, name);

      return;
    }

    handler(this.buildDeclarativeCatalogHandlerContext(node, paramsRecord, name, forms));
  }

  /**
   * Synchronous pre-execution payload for catalog activations from **Button** or **Link** (**FR-002**).
   *
   * Invokes `beforeCatalogAction` listeners manually: Angular's `OutputEmitterRef.emit` swallows subscriber
   * errors and forwards them to `ErrorHandler` only, so **research.md** R6 cannot be implemented with `emit` alone.
   */
  private emitBeforeCatalogActionForActivation(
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

  private emitHostOutcomeForMissingDefaultHandler(
    node: JsonRenderTreeNode,
    actionName: JsonRenderCatalogActionName,
  ): void {
    this.hostOutcome.emit({
      status: 'render_unsupported',
      issues: [
        {
          code: UiRenderHostPreExecutionIssueCode.MISSING_DEFAULT_HANDLER,
          message: `No default handler registered for catalog action "${actionName}".`,
          nodeId: node.id,
        },
      ],
    });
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
