import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzProgressBarComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/** Galeria: barra de progresso determinada (extremos e intermediários), sem rótulo e indeterminada. */
@Component({
  selector: 'smz-gallery-progress-bar-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzProgressBarComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Determinada · com rótulo" [columns]="3">
      @for (value of values; track value) {
        <smz-gallery-case [label]="value + '%'">
          <ui-progress-bar class="w-full" [value]="value" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Determinada · sem rótulo (showValue=false)" [columns]="3">
      @for (value of extremes; track value) {
        <smz-gallery-case [label]="value + '% · sem rótulo'">
          <ui-progress-bar class="w-full" [value]="value" [showValue]="false" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Indeterminada" [columns]="3">
      <smz-gallery-case label="indeterminada">
        <ui-progress-bar class="w-full" mode="indeterminate" />
      </smz-gallery-case>
      <smz-gallery-case label="indeterminada · valor ignorado">
        <ui-progress-bar class="w-full" mode="indeterminate" [value]="40" />
      </smz-gallery-case>
      <smz-gallery-case label="indeterminada · sem rótulo">
        <ui-progress-bar class="w-full" mode="indeterminate" [showValue]="false" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Valores fora da faixa" [columns]="4">
      <smz-gallery-case label="negativo (vira 0%)">
        <ui-progress-bar class="w-full" [value]="-20" />
      </smz-gallery-case>
      <smz-gallery-case label="acima de 100 (vira 100%)">
        <ui-progress-bar class="w-full" [value]="150" />
      </smz-gallery-case>
      <smz-gallery-case label="nulo (vira 0%)">
        <ui-progress-bar class="w-full" [value]="null" />
      </smz-gallery-case>
      <smz-gallery-case label="fracionado (arredonda: 33,4 → 33%)">
        <ui-progress-bar class="w-full" [value]="33.4" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Larguras" [columns]="3">
      <smz-gallery-case label="estreita">
        <ui-progress-bar class="w-24" [value]="50" />
      </smz-gallery-case>
      <smz-gallery-case label="média">
        <ui-progress-bar class="w-48" [value]="50" />
      </smz-gallery-case>
      <smz-gallery-case label="largura total">
        <ui-progress-bar class="w-full" [value]="50" />
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class ProgressBarGalleryEntryComponent {
  /** 5 e 9 ficam abaixo do limite de 10% em que o rótulo aparece. */
  protected readonly values: number[] = [0, 5, 9, 10, 25, 50, 75, 99, 100];
  protected readonly extremes: number[] = [0, 50, 100];
}
