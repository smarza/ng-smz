import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SmzColorPickerComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/**
 * Galeria: seletor de cor (amostra) em todos os estados.
 * O painel de escolha é o seletor nativo do navegador (fora do DOM da página), por isso não há cena `open`.
 */
@Component({
  selector: 'smz-gallery-color-picker-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, SmzColorPickerComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Estados" [columns]="4">
      <smz-gallery-case label="sem valor (preto)"><ui-color-picker /></smz-gallery-case>
      <smz-gallery-case label="com valor"><ui-color-picker [formControl]="blue" /></smz-gallery-case>
      <smz-gallery-case label="hover" force="hover"><ui-color-picker [formControl]="blue" /></smz-gallery-case>
      <smz-gallery-case label="foco" force="focus"><ui-color-picker [formControl]="blue" /></smz-gallery-case>
      <smz-gallery-case label="desabilitado · sem valor"><ui-color-picker disabled /></smz-gallery-case>
      <smz-gallery-case label="desabilitado · com valor"><ui-color-picker [formControl]="disabledBlue" /></smz-gallery-case>
      <smz-gallery-case label="valor inválido (cai em preto)"><ui-color-picker [formControl]="malformed" /></smz-gallery-case>
      <smz-gallery-case label="valor com # e maiúsculas"><ui-color-picker [formControl]="hashed" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Valores" [columns]="6">
      @for (sample of samples; track sample.label) {
        <smz-gallery-case [label]="sample.label"><ui-color-picker [formControl]="sample.control" /></smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Com rótulo" [columns]="2">
      <smz-gallery-case label="rótulo associado por inputId">
        <div class="flex items-center gap-2">
          <ui-color-picker inputId="gallery-color-picker-brand" [formControl]="blue" />
          <label for="gallery-color-picker-brand">Cor da marca</label>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="rótulo · desabilitado">
        <div class="flex items-center gap-2">
          <ui-color-picker inputId="gallery-color-picker-brand-disabled" [formControl]="disabledBlue" />
          <label for="gallery-color-picker-brand-disabled">Cor da marca</label>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class ColorPickerGalleryEntryComponent {
  protected readonly blue = new FormControl<string | null>('1d4ed8');
  protected readonly disabledBlue = new FormControl<string | null>({ value: '1d4ed8', disabled: true });
  protected readonly malformed = new FormControl<string | null>('azul');
  protected readonly hashed = new FormControl<string | null>('#1D4ED8');

  protected readonly samples: Array<{ label: string; control: FormControl<string | null> }> = [
    { label: 'branco', control: new FormControl<string | null>('ffffff') },
    { label: 'preto', control: new FormControl<string | null>('000000') },
    { label: 'vermelho', control: new FormControl<string | null>('dc2626') },
    { label: 'verde', control: new FormControl<string | null>('16a34a') },
    { label: 'amarelo', control: new FormControl<string | null>('facc15') },
    { label: 'roxo', control: new FormControl<string | null>('7c3aed') },
  ];
}
