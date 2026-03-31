import { HttpClient } from '@angular/common/http';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { SmzRendererActionEvent } from '@ngx-smz/ui-spec-render';
import type { UiRenderHostOutcome, UiRenderStateBindingPatchEvent } from '@ngx-smz/ui-spec-host';
import { UiDeclarativeRendererComponent } from '@ngx-smz/ui-spec-host';

import { DemoCodeBlockComponent } from '../../../components/demo-code-block/demo-code-block.component';
import { DeclarativeActionHandlersService } from '../../../declarative-actions/declarative-action-handlers.service';
import { applyJsonPointerStyleStateSet } from '../../../declarative-actions/declarative-spec-state-merge';

@Component({
  selector: 'app-registry-validate-form-demo',
  standalone: true,
  imports: [UiDeclarativeRendererComponent, DemoCodeBlockComponent],
  templateUrl: './registry-validate-form-demo.component.html',
  styleUrl: './registry-handler-demo.shared.scss',
})
export class RegistryValidateFormDemoComponent {
  private readonly httpClient = inject(HttpClient);

  private readonly destroyRef = inject(DestroyRef);

  private readonly declarativeActionHandlers = inject(DeclarativeActionHandlersService);

  protected readonly specification = signal<unknown | undefined>(undefined);

  protected readonly lastActionEvent = signal<SmzRendererActionEvent | null>(null);

  protected readonly validationStateJson = computed(() => {
    const raw = this.specification();

    if (!isPlainObject(raw)) {
      return '';
    }

    const state = raw['state'];

    if (!isPlainObject(state)) {
      return '';
    }

    const formValidation = state['formValidation'];

    return JSON.stringify(formValidation ?? {}, null, 2);
  });

  protected readonly actionLogJson = computed(() => {
    const event = this.lastActionEvent();

    if (event === null) {
      return '';
    }

    return JSON.stringify(event, null, 2);
  });

  constructor() {
    this.httpClient
      .get<unknown>('/assets/ui-spec/registry-validate-form-demo.json')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((specification) => {
        this.specification.set(specification);
      });
  }

  protected onHostOutcome(outcome: UiRenderHostOutcome): void {
    // eslint-disable-next-line no-console -- demo observability (US3)
    console.log('registry-validate-form-demo hostOutcome', outcome);
  }

  protected onStateBindingChange(event: UiRenderStateBindingPatchEvent): void {
    if (event.type !== 'state_patch') {
      return;
    }

    this.specification.update((spec) => {
      if (!isPlainObject(spec)) {
        return spec;
      }

      const nextState = applyJsonPointerStyleStateSet(spec['state'], event.path, event.value);

      return { ...spec, state: nextState };
    });
  }

  protected onAction(event: SmzRendererActionEvent): void {
    this.lastActionEvent.set(event);
    this.declarativeActionHandlers.handle(event);
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
