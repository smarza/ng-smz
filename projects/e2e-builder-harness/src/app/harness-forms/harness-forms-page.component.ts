import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { map } from 'rxjs';
import { NgxSmzFormsModule, type SmzForm, type SmzFormsResponse } from '@ngx-smz/core';
import { getHarnessFormConfig } from './harness-form-scenarios';

@Component({
  selector: 'app-harness-forms-page',
  standalone: true,
  imports: [NgxSmzFormsModule, RouterModule],
  template: `
    @if (config(); as formConfig) {
      <section
        [attr.data-testid]="'harness-forms-' + caseId()"
        class="harness-form-section"
      >
        <smz-form-group
          #smzForm
          [config]="formConfig"
          (statusChanges)="onStatusChanges($event, smzForm)"
          (submit)="onSubmit($event)"
          (initialStateChanged)="onInitialStateChanged($event)"
        />

        @if (isFormBuilderScenario()) {
          <div class="harness-form-builder-probes" aria-hidden="true">
            <span data-testid="harness-form-status-change-count">{{ statusChangeCount() }}</span>
            <span data-testid="harness-form-submit-count">{{ submitEventCount() }}</span>
            <span data-testid="harness-form-initial-state-count">{{ initialStateChangedCount() }}</span>
            <span data-testid="harness-form-last-is-valid">{{ lastIsValid() }}</span>
            <pre data-testid="harness-form-last-data-json">{{ lastDataJson() }}</pre>
          </div>
        }
      </section>
    } @else {
      <p data-testid="harness-unknown-case">Unknown scenario: {{ caseId() }}</p>
    }
  `,
  styles: [
    `
      .harness-form-section {
        padding: 1rem;
      }

      .harness-form-builder-probes {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
    `,
  ],
})
export class HarnessFormsPageComponent {
  private readonly route = inject(ActivatedRoute);

  /**
   * Route param (must match a key in {@link getHarnessFormConfig}).
   */
  protected readonly caseId = toSignal(
    this.route.paramMap.pipe(map((paramMap) => paramMap.get('caseId') ?? '')),
    { initialValue: '' },
  );

  protected readonly isFormBuilderScenario = computed(
    () =>
      this.caseId().startsWith('smz-form-builder-')
      || this.caseId().startsWith('smz-form-group-builder-')
      || this.caseId().startsWith('smz-form-input-builder-'),
  );

  protected readonly statusChangeCount = signal(0);
  protected readonly submitEventCount = signal(0);
  protected readonly initialStateChangedCount = signal(0);
  protected readonly lastDataJson = signal('');
  protected readonly lastIsValid = signal('');

  protected readonly config = computed((): SmzForm<unknown> | undefined => {
    const id = this.caseId();

    if (id === '') {
      return undefined;
    }

    return getHarnessFormConfig(id);
  });

  protected onStatusChanges(
    response: SmzFormsResponse<unknown>,
    formHost?: { isValid: boolean } | null,
  ): void {
    if (
      !this.caseId().startsWith('smz-form-builder-')
      && !this.caseId().startsWith('smz-form-input-builder-')
    ) {
      return;
    }

    this.statusChangeCount.update((value) => value + 1);
    this.lastDataJson.set(JSON.stringify(response.data ?? {}));

    const combinedIsValid =
      formHost != null && typeof formHost.isValid === 'boolean' ? formHost.isValid : response.isValid;
    this.lastIsValid.set(String(combinedIsValid));
  }

  protected onSubmit(_response: SmzFormsResponse<unknown>): void {
    if (
      !this.caseId().startsWith('smz-form-builder-')
      && !this.caseId().startsWith('smz-form-input-builder-')
    ) {
      return;
    }

    this.submitEventCount.update((value) => value + 1);
  }

  protected onInitialStateChanged(_response: SmzFormsResponse<unknown>): void {
    if (
      !this.caseId().startsWith('smz-form-builder-')
      && !this.caseId().startsWith('smz-form-input-builder-')
    ) {
      return;
    }

    this.initialStateChangedCount.update((value) => value + 1);
  }
}
