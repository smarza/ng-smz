import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type SmzSkeletonShape = 'rectangle' | 'circle';

/** Placeholder de carregamento. Substitui o `p-skeleton` do PrimeNG. */
@Component({
  selector: 'smz-skeleton',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '[class]': 'classes()',
    '[style.width]': 'width()',
    '[style.height]': 'height()',
  },
  template: '',
})
export class SmzSkeletonComponent {
  public readonly shape = input<SmzSkeletonShape>('rectangle');
  public readonly width = input('100%');
  public readonly height = input('1rem');

  protected readonly classes = computed(() =>
    this.shape() === 'circle'
      ? 'block animate-pulse rounded-full bg-ui-surface-3'
      : 'block animate-pulse rounded-control bg-ui-surface-3',
  );
}
