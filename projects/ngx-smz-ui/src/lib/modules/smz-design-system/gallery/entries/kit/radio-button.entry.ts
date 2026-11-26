import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SmzRadioButtonComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/** Galeria: radio desmarcado e selecionado em todos os estados, isolado e em grupo. */
@Component({
  selector: 'smz-gallery-radio-button-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, SmzRadioButtonComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Desmarcado" [columns]="4">
      <smz-gallery-case label="padrão"><ui-radio-button name="gallery-radio-off" value="pix" label="Pix" [formControl]="empty" /></smz-gallery-case>
      <smz-gallery-case label="hover" force="hover"><ui-radio-button name="gallery-radio-off-hover" value="pix" label="Pix" [formControl]="empty" /></smz-gallery-case>
      <smz-gallery-case label="foco" force="focus-visible"><ui-radio-button name="gallery-radio-off-focus" value="pix" label="Pix" [formControl]="empty" /></smz-gallery-case>
      <smz-gallery-case label="desabilitado"><ui-radio-button name="gallery-radio-off-disabled" value="pix" label="Pix" [formControl]="disabledEmpty" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Selecionado" [columns]="4">
      <smz-gallery-case label="padrão"><ui-radio-button name="gallery-radio-on" value="pix" label="Pix" [formControl]="pix" /></smz-gallery-case>
      <smz-gallery-case label="hover" force="hover"><ui-radio-button name="gallery-radio-on-hover" value="pix" label="Pix" [formControl]="pix" /></smz-gallery-case>
      <smz-gallery-case label="foco" force="focus-visible"><ui-radio-button name="gallery-radio-on-focus" value="pix" label="Pix" [formControl]="pix" /></smz-gallery-case>
      <smz-gallery-case label="desabilitado"><ui-radio-button name="gallery-radio-on-disabled" value="pix" label="Pix" [formControl]="disabledPix" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Rótulo" [columns]="4">
      <smz-gallery-case label="sem rótulo · desmarcado"><ui-radio-button name="gallery-radio-bare-off" value="pix" [formControl]="empty" /></smz-gallery-case>
      <smz-gallery-case label="sem rótulo · selecionado"><ui-radio-button name="gallery-radio-bare-on" value="pix" [formControl]="pix" /></smz-gallery-case>
      <smz-gallery-case label="conteúdo projetado"><ui-radio-button name="gallery-radio-projected" value="pix" [formControl]="pix"><span>Pix <strong>com desconto</strong></span></ui-radio-button></smz-gallery-case>
      <smz-gallery-case label="entrada disabled (sem formulário)"><ui-radio-button name="gallery-radio-input-disabled" value="pix" label="Pix" disabled /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Grupo" [columns]="3">
      <smz-gallery-case label="vertical · um selecionado">
        <div class="flex flex-col gap-2">
          @for (option of options; track option.value) {
            <ui-radio-button name="gallery-radio-group" [value]="option.value" [label]="option.label" [formControl]="group" />
          }
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="vertical · nenhum selecionado">
        <div class="flex flex-col gap-2">
          @for (option of options; track option.value) {
            <ui-radio-button name="gallery-radio-group-empty" [value]="option.value" [label]="option.label" [formControl]="groupEmpty" />
          }
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="vertical · desabilitado">
        <div class="flex flex-col gap-2">
          @for (option of options; track option.value) {
            <ui-radio-button name="gallery-radio-group-disabled" [value]="option.value" [label]="option.label" [formControl]="groupDisabled" />
          }
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="horizontal · um selecionado">
        <div class="flex flex-wrap gap-4">
          @for (option of options; track option.value) {
            <ui-radio-button name="gallery-radio-group-inline" [value]="option.value" [label]="option.label" [formControl]="groupInline" />
          }
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="horizontal · foco no segundo" force="focus-visible" target="ui-radio-button:nth-child(2) input">
        <div class="flex flex-wrap gap-4">
          @for (option of options; track option.value) {
            <ui-radio-button name="gallery-radio-group-focus" [value]="option.value" [label]="option.label" [formControl]="groupFocus" />
          }
        </div>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class RadioButtonGalleryEntryComponent {
  protected readonly options: Array<{ value: string; label: string }> = [
    { value: 'pix', label: 'Pix' },
    { value: 'boleto', label: 'Boleto' },
    { value: 'cartao', label: 'Cartão de crédito' },
  ];

  protected readonly empty = new FormControl<string | null>(null);
  protected readonly pix = new FormControl<string | null>('pix');
  protected readonly disabledEmpty = new FormControl<string | null>({ value: null, disabled: true });
  protected readonly disabledPix = new FormControl<string | null>({ value: 'pix', disabled: true });

  protected readonly group = new FormControl<string | null>('boleto');
  protected readonly groupEmpty = new FormControl<string | null>(null);
  protected readonly groupDisabled = new FormControl<string | null>({ value: 'boleto', disabled: true });
  protected readonly groupInline = new FormControl<string | null>('boleto');
  protected readonly groupFocus = new FormControl<string | null>('pix');
}
