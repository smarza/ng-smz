import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type SmzDividerLayout = 'horizontal' | 'vertical';

/** Linha separadora. Substitui o `p-divider` do PrimeNG (sem conteudo central). */
@Component({
  selector: 'smz-divider',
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
      ? 'mx-3 block w-px self-stretch bg-ui-line'
      : 'my-4 block h-px w-full bg-ui-line',
  );
}
