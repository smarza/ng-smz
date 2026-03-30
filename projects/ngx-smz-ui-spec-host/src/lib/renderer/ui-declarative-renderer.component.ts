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
import { isCatalogSubmitFormActionName } from '@ngx-smz/ui-spec';
import {
  applySubmitAttemptValidationFeedback,
  collectFormModelsFromSpecRoot,
  collectFormValidationIssues,
  createFormGroupFromFormSubtree,
  createSmzRenderContext,
  type CollectedFormModels,
  type JsonRenderTreeNode,
  type JsonRenderTreeSpec,
  type SmzRendererActionEvent,
  resolveNavigateDestinationFromParams,
  SmzJsonNodeHostComponent,
} from '@ngx-smz/ui-spec-render';

import { normalizeValidatedUiSpecificationToJsonRenderTree } from '../catalog/normalize-validated-ui-specification-to-json-render-tree';
import { collectBindingDescriptorsFromSmzRoot } from '../integration/collect-binding-descriptors-from-smz-spec';
import type { UiRenderStateBindingPatchEvent } from '../integration/ui-render-state-binding.types';
import { wireUiRenderStateBindingSubscriptions } from '../integration/wire-ui-render-state-binding-subscriptions';
import type { UiRenderHostOutcome } from '../host-channel/ui-render-host-outcome.types';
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
    const action = node.props?.['action'];

    if (!isPlainObject(action) || typeof action['name'] !== 'string' || action['name'] === '') {
      return;
    }

    if (isCatalogSubmitFormActionName(action['name'])) {
      this.emitSubmitFormCatalogAction(node, forms);

      return;
    }

    const params = isPlainObject(action['params']) ? action['params'] : {};

    this.action.emit({
      actionName: action['name'],
      params: { ...params },
    });
  }

  private emitSubmitFormCatalogAction(node: JsonRenderTreeNode, forms: CollectedFormModels): void {
    const action = node.props?.['action'];

    if (!isPlainObject(action)) {
      return;
    }

    const params = isPlainObject(action['params']) ? action['params'] : undefined;
    const formId = typeof params?.['formId'] === 'string' ? params['formId'] : '';

    if (formId === '') {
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
      const value = liveFormGroup.getRawValue() as Record<string, unknown>;

      this.action.emit({
        actionName: 'submit_form',
        params: params !== undefined ? { ...params, formId } : { formId },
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

  private emitNavigateActionForLink(node: JsonRenderTreeNode): void {
    const action = node.props?.['action'];

    if (!isPlainObject(action) || action['name'] !== 'navigate') {
      return;
    }

    const params = isPlainObject(action['params']) ? action['params'] : undefined;
    const destination = resolveNavigateDestinationFromParams(params);

    if (destination === undefined || destination === '') {
      return;
    }

    const paramsRecord = params !== undefined ? { ...params } : {};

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
