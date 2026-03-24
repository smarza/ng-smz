import { HttpClient } from '@angular/common/http';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type {
  SmzJsonRenderSpec,
  SmzRendererActionEvent,
  SmzSpecificationValidationIssue,
} from '@ngx-smz/json-render';
import { SmzJsonRendererComponent } from '@ngx-smz/json-render';

@Component({
  selector: 'app-json-render-demo',
  standalone: true,
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- Angular standalone `imports` tuple typing
  imports: [SmzJsonRendererComponent],
  templateUrl: './json-render-demo.component.html',
  styleUrl: './json-render-demo.component.scss',
})
export class JsonRenderDemoComponent {
  private readonly httpClient = inject(HttpClient);

  private readonly destroyRef = inject(DestroyRef);

  /** Raw JSON: native {@link SmzJsonRenderSpec} or json-render.dev `elements` export. */
  protected readonly activeSpec = signal<unknown | undefined>(undefined);

  protected readonly lastValidationIssues = signal<SmzSpecificationValidationIssue[]>([]);

  protected readonly actionLog = signal<SmzRendererActionEvent[]>([]);

  protected readonly actionLogJson = computed(() => JSON.stringify(this.actionLog()));

  protected readonly useInvalidToggle = signal(false);

  constructor() {
    this.loadLoginFixture();
  }

  protected onSpecificationInvalid(issues: SmzSpecificationValidationIssue[]): void {
    this.lastValidationIssues.set(issues);

    // eslint-disable-next-line no-console -- demo host observability (US1)
    console.log('specificationInvalid', issues);
  }

  protected onAction(event: SmzRendererActionEvent): void {
    const previousItems = this.actionLog() as SmzRendererActionEvent[];
    const nextItems: SmzRendererActionEvent[] = previousItems.concat(event);

    this.actionLog.set(nextItems);
  }

  protected toggleInvalidSpec(): void {
    const next = !this.useInvalidToggle();
    this.useInvalidToggle.set(next);

    if (next) {
      this.activeSpec.set(this.buildInvalidSpec());
    }
    else {
      this.loadLoginFixture();
    }
  }

  private loadLoginFixture(): void {
    this.httpClient
      .get<unknown>('/assets/json-render/login-spec-playground.json')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((spec) => {
        this.activeSpec.set(spec);
      });
  }

  private buildInvalidSpec(): SmzJsonRenderSpec {
    if (this.activeSpec() === undefined) {
      return {
        version: '0.1.0',
        root: { id: 'x', type: 'smz.page', children: [] },
      };
    }

    return {
      version: '0.1.0',
      root: {
        id: 'login-page',
        type: 'smz.page',
        children: [
          {
            id: 'bad-form',
            type: 'smz.form',
            props: {
              formId: 'missing-form',
            },
            children: [
              {
                id: 'submit',
                type: 'smz.button',
                props: {
                  label: 'Submit',
                  action: {
                    type: 'submit',
                    formId: 'login-form',
                  },
                },
              },
            ],
          },
        ],
      },
    };
  }
}
