import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzMessagesModule } from '../../../../smz-messages/smz-messages.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface Severidade {
  valor: string;
  texto: string;
  icone: string;
}

/**
 * Galeria: módulo `smz-messages`. `smz-tag-message` (mensagem em linha por severidade) e
 * `smz-icon-message` (bloco com ícone, título e comentário, sem severidade nem botão de fechar).
 */
@Component({
  selector: 'smz-gallery-smz-messages-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzMessagesModule, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Tag message · severidades com ícone" [columns]="4">
      @for (severidade of severidades; track severidade.valor) {
        <smz-gallery-case [label]="severidade.valor">
          <smz-tag-message class="w-full" [severity]="severidade.valor" [text]="severidade.texto" [icon]="severidade.icone" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Tag message · sem ícone" [columns]="4">
      @for (severidade of severidades; track severidade.valor) {
        <smz-gallery-case [label]="severidade.valor">
          <smz-tag-message class="w-full" [severity]="severidade.valor" [text]="severidade.texto" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Tag message · largura, HTML e texto longo" [columns]="2">
      <smz-gallery-case label="grow (padrão): ocupa a largura">
        <smz-tag-message class="w-full" severity="info" text="O fechamento do mês termina em 31/03/2026." icon="fa-solid fa-circle-info" />
      </smz-gallery-case>
      <smz-gallery-case label="sem grow: largura do conteúdo">
        <smz-tag-message severity="info" text="O fechamento do mês termina em 31/03/2026." icon="fa-solid fa-circle-info" [grow]="false" />
      </smz-gallery-case>
      <smz-gallery-case label="escape desligado (texto com HTML)">
        <smz-tag-message class="w-full" severity="warning" [text]="textoHtml" icon="fa-solid fa-triangle-exclamation" [escape]="false" />
      </smz-gallery-case>
      <smz-gallery-case label="escape ligado (mesmo texto, HTML literal)">
        <smz-tag-message class="w-full" severity="warning" [text]="textoHtml" icon="fa-solid fa-triangle-exclamation" />
      </smz-gallery-case>
      <smz-gallery-case label="texto longo">
        <smz-tag-message class="w-full" severity="error" [text]="textoLongo" icon="fa-solid fa-circle-xmark" />
      </smz-gallery-case>
      <smz-gallery-case label="só ícone (sem texto)">
        <smz-tag-message severity="success" icon="fa-solid fa-circle-check" [grow]="false" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Icon message" [columns]="2">
      <smz-gallery-case label="ícone, título e comentário">
        <smz-icon-message class="w-full" icon="fa-regular fa-comment" message="Nenhum comentário" comment="Seja o primeiro a comentar este lançamento." />
      </smz-gallery-case>
      <smz-gallery-case label="só título">
        <smz-icon-message class="w-full" icon="fa-solid fa-inbox" message="Nenhum documento anexado" />
      </smz-gallery-case>
      <smz-gallery-case label="título e comentário longos">
        <smz-icon-message class="w-full" icon="fa-solid fa-circle-question" message="Nenhuma pergunta frequente cadastrada para o módulo de Contabilidade" [comment]="textoLongo" />
      </smz-gallery-case>
      <smz-gallery-case label="sem ícone">
        <smz-icon-message class="w-full" message="Nenhum resultado" comment="Ajuste os filtros e tente novamente." />
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class SmzMessagesGalleryEntryComponent {
  protected readonly severidades: Severidade[] = [
    { valor: 'info', texto: 'Cadastro em análise', icone: 'fa-solid fa-circle-info' },
    { valor: 'success', texto: 'Cadastro aprovado', icone: 'fa-solid fa-circle-check' },
    { valor: 'warning', texto: 'Cadastro incompleto', icone: 'fa-solid fa-triangle-exclamation' },
    { valor: 'warn', texto: 'Cadastro incompleto', icone: 'fa-solid fa-triangle-exclamation' },
    { valor: 'danger', texto: 'Cadastro recusado', icone: 'fa-solid fa-circle-xmark' },
    { valor: 'error', texto: 'Cadastro recusado', icone: 'fa-solid fa-circle-xmark' },
    { valor: 'secondary', texto: 'Cadastro arquivado', icone: 'fa-solid fa-box-archive' },
    { valor: 'contrast', texto: 'Cadastro arquivado', icone: 'fa-solid fa-box-archive' },
  ];

  protected readonly textoHtml = 'Faltam <strong>2 documentos</strong> para concluir o cadastro.';
  protected readonly textoLongo =
    'Não foi possível concluir o cadastro de Maria Souza porque o CPF informado já está vinculado a outro colaborador do setor Contabilidade. Revise os dados e tente novamente.';
}
