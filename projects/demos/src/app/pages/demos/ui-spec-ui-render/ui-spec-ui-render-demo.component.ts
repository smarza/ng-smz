import { HttpClient } from '@angular/common/http';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { SmzRendererActionEvent } from '@ngx-smz/json-render';
import type { UiRenderHostOutcome } from '@ngx-smz/ui-render';
import { UiDeclarativeRendererComponent } from '@ngx-smz/ui-render';

import { buildLoginReferenceSpecificationThroughDocumentBuilder } from './build-login-reference-specification';

@Component({
  selector: 'app-ui-spec-ui-render-demo',
  standalone: true,
  imports: [UiDeclarativeRendererComponent],
  templateUrl: './ui-spec-ui-render-demo.component.html',
  styleUrl: './ui-spec-ui-render-demo.component.scss',
})
export class UiSpecUiRenderDemoComponent {
  private readonly httpClient = inject(HttpClient);

  private readonly destroyRef = inject(DestroyRef);

  protected readonly specificationFromJsonAsset = signal<unknown | undefined>(undefined);

  protected readonly specificationFromDocumentBuilder = signal<unknown>(
    buildLoginReferenceSpecificationThroughDocumentBuilder() ?? {},
  );

  protected readonly lastHostOutcomeJson = signal<string>('');

  protected readonly lastHostOutcomeFromBuilderJson = signal<string>('');

  protected readonly actionLog = signal<SmzRendererActionEvent[]>([]);

  protected readonly actionLogJson = computed(() => JSON.stringify(this.actionLog()));

  constructor() {
    this.loadLoginFixtureFromAssets();
  }

  protected onHostOutcomeFromJson(outcome: UiRenderHostOutcome): void {
    this.lastHostOutcomeJson.set(JSON.stringify(outcome));

    // eslint-disable-next-line no-console -- demo host observability (US3)
    console.log('hostOutcome (JSON asset)', outcome);
  }

  protected onHostOutcomeFromBuilder(outcome: UiRenderHostOutcome): void {
    this.lastHostOutcomeFromBuilderJson.set(JSON.stringify(outcome));

    // eslint-disable-next-line no-console -- demo host observability (US3)
    console.log('hostOutcome (Build)', outcome);
  }

  protected onAction(event: SmzRendererActionEvent): void {
    const previousItems = this.actionLog() as SmzRendererActionEvent[];
    const nextItems: SmzRendererActionEvent[] = previousItems.concat(event);

    this.actionLog.set(nextItems);
  }

  protected onStateBindingChange(event: unknown): void {
    // eslint-disable-next-line no-console -- demo host observability (US3b)
    console.log('stateBindingChange', event);
  }

  private loadLoginFixtureFromAssets(): void {
    this.httpClient
      .get<unknown>('/assets/ui-spec/login-spec-playground.json')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((specification) => {
        this.specificationFromJsonAsset.set(specification);
      });
  }
}
