import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { SmzRendererActionEvent } from '@ngx-smz/ui-spec-render';
import type { UiRenderHostOutcome } from '@ngx-smz/ui-spec-host';
import { UiDeclarativeRendererComponent } from '@ngx-smz/ui-spec-host';

import { DeclarativeActionHandlersService } from '../../../declarative-actions/declarative-action-handlers.service';

@Component({
  selector: 'app-protocol-forms-demo',
  standalone: true,
  imports: [UiDeclarativeRendererComponent],
  templateUrl: './protocol-forms-demo.component.html',
  styleUrl: '../registry-handler-demos/registry-handler-demo.shared.scss',
})
export class ProtocolFormsDemoComponent {
  private readonly httpClient = inject(HttpClient);

  private readonly destroyRef = inject(DestroyRef);

  private readonly declarativeActionHandlers = inject(DeclarativeActionHandlersService);

  protected readonly specification = signal<unknown | undefined>(undefined);

  constructor() {
    this.httpClient
      .get<unknown>('/assets/ui-spec/protocol-forms-demo.json')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((specification) => {
        this.specification.set(specification);
      });
  }

  protected onHostOutcome(outcome: UiRenderHostOutcome): void {
    // eslint-disable-next-line no-console -- demo observability (Phase 7)
    console.log('protocol-forms-demo hostOutcome', outcome);
  }

  protected onAction(event: SmzRendererActionEvent): void {
    this.declarativeActionHandlers.handle(event);
  }
}
