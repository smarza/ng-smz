import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, DestroyRef, effect, inject, model, signal } from '@angular/core';
import { DemoCodeBlockComponent } from '../../../components/demo-code-block/demo-code-block.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { SmzBeforeCatalogActionEvent, SmzRendererActionEvent } from '@ngx-smz/ui-spec-render';
import type { UiRenderHostOutcome } from '@ngx-smz/ui-spec-host';
import { UiDeclarativeRendererComponent } from '@ngx-smz/ui-spec-host';
import { catchError, finalize, of } from 'rxjs';

import { DeclarativeActionHandlersService } from '../../../declarative-actions/declarative-action-handlers.service';
import { buildLoginReferenceSpecificationThroughDocumentBuilder } from './build-login-reference-specification';
import { UI_SPEC_DEMO_API_BASE_URL } from './ui-spec-demo-api.config';
import { SmzTabComponent, SmzTabListComponent, SmzTabPanelComponent, SmzTabPanelsComponent, SmzTabsComponent } from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-ui-spec-ui-render-demo',
  standalone: true,
  imports: [NgTemplateOutlet, UiDeclarativeRendererComponent, SmzTabsComponent, SmzTabListComponent, SmzTabComponent, SmzTabPanelsComponent, SmzTabPanelComponent, DemoCodeBlockComponent],
  templateUrl: './ui-spec-ui-render-demo.component.html',
  styleUrl: './ui-spec-ui-render-demo.component.scss',
})
export class UiSpecUiRenderDemoComponent {
  private readonly httpClient = inject(HttpClient);

  private readonly destroyRef = inject(DestroyRef);

  private readonly declarativeActionHandlers = inject(DeclarativeActionHandlersService);

  protected readonly activeTab = model<string>('json');

  protected readonly specificationFromJsonAsset = signal<unknown | undefined>(undefined);

  protected readonly specificationFromDocumentBuilder = signal<unknown>(
    buildLoginReferenceSpecificationThroughDocumentBuilder() ?? {},
  );

  protected readonly specificationFromApi = signal<unknown | undefined>(undefined);

  protected readonly apiFetchError = signal<string | null>(null);

  protected readonly apiFetchLoading = signal(false);

  protected readonly lastHostOutcomeJson = signal<string>('');

  protected readonly lastHostOutcomeFromBuilderJson = signal<string>('');

  protected readonly lastHostOutcomeFromApiJson = signal<string>('');

  protected readonly lastActionEvent = signal<SmzRendererActionEvent | null>(null);

  protected readonly lastBeforeCatalogJson = signal<string>('');

  /**
   * When true, {@link SmzBeforeCatalogActionEvent.cancelDefault} runs in the synchronous pre-execution handler (FR-003 demo).
   */
  protected readonly vetoDefaultCatalogHandler = signal(false);

  protected readonly actionLogJson = computed(() => {
    const event = this.lastActionEvent();

    if (event === null) {
      return '';
    }

    return JSON.stringify(event, null, 2);
  });

  private previousActiveTab: string | undefined;

  constructor() {
    effect(() => {
      const currentActiveTab = this.activeTab();

      if (this.previousActiveTab !== undefined && this.previousActiveTab !== currentActiveTab) {
        this.lastActionEvent.set(null);
        this.lastBeforeCatalogJson.set('');
      }

      this.previousActiveTab = currentActiveTab;
    });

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

  protected onHostOutcomeFromApi(outcome: UiRenderHostOutcome): void {
    this.lastHostOutcomeFromApiJson.set(JSON.stringify(outcome));

    // eslint-disable-next-line no-console -- demo host observability (US3)
    console.log('hostOutcome (API)', outcome);
  }

  protected onAction(event: SmzRendererActionEvent): void {
    this.lastActionEvent.set(event);
    this.declarativeActionHandlers.handle(event);
  }

  protected onBeforeCatalogAction(event: SmzBeforeCatalogActionEvent): void {
    const vetoDefault = this.vetoDefaultCatalogHandler();

    if (vetoDefault) {
      event.cancelDefault();
    }

    this.lastBeforeCatalogJson.set(
      JSON.stringify(
        {
          actionName: event.actionName,
          params: event.params,
          metadata: event.metadata,
          defaultHandlerVetoed: vetoDefault,
        },
        null,
        2,
      ),
    );

    // eslint-disable-next-line no-console -- demo host observability (pre-execution)
    console.log('beforeCatalogAction', event.actionName, event.params, { defaultHandlerVetoed: vetoDefault });
  }

  protected onVetoDefaultCatalogHandlerChange(event: Event): void {
    const input = event.target;

    if (!(input instanceof HTMLInputElement)) {
      return;
    }

    this.vetoDefaultCatalogHandler.set(input.checked);
  }

  protected onStateBindingChange(event: unknown): void {
    // eslint-disable-next-line no-console -- demo host observability (US3b)
    console.log('stateBindingChange', event);
  }

  protected fetchSuppliersListSpecFromApi(): void {
    this.fetchSpecFromApi(`${UI_SPEC_DEMO_API_BASE_URL}/api/demo/suppliers-list-spec`);
  }

  protected fetchCreateSupplierFormSpecFromApi(): void {
    this.fetchSpecFromApi(`${UI_SPEC_DEMO_API_BASE_URL}/api/demo/suppliers-create-form-spec`);
  }

  private fetchSpecFromApi(url: string): void {
    this.apiFetchError.set(null);
    this.apiFetchLoading.set(true);

    this.httpClient
      .get<unknown>(url)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        catchError((error: unknown) => {
          let message: string;

          if (error instanceof HttpErrorResponse) {
            message =
              error.status === 0
                ? 'Network error (is the demo API running on http://localhost:5097?)'
                : `HTTP ${error.status} ${error.statusText}`;
          }
          else if (error instanceof Error) {
            message = error.message;
          }
          else {
            message = String(error);
          }

          this.apiFetchError.set(`Request failed: ${message}`);
          this.specificationFromApi.set(undefined);

          return of(undefined);
        }),
        finalize(() => {
          this.apiFetchLoading.set(false);
        }),
      )
      .subscribe((specification) => {
        if (specification === undefined) {
          return;
        }

        this.specificationFromApi.set(specification);
      });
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
