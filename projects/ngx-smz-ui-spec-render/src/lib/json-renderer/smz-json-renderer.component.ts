import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import type { FormGroup } from '@angular/forms';

import { collectFormValidationIssues } from '../forms/collect-form-validation-issues';
import { createFormGroupFromFormSubtree } from '../forms/form-factory';
import { applySubmitAttemptValidationFeedback } from '../nodes/fields/submit-validation-feedback';
import { SmzJsonNodeHostComponent } from '../nodes/smz-json-node-host.component';
import { createSmzRenderContext } from '../render-context/smz-render-context';
import type { CollectedFormModels } from '../spec/collect-form-models';
import { collectFormModelsFromSpecRoot } from '../spec/collect-form-models';
import type {
  SmzRendererActionEvent,
  SmzSpecificationValidationIssue,
} from '../types/json-render-events.types';
import { normalizeSmzJsonRenderSpecInput } from '../import/json-render-dev-to-smz';
import type { SmzJsonRenderSpec, SmzNode } from '../types/json-render-spec.types';
import { validateSpec } from '../validation/validate-spec';

/**
 * Renders a validated {@link SmzJsonRenderSpec} as an interactive SMZ login-style layout.
 *
 * When the spec is **valid**, `specificationInvalid` emits an **empty** array (clear signal).
 * When the spec is **invalid**, the component does not render the happy-path template and emits structured issues.
 */
@Component({
  selector: 'smz-json-renderer',
  standalone: true,
  imports: [CommonModule, SmzJsonNodeHostComponent],
  templateUrl: './smz-json-renderer.component.html',
  styleUrl: './smz-json-renderer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SmzJsonRendererComponent {
  private readonly changeDetectorRef = inject(ChangeDetectorRef);

  /**
   * Declarative screen document; may be replaced at runtime (FR-015).
   * Accepts a native {@link SmzJsonRenderSpec} or a json-render.dev **elements** document (`root` id + `elements`).
   */
  public readonly spec = input.required<unknown>();

  /**
   * Emits whenever the current `spec` fails validation (FR-011) or clears to `[]` when valid.
   */
  public readonly specificationInvalid = output<SmzSpecificationValidationIssue[]>();

  /**
   * Emits structured **submit** or **navigate** outcomes (FR-007–FR-009). One emission per user activation.
   */
  public readonly action = output<SmzRendererActionEvent>();

  protected readonly normalizedSpec = computed((): SmzJsonRenderSpec =>
    normalizeSmzJsonRenderSpecInput(this.spec()),
  );

  protected readonly validationIssues = computed((): SmzSpecificationValidationIssue[] =>
    validateSpec(this.normalizedSpec()),
  );

  protected readonly renderContext = computed(() => {
    const issues = this.validationIssues();

    if (issues.length > 0) {
      return undefined;
    }

    const root = this.normalizedSpec().root;
    const forms = collectFormModelsFromSpecRoot(root);

    return createSmzRenderContext({
      smzFormByFormId: forms.smzFormByFormId,
      reactiveFormByFormId: forms.reactiveFormByFormId,
      onButtonNodeActivate: (node) => {
        this.emitSubmitActionForButton(node, forms);
      },
      onLinkNodeActivate: (node) => {
        this.emitNavigateActionForLink(node);
      },
    });
  });

  constructor() {
    effect(() => {
      const issues = this.validationIssues();
      this.specificationInvalid.emit(issues);
    });
  }

  private emitSubmitActionForButton(node: SmzNode, forms: CollectedFormModels): void {
    const action = node.props?.['action'];

    if (!isPlainObject(action) || action['type'] !== 'submit') {
      return;
    }

    const formId = typeof action['formId'] === 'string' ? action['formId'] : '';

    if (formId === '') {
      return;
    }

    queueMicrotask(() => {
      let liveFormGroup = this.resolveLiveFormGroup(formId, forms);

      if (liveFormGroup === undefined) {
        const formNode = findFormNodeByFormId(this.normalizedSpec().root, formId);

        if (formNode !== undefined) {
          liveFormGroup = createFormGroupFromFormSubtree(formNode);
        }
      }

      if (liveFormGroup === undefined) {
        return;
      }

      applySubmitAttemptValidationFeedback(liveFormGroup);
      this.changeDetectorRef.markForCheck();

      const validationMessagesByField = this.resolveValidationMessagesByField(formId, forms);
      const validationErrors = collectFormValidationIssues(liveFormGroup, validationMessagesByField);

      this.action.emit({
        type: 'submit',
        formId,
        value: liveFormGroup.getRawValue() as Record<string, unknown>,
        valid: liveFormGroup.valid,
        dirty: liveFormGroup.dirty,
        touched: liveFormGroup.touched,
        validationErrors,
      });
    });
  }

  private emitNavigateActionForLink(node: SmzNode): void {
    const action = node.props?.['action'];

    if (!isPlainObject(action) || action['type'] !== 'navigate') {
      return;
    }

    const to = action['to'];

    if (typeof to !== 'string' || to === '') {
      return;
    }

    this.action.emit({
      type: 'navigate',
      to,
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

function findFormNodeByFormId(root: SmzNode, formId: string): SmzNode | undefined {
  if (root.type === 'smz.form' && root.props?.['formId'] === formId) {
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
