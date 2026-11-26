import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Um caso da galeria: um rótulo e o componente em um estado.
 *
 * `force` declara pseudo-estados que a captura automática precisa forçar (`hover`, `focus`, `focus-visible`,
 * `active`, separados por espaço) e `target` o seletor do elemento que os recebe (padrão: o primeiro elemento
 * focável do caso). Fora do teste o estado é obtido interagindo com o componente.
 */
@Component({
  selector: 'smz-gallery-case',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'flex min-w-0 flex-col gap-2',
    'data-smz-gallery-case': '',
    '[attr.data-smz-force]': 'force() || null',
    '[attr.data-smz-force-target]': 'target() || null',
  },
  template: `
    <span class="font-ui text-ui-xs text-ui-fg-muted" data-smz-gallery-case-label>{{ label() }}</span>
    <div class="flex min-w-0 flex-wrap items-start gap-3"><ng-content /></div>
  `,
})
export class SmzGalleryCaseComponent {
  public readonly label = input.required<string>();
  public readonly force = input<string>('');
  public readonly target = input<string>('');
}
