import { ChangeDetectionStrategy, Component, booleanAttribute, computed, input } from '@angular/core';

export type SmzProgressBarMode = 'determinate' | 'indeterminate';

/** Barra de progresso. Substitui o `p-progressbar` do PrimeNG. */
@Component({
  selector: 'ui-progress-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'progressbar',
    class: 'block h-ui-progress-bar',
    'aria-valuemin': '0',
    'aria-valuemax': '100',
    '[attr.aria-valuenow]': 'mode() === "determinate" ? percent() : null',
  },
  template: `
    <div data-smz-part="track" class="relative h-full w-full overflow-hidden rounded-ui-progress-bar-track bg-ui-progress-bar-track">
      <div
        data-smz-part="value"
        class="flex h-full items-center justify-center rounded-ui-progress-bar-value bg-ui-progress-bar-value font-ui text-ui-progress-bar-value-size text-ui-progress-bar-value transition-[width] duration-ui-progress-bar-value"
        [class.animate-pulse]="mode() === 'indeterminate'"
        [style.width.%]="mode() === 'indeterminate' ? 100 : percent()"
      >
        @if (showValue() && mode() === 'determinate' && percent() >= 10) {
          {{ percent() }}%
        }
      </div>
    </div>
  `,
})
export class SmzProgressBarComponent {
  public readonly value = input<number | null | undefined>(0);
  public readonly mode = input<SmzProgressBarMode>('determinate');
  public readonly showValue = input(true, { transform: booleanAttribute });

  protected readonly percent = computed(() => Math.min(100, Math.max(0, Math.round(this.value() ?? 0))));
}
