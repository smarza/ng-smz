import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { map } from 'rxjs';
import { NgxSmzFormsModule, type SmzForm } from '@ngx-smz/core';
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
        <smz-form-group [config]="formConfig" />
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

  protected readonly config = computed((): SmzForm<unknown> | undefined => {
    const id = this.caseId();

    if (id === '') {
      return undefined;
    }

    return getHarnessFormConfig(id);
  });
}
