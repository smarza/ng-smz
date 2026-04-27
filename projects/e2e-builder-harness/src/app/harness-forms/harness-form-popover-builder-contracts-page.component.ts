import { Component, signal } from '@angular/core';
import {
  runSmzFormPopoverBuilderContracts,
  type HarnessFormPopoverBuilderContractResult,
} from './harness-form-popover-builder-contracts';

@Component({
  selector: 'app-harness-form-popover-builder-contracts-page',
  standalone: true,
  template: `
    <section class="harness-popover-contracts" data-testid="harness-form-popover-builder-contracts-root">
      <h1>SmzFormPopoverBuilder contracts</h1>

      <ul class="contract-list">
        @for (result of results(); track result.id) {
          <li
            class="contract-row"
            [attr.data-testid]="'harness-form-popover-contract-' + result.id"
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
      .harness-popover-contracts {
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
export class HarnessFormPopoverBuilderContractsPageComponent {
  protected readonly results = signal<HarnessFormPopoverBuilderContractResult[]>(runSmzFormPopoverBuilderContracts());
}
