import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type SmzDividerLayout = 'horizontal' | 'vertical';

/** Linha separadora. Substitui o `p-divider` do PrimeNG (sem conteudo central). */
@Component({
  selector: 'ui-divider',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'separator',
    '[attr.aria-orientation]': 'layout()',
    '[class]': 'classes()',
  },
  template: '',
})
export class SmzDividerComponent {
  public readonly layout = input<SmzDividerLayout>('horizontal');

  protected readonly classes = computed(() =>
    this.layout() === 'vertical'
      ? 'mx-ui-divider-vertical block w-ui-divider-size self-stretch bg-ui-divider'
      : 'my-ui-divider-horizontal block h-ui-divider-size w-full bg-ui-divider',
  );
}
