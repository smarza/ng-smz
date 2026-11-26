import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { SmzInputMaskComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

function dirtyInvalidControl(): FormControl<string | null> {
  const control = new FormControl<string | null>(null, Validators.required);
  control.markAsDirty();
  return control;
}

/** Galeria: campo com máscara em todos os estados e formatos de máscara. */
@Component({
  selector: 'smz-gallery-input-mask-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, SmzInputMaskComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Estados" [columns]="4">
      <smz-gallery-case label="padrão"><ui-input-mask class="w-full" mask="(99) 99999-9999" /></smz-gallery-case>
      <smz-gallery-case label="placeholder"><ui-input-mask class="w-full" mask="(99) 99999-9999" placeholder="(00) 00000-0000" /></smz-gallery-case>
      <smz-gallery-case label="preenchido"><ui-input-mask class="w-full" mask="(99) 99999-9999" [formControl]="phone" /></smz-gallery-case>
      <smz-gallery-case label="preenchido parcialmente"><ui-input-mask class="w-full" mask="(99) 99999-9999" [formControl]="partialPhone" /></smz-gallery-case>
      <smz-gallery-case label="hover" force="hover"><ui-input-mask class="w-full" mask="(99) 99999-9999" [formControl]="phone" /></smz-gallery-case>
      <smz-gallery-case label="foco" force="focus"><ui-input-mask class="w-full" mask="(99) 99999-9999" [formControl]="phone" /></smz-gallery-case>
      <smz-gallery-case label="foco · vazio" force="focus"><ui-input-mask class="w-full" mask="(99) 99999-9999" placeholder="(00) 00000-0000" /></smz-gallery-case>
      <smz-gallery-case label="somente leitura"><ui-input-mask class="w-full" mask="(99) 99999-9999" readonly [formControl]="phone" /></smz-gallery-case>
      <smz-gallery-case label="somente leitura · foco" force="focus"><ui-input-mask class="w-full" mask="(99) 99999-9999" readonly [formControl]="phone" /></smz-gallery-case>
      <smz-gallery-case label="desabilitado"><ui-input-mask class="w-full" mask="(99) 99999-9999" disabled /></smz-gallery-case>
      <smz-gallery-case label="desabilitado · placeholder"><ui-input-mask class="w-full" mask="(99) 99999-9999" placeholder="(00) 00000-0000" disabled /></smz-gallery-case>
      <smz-gallery-case label="desabilitado · preenchido"><ui-input-mask class="w-full" mask="(99) 99999-9999" [formControl]="disabledPhone" /></smz-gallery-case>
      <smz-gallery-case label="controle inválido e sujo"><ui-input-mask class="w-full" mask="(99) 99999-9999" placeholder="Obrigatório" [formControl]="invalidPhone" /></smz-gallery-case>
      <smz-gallery-case label="controle inválido e sujo · foco" force="focus"><ui-input-mask class="w-full" mask="(99) 99999-9999" placeholder="Obrigatório" [formControl]="invalidPhoneFocus" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Máscaras" [columns]="4">
      <smz-gallery-case label="CPF · 999.999.999-99"><ui-input-mask class="w-full" mask="999.999.999-99" [formControl]="cpf" /></smz-gallery-case>
      <smz-gallery-case label="CEP · 99999-999"><ui-input-mask class="w-full" mask="99999-999" [formControl]="cep" /></smz-gallery-case>
      <smz-gallery-case label="data · 99/99/9999"><ui-input-mask class="w-full" mask="99/99/9999" [formControl]="date" /></smz-gallery-case>
      <smz-gallery-case label="placa · aaa-9*99"><ui-input-mask class="w-full" mask="aaa-9*99" [formControl]="plate" /></smz-gallery-case>
      <smz-gallery-case label="opcional · (99) 9999-9999?9"><ui-input-mask class="w-full" mask="(99) 9999-9999?9" [formControl]="landline" /></smz-gallery-case>
      <smz-gallery-case label="slotChar · parcial"><ui-input-mask class="w-full" mask="99/99/9999" slotChar="#" [formControl]="partialDate" /></smz-gallery-case>
      <smz-gallery-case label="unmask"><ui-input-mask class="w-full" mask="999.999.999-99" unmask [formControl]="cpf" /></smz-gallery-case>
      <smz-gallery-case label="type password"><ui-input-mask class="w-full" mask="9999" type="password" [formControl]="pin" /></smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class InputMaskGalleryEntryComponent {
  protected readonly phone = new FormControl<string | null>('11987654321');
  protected readonly partialPhone = new FormControl<string | null>('11987');
  protected readonly disabledPhone = new FormControl<string | null>({ value: '11987654321', disabled: true });
  protected readonly invalidPhone = dirtyInvalidControl();
  protected readonly invalidPhoneFocus = dirtyInvalidControl();

  protected readonly cpf = new FormControl<string | null>('12345678909');
  protected readonly cep = new FormControl<string | null>('01310100');
  protected readonly date = new FormControl<string | null>('15032024');
  protected readonly partialDate = new FormControl<string | null>('1503');
  protected readonly plate = new FormControl<string | null>('ABC1D23');
  protected readonly landline = new FormControl<string | null>('1133445566');
  protected readonly pin = new FormControl<string | null>('1234');
}
