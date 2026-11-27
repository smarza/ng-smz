import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type SmzSkeletonShape = 'rectangle' | 'circle';

/** Placeholder de carregamento. Substitui o `p-skeleton` do PrimeNG. */
@Component({
  selector: 'ui-skeleton',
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
      ? 'block animate-pulse rounded-ui-skeleton-circle bg-ui-skeleton'
      : 'block animate-pulse rounded-ui-skeleton bg-ui-skeleton',
  );
}
