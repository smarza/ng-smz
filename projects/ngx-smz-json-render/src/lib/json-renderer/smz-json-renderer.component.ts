import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, input, output } from '@angular/core';

import { SmzJsonNodeHostComponent } from '../nodes/smz-json-node-host.component';
import { createSmzRenderContext } from '../render-context/smz-render-context';
import { collectFormModelsFromSpecRoot } from '../spec/collect-form-models';
import type { SmzSpecificationValidationIssue } from '../types/json-render-events.types';
import type { SmzJsonRenderSpec } from '../types/json-render-spec.types';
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
  /**
   * Declarative screen document; may be replaced at runtime (FR-015).
   */
  public readonly spec = input.required<SmzJsonRenderSpec>();

  /**
   * Emits whenever the current `spec` fails validation (FR-011) or clears to `[]` when valid.
   */
  public readonly specificationInvalid = output<SmzSpecificationValidationIssue[]>();

  protected readonly validationIssues = computed((): SmzSpecificationValidationIssue[] => validateSpec(this.spec()));

  protected readonly renderContext = computed(() => {
    const issues = this.validationIssues();

    if (issues.length > 0) {
      return undefined;
    }

    const root = this.spec().root;
    const forms = collectFormModelsFromSpecRoot(root);

    return createSmzRenderContext({
      smzFormByFormId: forms.smzFormByFormId,
      reactiveFormByFormId: forms.reactiveFormByFormId,
      onButtonNodeActivate: () => {},
      onLinkNodeActivate: () => {},
    });
  });

  constructor() {
    effect(() => {
      const issues = this.validationIssues();
      this.specificationInvalid.emit(issues);
    });
  }
}
