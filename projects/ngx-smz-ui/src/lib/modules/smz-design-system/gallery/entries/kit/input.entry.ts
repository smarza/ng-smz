import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { SmzInputSize, SmzInputTextDirective, SmzTextareaDirective } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

function dirtyInvalidControl(): FormControl<string | null> {
  const control = new FormControl<string | null>(null, Validators.required);
  control.markAsDirty();
  return control;
}

/** Galeria: campo de texto (`smzInputText`) e área de texto (`smzTextarea`) em todos os tamanhos e estados. */
@Component({
  selector: 'smz-gallery-input-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, SmzInputTextDirective, SmzTextareaDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Campo de texto · estados" [columns]="4">
      <smz-gallery-case label="padrão"><input smzInputText type="text" aria-label="Nome" /></smz-gallery-case>
      <smz-gallery-case label="placeholder"><input smzInputText type="text" placeholder="Digite o nome" aria-label="Nome" /></smz-gallery-case>
      <smz-gallery-case label="preenchido"><input smzInputText type="text" value="Maria Silva" aria-label="Nome" /></smz-gallery-case>
      <smz-gallery-case label="hover" force="hover"><input smzInputText type="text" value="Maria Silva" aria-label="Nome" /></smz-gallery-case>
      <smz-gallery-case label="foco" force="focus"><input smzInputText type="text" value="Maria Silva" aria-label="Nome" /></smz-gallery-case>
      <smz-gallery-case label="foco · vazio" force="focus"><input smzInputText type="text" placeholder="Digite o nome" aria-label="Nome" /></smz-gallery-case>
      <smz-gallery-case label="somente leitura"><input smzInputText type="text" value="Maria Silva" readonly aria-label="Nome" /></smz-gallery-case>
      <smz-gallery-case label="somente leitura · foco" force="focus"><input smzInputText type="text" value="Maria Silva" readonly aria-label="Nome" /></smz-gallery-case>
      <smz-gallery-case label="desabilitado"><input smzInputText type="text" disabled aria-label="Nome" /></smz-gallery-case>
      <smz-gallery-case label="desabilitado · placeholder"><input smzInputText type="text" placeholder="Digite o nome" disabled aria-label="Nome" /></smz-gallery-case>
      <smz-gallery-case label="desabilitado · preenchido"><input smzInputText type="text" value="Maria Silva" disabled aria-label="Nome" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Campo de texto · inválido" [columns]="4">
      <smz-gallery-case label="invalid"><input smzInputText type="text" invalid aria-label="Nome" /></smz-gallery-case>
      <smz-gallery-case label="invalid · preenchido"><input smzInputText type="text" value="Maria Silva" invalid aria-label="Nome" /></smz-gallery-case>
      <smz-gallery-case label="invalid · foco" force="focus"><input smzInputText type="text" value="Maria Silva" invalid aria-label="Nome" /></smz-gallery-case>
      <smz-gallery-case label="invalid · desabilitado"><input smzInputText type="text" value="Maria Silva" invalid disabled aria-label="Nome" /></smz-gallery-case>
      <smz-gallery-case label="controle inválido e sujo"><input smzInputText type="text" placeholder="Obrigatório" aria-label="Nome" [formControl]="invalidText" /></smz-gallery-case>
      <smz-gallery-case label="controle inválido e sujo · foco" force="focus"><input smzInputText type="text" placeholder="Obrigatório" aria-label="Nome" [formControl]="invalidTextFocus" /></smz-gallery-case>
      <smz-gallery-case label="controle inválido e intocado"><input smzInputText type="text" placeholder="Obrigatório" aria-label="Nome" [formControl]="pristineText" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Campo de texto · tamanhos" [columns]="3">
      @for (size of sizes; track size) {
        <smz-gallery-case [label]="size"><input smzInputText type="text" value="Maria Silva" aria-label="Nome" [size]="size" /></smz-gallery-case>
      }
      @for (size of sizes; track size) {
        <smz-gallery-case [label]="size + ' · placeholder'"><input smzInputText type="text" placeholder="Digite o nome" aria-label="Nome" [size]="size" /></smz-gallery-case>
      }
      @for (size of sizes; track size) {
        <smz-gallery-case [label]="size + ' · foco'" force="focus"><input smzInputText type="text" value="Maria Silva" aria-label="Nome" [size]="size" /></smz-gallery-case>
      }
      @for (size of sizes; track size) {
        <smz-gallery-case [label]="size + ' · invalid'"><input smzInputText type="text" value="Maria Silva" invalid aria-label="Nome" [size]="size" /></smz-gallery-case>
      }
      @for (size of sizes; track size) {
        <smz-gallery-case [label]="size + ' · desabilitado'"><input smzInputText type="text" value="Maria Silva" disabled aria-label="Nome" [size]="size" /></smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Área de texto · estados" [columns]="4">
      <smz-gallery-case label="padrão"><textarea smzTextarea rows="3" aria-label="Observação"></textarea></smz-gallery-case>
      <smz-gallery-case label="placeholder"><textarea smzTextarea rows="3" placeholder="Descreva a ocorrência" aria-label="Observação"></textarea></smz-gallery-case>
      <smz-gallery-case label="preenchido"><textarea smzTextarea rows="3" aria-label="Observação" [value]="shortText"></textarea></smz-gallery-case>
      <smz-gallery-case label="hover" force="hover"><textarea smzTextarea rows="3" aria-label="Observação" [value]="shortText"></textarea></smz-gallery-case>
      <smz-gallery-case label="foco" force="focus"><textarea smzTextarea rows="3" aria-label="Observação" [value]="shortText"></textarea></smz-gallery-case>
      <smz-gallery-case label="somente leitura"><textarea smzTextarea rows="3" readonly aria-label="Observação" [value]="shortText"></textarea></smz-gallery-case>
      <smz-gallery-case label="desabilitado"><textarea smzTextarea rows="3" disabled aria-label="Observação"></textarea></smz-gallery-case>
      <smz-gallery-case label="desabilitado · preenchido"><textarea smzTextarea rows="3" disabled aria-label="Observação" [value]="shortText"></textarea></smz-gallery-case>
      <smz-gallery-case label="invalid"><textarea smzTextarea rows="3" invalid aria-label="Observação" [value]="shortText"></textarea></smz-gallery-case>
      <smz-gallery-case label="invalid · foco" force="focus"><textarea smzTextarea rows="3" invalid aria-label="Observação" [value]="shortText"></textarea></smz-gallery-case>
      <smz-gallery-case label="controle inválido e sujo"><textarea smzTextarea rows="3" placeholder="Obrigatório" aria-label="Observação" [formControl]="invalidArea"></textarea></smz-gallery-case>
      <smz-gallery-case label="sem rows (altura mínima)"><textarea smzTextarea aria-label="Observação" [value]="shortText"></textarea></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Área de texto · autoResize" [columns]="2">
      <smz-gallery-case label="autoResize · uma linha"><textarea smzTextarea autoResize rows="1" aria-label="Observação" [value]="shortText"></textarea></smz-gallery-case>
      <smz-gallery-case label="autoResize · várias linhas"><textarea smzTextarea autoResize rows="1" aria-label="Observação" [value]="longText"></textarea></smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class InputGalleryEntryComponent {
  protected readonly sizes: SmzInputSize[] = ['sm', 'md', 'lg'];
  protected readonly shortText = 'Entrega confirmada pelo cliente.';
  protected readonly longText =
    'Entrega confirmada pelo cliente.\nNota fiscal conferida no recebimento.\nVolume avariado devolvido à transportadora.\nNovo envio agendado para a próxima semana.';

  protected readonly invalidText = dirtyInvalidControl();
  protected readonly invalidTextFocus = dirtyInvalidControl();
  protected readonly invalidArea = dirtyInvalidControl();
  protected readonly pristineText = new FormControl<string | null>(null, Validators.required);
}
