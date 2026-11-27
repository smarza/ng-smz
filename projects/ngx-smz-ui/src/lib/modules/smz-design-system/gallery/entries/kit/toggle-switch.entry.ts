import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { SmzToggleSwitchComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

function dirtyInvalidControl(): FormControl<boolean | null> {
  const control = new FormControl<boolean | null>(false, Validators.requiredTrue);
  control.markAsDirty();
  return control;
}

/** Galeria: interruptor desligado e ligado em todos os estados. */
@Component({
  selector: 'smz-gallery-toggle-switch-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, SmzToggleSwitchComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @if (scene() === 'invalid') {
      <smz-gallery-section label="Controle inválido e sujo" [columns]="5">
        <smz-gallery-case label="inválido"><ui-toggle-switch aria-label="Ativo" [formControl]="invalid" /></smz-gallery-case>
        <smz-gallery-case label="inválido · hover" force="hover"><ui-toggle-switch aria-label="Ativo" [formControl]="invalidHover" /></smz-gallery-case>
        <smz-gallery-case label="inválido · foco" force="focus-visible"><ui-toggle-switch aria-label="Ativo" [formControl]="invalidFocus" /></smz-gallery-case>
      </smz-gallery-section>
    }
    @else {
      <smz-gallery-section label="Desligado" [columns]="5">
        <smz-gallery-case label="padrão"><ui-toggle-switch aria-label="Ativo" [formControl]="off" /></smz-gallery-case>
        <smz-gallery-case label="hover" force="hover"><ui-toggle-switch aria-label="Ativo" [formControl]="off" /></smz-gallery-case>
        <smz-gallery-case label="foco" force="focus-visible"><ui-toggle-switch aria-label="Ativo" [formControl]="off" /></smz-gallery-case>
        <smz-gallery-case label="desabilitado"><ui-toggle-switch aria-label="Ativo" [formControl]="disabledOff" /></smz-gallery-case>
        <smz-gallery-case label="entrada disabled (sem formulário)"><ui-toggle-switch aria-label="Ativo" disabled /></smz-gallery-case>
      </smz-gallery-section>

      <smz-gallery-section label="Ligado" [columns]="5">
        <smz-gallery-case label="padrão"><ui-toggle-switch aria-label="Ativo" [formControl]="on" /></smz-gallery-case>
        <smz-gallery-case label="hover" force="hover"><ui-toggle-switch aria-label="Ativo" [formControl]="on" /></smz-gallery-case>
        <smz-gallery-case label="foco" force="focus-visible"><ui-toggle-switch aria-label="Ativo" [formControl]="on" /></smz-gallery-case>
        <smz-gallery-case label="desabilitado"><ui-toggle-switch aria-label="Ativo" [formControl]="disabledOn" /></smz-gallery-case>
      </smz-gallery-section>

      <smz-gallery-section label="Com rótulo ao lado" [columns]="3">
        <smz-gallery-case label="desligado">
          <label class="flex items-center gap-2"><ui-toggle-switch [formControl]="off" /><span>Receber notificações</span></label>
        </smz-gallery-case>
        <smz-gallery-case label="ligado">
          <label class="flex items-center gap-2"><ui-toggle-switch [formControl]="on" /><span>Receber notificações</span></label>
        </smz-gallery-case>
        <smz-gallery-case label="desabilitado">
          <label class="flex items-center gap-2"><ui-toggle-switch [formControl]="disabledOn" /><span>Receber notificações</span></label>
        </smz-gallery-case>
      </smz-gallery-section>
    }
  `,
})
export class ToggleSwitchGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  protected readonly off = new FormControl<boolean>(false);
  protected readonly on = new FormControl<boolean>(true);
  protected readonly disabledOff = new FormControl<boolean>({ value: false, disabled: true });
  protected readonly disabledOn = new FormControl<boolean>({ value: true, disabled: true });

  protected readonly invalid = dirtyInvalidControl();
  protected readonly invalidHover = dirtyInvalidControl();
  protected readonly invalidFocus = dirtyInvalidControl();
}
