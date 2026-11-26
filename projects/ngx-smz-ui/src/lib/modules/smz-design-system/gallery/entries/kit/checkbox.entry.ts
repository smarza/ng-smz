import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SmzCheckboxComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/** Galeria: checkbox desmarcado e marcado em todos os estados, no modo booleano e no modo grupo. */
@Component({
  selector: 'smz-gallery-checkbox-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, SmzCheckboxComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Desmarcado" [columns]="4">
      <smz-gallery-case label="padrão"><ui-checkbox label="Aceito os termos" [formControl]="off" /></smz-gallery-case>
      <smz-gallery-case label="hover" force="hover"><ui-checkbox label="Aceito os termos" [formControl]="off" /></smz-gallery-case>
      <smz-gallery-case label="foco" force="focus-visible"><ui-checkbox label="Aceito os termos" [formControl]="off" /></smz-gallery-case>
      <smz-gallery-case label="desabilitado"><ui-checkbox label="Aceito os termos" [formControl]="disabledOff" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Marcado" [columns]="4">
      <smz-gallery-case label="padrão"><ui-checkbox label="Aceito os termos" [formControl]="on" /></smz-gallery-case>
      <smz-gallery-case label="hover" force="hover"><ui-checkbox label="Aceito os termos" [formControl]="on" /></smz-gallery-case>
      <smz-gallery-case label="foco" force="focus-visible"><ui-checkbox label="Aceito os termos" [formControl]="on" /></smz-gallery-case>
      <smz-gallery-case label="desabilitado"><ui-checkbox label="Aceito os termos" [formControl]="disabledOn" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Rótulo" [columns]="4">
      <smz-gallery-case label="sem rótulo · desmarcado"><ui-checkbox [formControl]="off" /></smz-gallery-case>
      <smz-gallery-case label="sem rótulo · marcado"><ui-checkbox [formControl]="on" /></smz-gallery-case>
      <smz-gallery-case label="sem rótulo · foco" force="focus-visible"><ui-checkbox [formControl]="on" /></smz-gallery-case>
      <smz-gallery-case label="sem rótulo · desabilitado"><ui-checkbox disabled /></smz-gallery-case>
      <smz-gallery-case label="conteúdo projetado"><ui-checkbox [formControl]="on"><span>Receber <strong>novidades</strong> por e-mail</span></ui-checkbox></smz-gallery-case>
      <smz-gallery-case label="rótulo + conteúdo projetado"><ui-checkbox label="Notificações" [formControl]="on"><span>(opcional)</span></ui-checkbox></smz-gallery-case>
      <smz-gallery-case label="entrada disabled (sem formulário)"><ui-checkbox label="Aceito os termos" disabled /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Modo grupo (modelo é um array)" [columns]="3">
      <smz-gallery-case label="alguns marcados">
        <div class="flex flex-col gap-2">
          @for (option of options; track option.value) {
            <ui-checkbox name="gallery-checkbox-some" [value]="option.value" [label]="option.label" [formControl]="some" />
          }
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="nenhum marcado">
        <div class="flex flex-col gap-2">
          @for (option of options; track option.value) {
            <ui-checkbox name="gallery-checkbox-none" [value]="option.value" [label]="option.label" [formControl]="none" />
          }
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="grupo desabilitado">
        <div class="flex flex-col gap-2">
          @for (option of options; track option.value) {
            <ui-checkbox name="gallery-checkbox-disabled" [value]="option.value" [label]="option.label" [formControl]="disabledSome" />
          }
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="horizontal · todos marcados">
        <div class="flex flex-wrap gap-4">
          @for (option of options; track option.value) {
            <ui-checkbox name="gallery-checkbox-all" [value]="option.value" [label]="option.label" [formControl]="all" />
          }
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="binary com value · marcado"><ui-checkbox binary value="email" label="E-mail" [formControl]="on" /></smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class CheckboxGalleryEntryComponent {
  protected readonly options: Array<{ value: string; label: string }> = [
    { value: 'email', label: 'E-mail' },
    { value: 'sms', label: 'SMS' },
    { value: 'push', label: 'Notificação no aplicativo' },
  ];

  protected readonly off = new FormControl<boolean>(false);
  protected readonly on = new FormControl<boolean>(true);
  protected readonly disabledOff = new FormControl<boolean>({ value: false, disabled: true });
  protected readonly disabledOn = new FormControl<boolean>({ value: true, disabled: true });

  protected readonly none = new FormControl<string[]>([]);
  protected readonly some = new FormControl<string[]>(['email', 'push']);
  protected readonly all = new FormControl<string[]>(['email', 'sms', 'push']);
  protected readonly disabledSome = new FormControl<string[]>({ value: ['email', 'push'], disabled: true });
}
