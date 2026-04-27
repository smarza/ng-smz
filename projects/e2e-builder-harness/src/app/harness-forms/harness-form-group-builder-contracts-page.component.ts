import { Component, signal } from '@angular/core';
import { runSmzFormGroupBuilderContracts, type HarnessFormGroupBuilderContractResult } from './harness-form-group-builder-contracts';

@Component({
  selector: 'app-harness-form-group-builder-contracts-page',
  standalone: true,
  template: `
    <section class="harness-form-group-contracts" data-testid="harness-form-group-builder-contracts-root">
      <h1>SmzFormGroupBuilder contracts</h1>

      <ul class="contract-list">
        @for (result of results(); track result.id) {
          <li
            class="contract-row"
            [attr.data-testid]="'harness-form-group-contract-' + result.id"
            [attr.data-pass]="result.pass"
          >
            <span class="contract-id">{{ result.id }}</span>
            <span class="contract-detail">{{ result.detail }}</span>
          </li>
        }
      </ul>
    </section>
  `,
  styles: [
    `
      .harness-form-group-contracts {
        padding: 1rem;
      }

      .contract-list {
        list-style: none;
        padding: 0;
        margin: 0;
      }

      .contract-row {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        margin-bottom: 0.75rem;
      }

      .contract-id {
        font-weight: 600;
      }

      .contract-detail {
        color: var(--text-color-secondary, #666);
        font-size: 0.9rem;
      }
    `,
  ],
})
export class HarnessFormGroupBuilderContractsPageComponent {
  protected readonly results = signal<HarnessFormGroupBuilderContractResult[]>(runSmzFormGroupBuilderContracts());
}
