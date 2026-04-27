import { Component, signal } from '@angular/core';
import {
  runSmzFormConditionalTooltipBuilderContracts,
  type HarnessFormConditionalTooltipBuilderContractResult,
} from './harness-form-conditional-tooltip-builder-contracts';

@Component({
  selector: 'app-harness-form-conditional-tooltip-builder-contracts-page',
  standalone: true,
  template: `
    <section
      class="harness-conditional-tooltip-contracts"
      data-testid="harness-form-conditional-tooltip-builder-contracts-root"
    >
      <h1>SmzFormConditionalTooltipBuilder contracts</h1>

      <ul class="contract-list">
        @for (result of results(); track result.id) {
          <li
            class="contract-row"
            [attr.data-testid]="'harness-form-conditional-tooltip-contract-' + result.id"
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
      .harness-conditional-tooltip-contracts {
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
export class HarnessFormConditionalTooltipBuilderContractsPageComponent {
  protected readonly results = signal<HarnessFormConditionalTooltipBuilderContractResult[]>(
    runSmzFormConditionalTooltipBuilderContracts(),
  );
}
