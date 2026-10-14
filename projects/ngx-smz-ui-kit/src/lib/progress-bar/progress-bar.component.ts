import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type SmzProgressBarMode = 'determinate' | 'indeterminate';

/** Barra de progresso. Substitui o `p-progressbar` do PrimeNG. */
@Component({
  selector: 'smz-progress-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'progressbar',
    class: 'block',
    'aria-valuemin': '0',
    'aria-valuemax': '100',
    '[attr.aria-valuenow]': 'mode() === "determinate" ? percent() : null',
  },
  template: `
    <div class="relative h-5 w-full overflow-hidden rounded-full bg-ui-surface-3">
      <div
        class="flex h-full items-center justify-center rounded-full bg-ui-primary font-ui text-ui-xs text-ui-on-primary transition-[width] duration-ui"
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
  public readonly showValue = input(true);

  protected readonly percent = computed(() => Math.min(100, Math.max(0, Math.round(this.value() ?? 0))));
}
