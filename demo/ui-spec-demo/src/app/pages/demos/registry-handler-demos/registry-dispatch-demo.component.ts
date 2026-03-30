import { HttpClient } from '@angular/common/http';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { SmzRendererActionEvent } from '@ngx-smz/ui-spec-render';
import type { UiRenderHostOutcome } from '@ngx-smz/ui-spec-host';
import { UiDeclarativeRendererComponent } from '@ngx-smz/ui-spec-host';

import { DemoCodeBlockComponent } from '../../../components/demo-code-block/demo-code-block.component';
import { DeclarativeActionHandlersService } from '../../../declarative-actions/declarative-action-handlers.service';

@Component({
  selector: 'app-registry-dispatch-demo',
  standalone: true,
  imports: [UiDeclarativeRendererComponent, DemoCodeBlockComponent],
  templateUrl: './registry-dispatch-demo.component.html',
  styleUrl: './registry-handler-demo.shared.scss',
})
export class RegistryDispatchDemoComponent {
  private readonly httpClient = inject(HttpClient);

  private readonly destroyRef = inject(DestroyRef);

  private readonly declarativeActionHandlers = inject(DeclarativeActionHandlersService);

  protected readonly specification = signal<unknown | undefined>(undefined);

  protected readonly lastActionEvent = signal<SmzRendererActionEvent | null>(null);

  protected readonly actionLogJson = computed(() => {
    const event = this.lastActionEvent();

    if (event === null) {
      return '';
    }

    return JSON.stringify(event, null, 2);
  });

  constructor() {
    this.httpClient
      .get<unknown>('/assets/ui-spec/registry-dispatch-demo.json')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((specification) => {
        this.specification.set(specification);
      });
  }

  protected onHostOutcome(outcome: UiRenderHostOutcome): void {
    // eslint-disable-next-line no-console -- demo observability (US3)
    console.log('registry-dispatch-demo hostOutcome', outcome);
  }

  protected onAction(event: SmzRendererActionEvent): void {
    this.lastActionEvent.set(event);
    this.declarativeActionHandlers.handle(event);
  }
}
