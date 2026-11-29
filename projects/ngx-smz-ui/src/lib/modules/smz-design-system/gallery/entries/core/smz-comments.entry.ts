import { ChangeDetectionStrategy, ChangeDetectorRef, Component, afterNextRender, inject, viewChildren } from '@angular/core';
import { SmzUiTreeNode } from '@ngx-smz/ui-kit';
import { Store } from '@ngxs/store';
import { SmzCommentsBuilder } from '../../../../../builders/smz-comments/comments-builder';
import { CommentsUiActions } from '../../../../../state/ui/comments/comments.actions';
import { CommentsUiSelector } from '../../../../../state/ui/comments/comments.selector';
import { COMMENTS_STATE_NAME } from '../../../../../state/ui/comments/comments.state';
import { SmzCommentsSectionComponent } from '../../../../smz-comments/features/smz-comments-section/smz-comments-section.component';
import { SmzCommentsDetails } from '../../../../smz-comments/models/comments-details';
import { NgxSmzCommentsModule } from '../../../../smz-comments/smz-comments.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/** O template do comentário lê `displayName`, que o modelo `SmzCommentsDetails` não declara. */
interface Autor extends SmzCommentsDetails {
  displayName: string;
}

const ID_CONVERSA = 'galeria-comentarios';
const ID_VAZIO = 'galeria-comentarios-vazio';
const ID_NAO_CARREGADO = 'galeria-comentarios-nao-carregado';

