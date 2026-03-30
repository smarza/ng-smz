import { HttpClient } from '@angular/common/http';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { SmzRendererActionEvent } from '@ngx-smz/ui-spec-render';
import type { UiRenderHostOutcome } from '@ngx-smz/ui-spec-host';
import { UiDeclarativeRendererComponent } from '@ngx-smz/ui-spec-host';

import { DemoCodeBlockComponent } from '../../../components/demo-code-block/demo-code-block.component';
import { DeclarativeActionHandlersService } from '../../../declarative-actions/declarative-action-handlers.service';
import { applyJsonPointerStyleStateSet } from '../../../declarative-actions/declarative-spec-state-merge';

@Component({
  selector: 'app-registry-set-state-demo',
  standalone: true,
  imports: [UiDeclarativeRendererComponent, DemoCodeBlockComponent],
  templateUrl: './registry-set-state-demo.component.html',
  styleUrl: './registry-handler-demo.shared.scss',
})
export class RegistrySetStateDemoComponent {
  private readonly httpClient = inject(HttpClient);

  private readonly destroyRef = inject(DestroyRef);

  private readonly declarativeActionHandlers = inject(DeclarativeActionHandlersService);

  protected readonly specification = signal<unknown | undefined>(undefined);

  protected readonly lastActionEvent = signal<SmzRendererActionEvent | null>(null);

  protected readonly demoFlagLabel = computed(() => {
    const raw = this.specification();

    if (!isPlainObject(raw)) {
      return 'unknown';
    }

    const state = raw['state'];

    if (!isPlainObject(state)) {
      return 'unknown';
    }

    return JSON.stringify(state['demoFlag']);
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
      .get<unknown>('/assets/ui-spec/registry-set-state-demo.json')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((specification) => {
        this.specification.set(specification);
      });
  }

  protected onHostOutcome(outcome: UiRenderHostOutcome): void {
    // eslint-disable-next-line no-console -- demo observability (US3)
    console.log('registry-set-state-demo hostOutcome', outcome);
  }

  protected onAction(event: SmzRendererActionEvent): void {
    if (event.actionName === 'setState') {
      const path = typeof event.params['statePath'] === 'string' ? event.params['statePath'] : '';

      if (path === '') {
        return;
      }

      const value = event.params['value'];

      this.specification.update((spec) => {
        if (!isPlainObject(spec)) {
          return spec;
        }

        const nextState = applyJsonPointerStyleStateSet(spec['state'], path, value);

        return { ...spec, state: nextState };
      });

      return;
    }

    this.lastActionEvent.set(event);
    this.declarativeActionHandlers.handle(event);
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
