import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, ElementRef, afterEveryRender, afterNextRender, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { filter } from 'rxjs/operators';
import { SmzFaqsComponent } from '../../../../smz-faqs/featured/faqs/smz-faqs.component';
import { DbData, FaqDetails } from '../../../../smz-faqs/models/faqs';
import { SmzFaqsConfig } from '../../../../smz-faqs/smz-faqs.config';
import { NgxSmzFaqsModule } from '../../../../smz-faqs/smz-faqs.module';
import { FaqsDbActions } from '../../../../smz-faqs/state/faqs.actions';
import { FaqsDbSelector } from '../../../../smz-faqs/state/faqs.selector';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

const TAG_COM_ITENS = 'galeria-faqs';
const TAG_VAZIA = 'galeria-faqs-vazia';

const PERGUNTAS: FaqDetails[] = [
  { id: 'faq-1', question: 'Como emitir a segunda via de um boleto?', answer: 'Abra <b>Financeiro &gt; Boletos</b>, localize o título e use a ação <i>Segunda via</i>.' },
  { id: 'faq-2', question: 'Quem pode aprovar um pedido de compra?', answer: 'O gestor do setor solicitante e, acima de R$ 10.000,00, a diretoria financeira.' },
  { id: 'faq-3', question: 'Como alterar o responsável por um chamado?', answer: 'No detalhe do chamado, escolha <b>Transferir</b> e informe o novo responsável.' },
];

/**
 * Galeria: `smz-faqs` (botão flutuante de ajuda e painel lateral de perguntas frequentes).
 *
 * O componente só aparece em rotas com `data.faqs.enabled` e carrega as perguntas pela API. Para mostrá-lo com
 * dados fixos e sem rede, a entrada grava as perguntas no estado `faqs` (`LoadAllSuccess`), ativa o componente e
 * liga a lista ao seletor da tag da galeria, sem chamar `loadTag()`.
 *
 * Cenas: `default` (só o botão flutuante), `open` (painel aberto, perguntas recolhidas), `item-open` (primeira
 * pergunta expandida) e `empty` (painel aberto sem conteúdo). O formulário de criação aparece ou não conforme
 * o usuário do app hospedeiro tenha a permissão `creationClaim`.
 */
@Component({
  selector: 'smz-gallery-smz-faqs-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgxSmzFaqsModule, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Perguntas frequentes" [columns]="2">
      <smz-gallery-case [label]="descricao()">
        @if (disponivel) {
          <span class="text-ui-md text-ui-fg">O botão de ajuda fica na borda direita da tela; o painel abre sobre a página.</span>
        } @else {
          <span class="text-ui-md text-ui-fg-muted">Este app não registra o NgxSmzFaqsModule.forRoot(...); o componente não pode ser exibido.</span>
        }
      </smz-gallery-case>
    </smz-gallery-section>

    @if (disponivel) {
      <smz-faqs [expanded]="scene() !== 'default'" verticalPosition="middle"></smz-faqs>
    }
  `,
})
export class SmzFaqsGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly disponivel = inject(SmzFaqsConfig, { optional: true }) != null;

  private readonly store = inject(Store);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly faqs = viewChild(SmzFaqsComponent);
  private marcado = false;
  private ativado = false;

  constructor() {
    if (!this.disponivel) {
      return;
    }

    this.store.dispatch([
      new FaqsDbActions.LoadAllSuccess(TAG_COM_ITENS, PERGUNTAS),
      new FaqsDbActions.LoadAllSuccess(TAG_VAZIA, []),
    ]);

    afterNextRender(() => {
      this.ativar();
      // O componente desativa a si mesmo a cada navegação para uma rota sem `data.faqs`; reativa depois dele.
      this.router.events
        .pipe(filter((event) => event instanceof NavigationEnd), takeUntilDestroyed(this.destroyRef))
        .subscribe(() => this.ativar());
    });

    // Na cena `item-open`, marca o cabeçalho da primeira pergunta para a galeria clicar nele (expande o item).
    afterEveryRender(() => this.marcarPrimeiraPergunta());
  }

  protected descricao(): string {
    switch (this.scene()) {
    case 'open':
      return 'painel aberto · busca e perguntas recolhidas';
    case 'item-open':
      return 'painel aberto · primeira pergunta expandida';
    case 'empty':
      return 'painel aberto · sem conteúdo';
    default:
      return 'fechado · botão flutuante de ajuda';
    }
  }

  private ativar(): void {
    const faqs = this.faqs();
    if (faqs == null) {
      return;
    }

    const manager = faqs.manager;
    const tag = this.scene() === 'empty' ? TAG_VAZIA : TAG_COM_ITENS;

    if (!this.ativado) {
      // O gerenciador é um serviço único do app: devolve a tag e a lista anteriores quando a entrada sai.
      const tagAnterior = manager.currentTag;
      const dadosAnteriores = manager.dbData$;
      this.destroyRef.onDestroy(() => {
        manager.currentTag = tagAnterior;
        manager.dbData$ = dadosAnteriores;
      });
      this.ativado = true;
    }

    manager.currentTag = tag;
    manager.dbData$ = this.store.select(FaqsDbSelector.all(tag)) as Observable<DbData<FaqDetails[]>>;
    faqs.activated = true;
    this.cdr.markForCheck();
  }

  private marcarPrimeiraPergunta(): void {
    if (this.marcado || this.scene() !== 'item-open') {
      return;
    }

    const cabecalho = this.element.nativeElement.querySelector<HTMLElement>('ui-accordion-header');
    if (cabecalho != null) {
      cabecalho.setAttribute('data-smz-auto-click', '');
      this.marcado = true;
    }
  }
}