/** Avatar local (SVG em data URI), para o comentário não depender de rede. */
function avatar(iniciais: string): string {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">' +
    '<rect width="80" height="80" fill="lightsteelblue"/>' +
    `<text x="40" y="50" font-family="sans-serif" font-size="28" text-anchor="middle" fill="midnightblue">${iniciais}</text>` +
    '</svg>';

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function autor(username: string, displayName: string, iniciais: string, date: Date): Autor {
  return { username, displayName, avatar: avatar(iniciais), date };
}

/** Datas fixas, anteriores ao relógio da captura (10/03/2026 12:00); a tela mostra o tempo relativo a elas. */
const CONVERSA: SmzUiTreeNode<Autor>[] = [
  {
    key: 'c1',
    label: 'O fornecedor confirmou a entrega das cadeiras para o dia 20/03.',
    expanded: true,
    data: autor('maria.souza', 'Maria Souza', 'MS', new Date(2026, 2, 9, 12, 0, 0)),
    children: [
      {
        key: 'c1-1',
        label: 'Ótimo. A sala já estará liberada nessa data?',
        expanded: true,
        data: autor('joao.lima', 'João Lima', 'JL', new Date(2026, 2, 9, 15, 0, 0)),
        children: [
          {
            key: 'c1-1-1',
            label: 'Sim, a pintura termina no dia 18/03.',
            data: autor('maria.souza', 'Maria Souza', 'MS', new Date(2026, 2, 10, 9, 0, 0)),
            children: [],
          },
        ],
      },
      {
        key: 'c1-2',
        label: 'Vou avisar a portaria sobre o caminhão.',
        data: autor('ana.prado', 'Ana Prado', 'AP', new Date(2026, 2, 10, 10, 0, 0)),
        children: [],
      },
    ],
  },
  {
    key: 'c2',
    label: 'Pedido aprovado pela diretoria.<br>Seguimos com a compra.',
    data: autor('carlos.dias', 'Carlos Dias', 'CD', new Date(2026, 2, 5, 12, 0, 0)),
    children: [],
  },
];

/**
 * Galeria: `smz-comments-section` montado pelo `SmzCommentsBuilder`: conversa com respostas, respostas
 * desabilitadas, sem comentários e ainda não carregada.
 *
 * A seção carrega os comentários pela API. Para mostrá-la com dados fixos e sem rede, a entrada grava a conversa
 * no estado `comments` (`LoadAllSuccess`), usa `avoidLoadOnInit()` em todos os casos e liga cada seção ao seletor
 * do seu `entityId`, sem chamar `loadComments()`.
 */
@Component({
  selector: 'smz-gallery-smz-comments-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgxSmzCommentsModule, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @if (disponivel) {
      <smz-gallery-section label="Conversa" [columns]="1">
        <smz-gallery-case label="comentários com respostas em dois níveis · link Responder">
          <smz-comments-section class="w-full" [state]="conversa"></smz-comments-section>
        </smz-gallery-case>
        <smz-gallery-case label="respostas desabilitadas (sem o link Responder)">
          <smz-comments-section class="w-full" [state]="semResposta"></smz-comments-section>
        </smz-gallery-case>
        <smz-gallery-case label="hover no link Responder" force="hover" target="a">
          <smz-comments-section class="w-full" [state]="conversaHover"></smz-comments-section>
        </smz-gallery-case>
      </smz-gallery-section>

      <smz-gallery-section label="Sem comentários" [columns]="2">
        <smz-gallery-case label="carregado e vazio">
          <smz-comments-section class="w-full" [state]="vazio"></smz-comments-section>
        </smz-gallery-case>
        <smz-gallery-case label="carregado e vazio · textos em en-US">
          <smz-comments-section class="w-full" [state]="vazioIngles"></smz-comments-section>
        </smz-gallery-case>
        <smz-gallery-case label="ainda não carregado (avoidLoadOnInit)">
          <smz-comments-section class="w-full" [state]="naoCarregado"></smz-comments-section>
        </smz-gallery-case>
      </smz-gallery-section>
    } @else {
      <smz-gallery-section label="Comentários" [columns]="1">
        <smz-gallery-case label="indisponível">
          <span class="text-ui-md text-ui-fg-muted">Este app não registra o estado de comentários; o componente não pode ser exibido.</span>
        </smz-gallery-case>
      </smz-gallery-section>
    }
  `,
})
export class SmzCommentsGalleryEntryComponent {
  protected readonly disponivel: boolean;

  protected readonly conversa = new SmzCommentsBuilder(ID_CONVERSA).avoidLoadOnInit().setTitle('Comentários do pedido').build();
  protected readonly semResposta = new SmzCommentsBuilder(ID_CONVERSA).avoidLoadOnInit().disableResponse().setTitle('Histórico do pedido').build();
  protected readonly conversaHover = new SmzCommentsBuilder(ID_CONVERSA).avoidLoadOnInit().setTitle('Comentários do pedido').build();
  protected readonly vazio = new SmzCommentsBuilder(ID_VAZIO).avoidLoadOnInit().setTitle('Comentários do pedido').build();
  protected readonly vazioIngles = new SmzCommentsBuilder(ID_VAZIO).avoidLoadOnInit().setLocale('en-US').build();
  protected readonly naoCarregado = new SmzCommentsBuilder(ID_NAO_CARREGADO).avoidLoadOnInit().setTitle('Comentários do pedido').build();

  private readonly store = inject(Store);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly secoes = viewChildren(SmzCommentsSectionComponent);

  constructor() {
    // O estado de comentários é filho do estado `ui` do core; num app que o registre solto, fica na raiz.
    this.disponivel = this.store.selectSnapshot((state: Record<string, Record<string, unknown> | undefined>) => state['ui']?.[COMMENTS_STATE_NAME] ?? state[COMMENTS_STATE_NAME]) != null;
    if (!this.disponivel) {
      return;
    }

    this.store.dispatch([
      new CommentsUiActions.LoadAllSuccess(ID_CONVERSA, CONVERSA),
      new CommentsUiActions.LoadAllSuccess(ID_VAZIO, []),
    ]);

    afterNextRender(() => {
      for (const secao of this.secoes()) {
        const id = secao.state.entityId;
        if (id !== ID_NAO_CARREGADO) {
          secao.comments$ = this.store.select(CommentsUiSelector.comments(id));
        }
      }
      this.cdr.markForCheck();
    });
  }
}
