import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { SmzPasswordComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

function dirtyInvalidControl(): FormControl<string | null> {
  const control = new FormControl<string | null>(null, Validators.required);
  control.markAsDirty();
  return control;
}

/**
 * Galeria: campo de senha em todos os estados, com alternância de visibilidade e medidor de força.
 * O medidor é renderizado em linha (não é overlay), por isso não há cena `open`.
 */
@Component({
  selector: 'smz-gallery-password-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, SmzPasswordComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Estados (sem medidor)" [columns]="4">
      <smz-gallery-case label="padrão"><ui-password class="w-full" [feedback]="false" /></smz-gallery-case>
      <smz-gallery-case label="placeholder"><ui-password class="w-full" placeholder="Digite a senha" [feedback]="false" /></smz-gallery-case>
      <smz-gallery-case label="preenchido"><ui-password class="w-full" [feedback]="false" [formControl]="strong" /></smz-gallery-case>
      <smz-gallery-case label="hover" force="hover"><ui-password class="w-full" [feedback]="false" [formControl]="strong" /></smz-gallery-case>
      <smz-gallery-case label="foco" force="focus"><ui-password class="w-full" [feedback]="false" [formControl]="strong" /></smz-gallery-case>
      <smz-gallery-case label="foco · vazio" force="focus"><ui-password class="w-full" placeholder="Digite a senha" [feedback]="false" /></smz-gallery-case>
      <smz-gallery-case label="desabilitado"><ui-password class="w-full" disabled [feedback]="false" /></smz-gallery-case>
      <smz-gallery-case label="desabilitado · placeholder"><ui-password class="w-full" placeholder="Digite a senha" disabled [feedback]="false" /></smz-gallery-case>
      <smz-gallery-case label="desabilitado · preenchido"><ui-password class="w-full" [feedback]="false" [formControl]="disabledStrong" /></smz-gallery-case>
      <smz-gallery-case label="controle inválido e sujo"><ui-password class="w-full" placeholder="Obrigatório" [feedback]="false" [formControl]="invalid" /></smz-gallery-case>
      <smz-gallery-case label="controle inválido e sujo · foco" force="focus"><ui-password class="w-full" placeholder="Obrigatório" [feedback]="false" [formControl]="invalidFocus" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Alternância de visibilidade (toggleMask)" [columns]="4">
      <smz-gallery-case label="toggleMask · vazio"><ui-password class="w-full" toggleMask placeholder="Digite a senha" [feedback]="false" /></smz-gallery-case>
      <smz-gallery-case label="toggleMask · preenchido"><ui-password class="w-full" toggleMask [feedback]="false" [formControl]="strong" /></smz-gallery-case>
      <smz-gallery-case label="botão · hover" force="hover" target="button"><ui-password class="w-full" toggleMask [feedback]="false" [formControl]="strong" /></smz-gallery-case>
      <smz-gallery-case label="botão · foco" force="focus-visible" target="button"><ui-password class="w-full" toggleMask [feedback]="false" [formControl]="strong" /></smz-gallery-case>
      <smz-gallery-case label="toggleMask · campo em foco" force="focus"><ui-password class="w-full" toggleMask [feedback]="false" [formControl]="strong" /></smz-gallery-case>
      <smz-gallery-case label="toggleMask · desabilitado"><ui-password class="w-full" toggleMask [feedback]="false" [formControl]="disabledStrong" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Medidor de força (feedback)" [columns]="4">
      <smz-gallery-case label="vazio · orientação"><ui-password class="w-full" /></smz-gallery-case>
      <smz-gallery-case label="fraca"><ui-password class="w-full" [formControl]="weak" /></smz-gallery-case>
      <smz-gallery-case label="média"><ui-password class="w-full" [formControl]="medium" /></smz-gallery-case>
      <smz-gallery-case label="forte"><ui-password class="w-full" [formControl]="strong" /></smz-gallery-case>
      <smz-gallery-case label="feedback + toggleMask"><ui-password class="w-full" toggleMask [formControl]="medium" /></smz-gallery-case>
      <smz-gallery-case label="feedback · foco" force="focus"><ui-password class="w-full" [formControl]="medium" /></smz-gallery-case>
      <smz-gallery-case label="feedback · desabilitado (medidor oculto)"><ui-password class="w-full" [formControl]="disabledStrong" /></smz-gallery-case>
      <smz-gallery-case label="rótulos personalizados">
        <ui-password class="w-full" promptLabel="Informe uma senha" weakLabel="Senha fraca" mediumLabel="Senha razoável" strongLabel="Senha segura" [formControl]="strong" />
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class PasswordGalleryEntryComponent {
  protected readonly weak = new FormControl<string | null>('abc');
  protected readonly medium = new FormControl<string | null>('abc123');
  protected readonly strong = new FormControl<string | null>('Abc12345');
  protected readonly disabledStrong = new FormControl<string | null>({ value: 'Abc12345', disabled: true });
  protected readonly invalid = dirtyInvalidControl();
  protected readonly invalidFocus = dirtyInvalidControl();
}
