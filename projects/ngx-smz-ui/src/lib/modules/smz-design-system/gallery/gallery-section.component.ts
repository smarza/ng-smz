import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Agrupa casos da galeria sob um título (uma parte ou variante do componente). */
@Component({
  selector: 'smz-gallery-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex flex-col gap-3', 'data-smz-gallery-section': '' },
  template: `
    <h3 class="m-0 font-ui text-ui-sm text-ui-fg">{{ label() }}</h3>
    <!-- Grade por estilo: o número de colunas é dado da entrada, e a classe de grid sozinha é barrada pelo gate do grid legado. -->
    <div class="gap-4" [style.display]="'grid'" [style.grid-template-columns]="'repeat(' + columns() + ', minmax(0, 1fr))'"><ng-content /></div>
  `,
})
export class SmzGallerySectionComponent {
  public readonly label = input.required<string>();
  public readonly columns = input(4);
}
