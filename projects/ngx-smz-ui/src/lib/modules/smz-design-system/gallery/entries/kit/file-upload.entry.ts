import { ChangeDetectionStrategy, Component, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { SmzFileUploadComponent } from '@ngx-smz/ui-kit';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/** Arquivo fictício de tamanho fixo (conteúdo zerado, data de modificação fixa). */
function sampleFile(name: string, type: string, bytes: number): File {
  return new File([new Uint8Array(bytes)], name, { type, lastModified: 0 });
}

/**
 * Galeria: seleção de arquivos vazia, com arquivos escolhidos e desabilitada.
 * A lista de escolhidos é preenchida pelo signal público `files` do componente, com arquivos fictícios fixos.
 * O primeiro elemento focável do componente é o `input[type=file]` oculto; por isso os pseudo-estados usam `target`.
 */
@Component({
  selector: 'smz-gallery-file-upload-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzFileUploadComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @if (scene() === 'dragging') {
      <smz-gallery-section label="Arrastando um arquivo sobre a área" [columns]="3">
        <smz-gallery-case label="arrastando"><ui-file-upload #dragging class="w-full" /></smz-gallery-case>
      </smz-gallery-section>
    }
    @else {
      <smz-gallery-section label="Vazio · estados" [columns]="3">
        <smz-gallery-case label="padrão"><ui-file-upload class="w-full" /></smz-gallery-case>
        <smz-gallery-case label="botão · hover" force="hover" target="button"><ui-file-upload class="w-full" /></smz-gallery-case>
        <smz-gallery-case label="botão · foco" force="focus-visible" target="button"><ui-file-upload class="w-full" /></smz-gallery-case>
        <smz-gallery-case label="desabilitado"><ui-file-upload class="w-full" disabled /></smz-gallery-case>
        <smz-gallery-case label="múltiplos com filtro (accept)"><ui-file-upload class="w-full" accept="image/*,.pdf" multiple [maxFileSize]="1000000" /></smz-gallery-case>
        <smz-gallery-case label="rótulos personalizados"><ui-file-upload class="w-full" chooseLabel="Anexar comprovante" dropLabel="ou solte o PDF nesta área" /></smz-gallery-case>
      </smz-gallery-section>

      <smz-gallery-section label="Com arquivos escolhidos" [columns]="3">
        <smz-gallery-case label="um arquivo"><ui-file-upload #single class="w-full" /></smz-gallery-case>
        <smz-gallery-case label="vários arquivos"><ui-file-upload #several class="w-full" multiple /></smz-gallery-case>
        <smz-gallery-case label="nome longo (truncado)"><ui-file-upload #longName class="w-full" /></smz-gallery-case>
        <smz-gallery-case label="remover · hover" force="hover" target="li button"><ui-file-upload #removeHover class="w-full" /></smz-gallery-case>
        <smz-gallery-case label="remover · foco" force="focus-visible" target="li button"><ui-file-upload #removeFocus class="w-full" /></smz-gallery-case>
        <smz-gallery-case label="desabilitado com arquivos"><ui-file-upload #disabledWithFiles class="w-full" multiple disabled /></smz-gallery-case>
      </smz-gallery-section>
    }
  `,
})
export class FileUploadGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  /** Cena `dragging`: o estado só existe enquanto um arquivo é arrastado, então é disparado por um `dragover` sintético. */
  private readonly dragging = viewChild<SmzFileUploadComponent, ElementRef<HTMLElement>>('dragging', { read: ElementRef });
  private readonly single = viewChild.required<SmzFileUploadComponent>('single');
  private readonly several = viewChild.required<SmzFileUploadComponent>('several');
  private readonly longName = viewChild.required<SmzFileUploadComponent>('longName');
  private readonly removeHover = viewChild.required<SmzFileUploadComponent>('removeHover');
  private readonly removeFocus = viewChild.required<SmzFileUploadComponent>('removeFocus');
  private readonly disabledWithFiles = viewChild.required<SmzFileUploadComponent>('disabledWithFiles');

  constructor() {
    afterNextRender(() => {
      if (this.scene() === 'dragging') {
        const dropzone = this.dragging()?.nativeElement.querySelector('[data-smz-part="dropzone"]');
        dropzone?.dispatchEvent(new Event('dragover', { bubbles: true, cancelable: true }));

        return;
      }

      const contract = sampleFile('contrato.pdf', 'application/pdf', 245760);
      const photo = sampleFile('foto-da-fachada.png', 'image/png', 3145728);
      const sheet = sampleFile('planilha.csv', 'text/csv', 512);
      const long = sampleFile('relatorio-consolidado-de-entregas-do-primeiro-semestre-versao-final-revisada.pdf', 'application/pdf', 1572864);

      this.single().files.set([contract]);
      this.several().files.set([contract, photo, sheet]);
      this.longName().files.set([long]);
      this.removeHover().files.set([contract]);
      this.removeFocus().files.set([contract]);
      this.disabledWithFiles().files.set([contract, photo]);
    });
  }
}
