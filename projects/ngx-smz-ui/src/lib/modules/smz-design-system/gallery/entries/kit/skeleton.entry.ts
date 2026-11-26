import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzSkeletonComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface SkeletonSize {
  label: string;
  width: string;
  height: string;
}

/** Galeria: skeleton nas duas formas, em vários tamanhos e nas composições usuais (texto, cartão, lista, tabela). */
@Component({
  selector: 'smz-gallery-skeleton-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzSkeletonComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Forma retângulo" [columns]="3">
      <smz-gallery-case label="padrão (100% × 1rem)">
        <div class="w-full"><ui-skeleton /></div>
      </smz-gallery-case>
      @for (size of rectangles; track size.label) {
        <smz-gallery-case [label]="size.label">
          <div class="w-full"><ui-skeleton shape="rectangle" [width]="size.width" [height]="size.height" /></div>
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Forma círculo" [columns]="4">
      @for (size of circles; track size.label) {
        <smz-gallery-case [label]="size.label">
          <ui-skeleton shape="circle" [width]="size.width" [height]="size.height" />
        </smz-gallery-case>
      }
      <smz-gallery-case label="círculo com lados diferentes (pílula)">
        <ui-skeleton shape="circle" width="6rem" height="2rem" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Composições" [columns]="2">
      <smz-gallery-case label="parágrafo">
        <div class="flex w-full flex-col gap-2">
          <ui-skeleton width="100%" />
          <ui-skeleton width="92%" />
          <ui-skeleton width="97%" />
          <ui-skeleton width="60%" />
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="avatar e texto">
        <div class="flex w-full items-center gap-3">
          <ui-skeleton class="shrink-0" shape="circle" width="3rem" height="3rem" />
          <div class="flex flex-1 flex-col gap-2">
            <ui-skeleton width="50%" height="1.25rem" />
            <ui-skeleton width="80%" height="0.75rem" />
          </div>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="cartão">
        <div class="flex w-full flex-col gap-3">
          <ui-skeleton height="8rem" />
          <ui-skeleton width="70%" height="1.5rem" />
          <ui-skeleton width="100%" />
          <ui-skeleton width="85%" />
          <div class="flex justify-end gap-2">
            <ui-skeleton width="5rem" height="2.25rem" />
            <ui-skeleton width="5rem" height="2.25rem" />
          </div>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="linhas de tabela">
        <div class="flex w-full flex-col gap-3">
          @for (row of rows; track row) {
            <div class="grid w-full grid-cols-4 gap-3">
              <ui-skeleton height="1.25rem" />
              <ui-skeleton height="1.25rem" />
              <ui-skeleton height="1.25rem" />
              <ui-skeleton height="1.25rem" />
            </div>
          }
        </div>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class SkeletonGalleryEntryComponent {
  protected readonly rectangles: SkeletonSize[] = [
    { label: 'linha fina (100% × 0.5rem)', width: '100%', height: '0.5rem' },
    { label: 'linha de título (60% × 1.5rem)', width: '60%', height: '1.5rem' },
    { label: 'campo (100% × 2.5rem)', width: '100%', height: '2.5rem' },
    { label: 'botão (6rem × 2.25rem)', width: '6rem', height: '2.25rem' },
    { label: 'quadrado (4rem × 4rem)', width: '4rem', height: '4rem' },
    { label: 'imagem (100% × 8rem)', width: '100%', height: '8rem' },
    { label: 'largura em px (120px × 16px)', width: '120px', height: '16px' },
  ];

  protected readonly circles: SkeletonSize[] = [
    { label: 'círculo 1.5rem', width: '1.5rem', height: '1.5rem' },
    { label: 'círculo 3rem', width: '3rem', height: '3rem' },
    { label: 'círculo 5rem', width: '5rem', height: '5rem' },
  ];

  protected readonly rows: number[] = [1, 2, 3, 4];
}
