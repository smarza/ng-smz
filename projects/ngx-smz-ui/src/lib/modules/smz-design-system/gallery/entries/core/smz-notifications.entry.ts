import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterEveryRender, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { NotificationData, NotificationStatus, NotificationType } from '../../../../../state/ui/notifications/notifications.model';
import { NOTIFICATIONS_STATE_NAME, NotificationsUiStateModel } from '../../../../../state/ui/notifications/notifications.state';
import { SmzNotificationsModule } from '../../../../smz-notifications/ngx-smz-notifications.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

function notificacao(id: string, title: string, body: string, date: Date, status: NotificationStatus, type: NotificationType): NotificationData {
  return { id, category: 'Galeria', title, body, date, status, type, link: '', route: '', searchData: `${title} ${body}` };
}

/** Datas fixas, anteriores ao relógio da captura (10/03/2026). A primeira cai no próprio dia da captura. */
const NOTIFICACOES: NotificationData[] = [
  notificacao('n1', 'Pedido aprovado', 'O pedido de compra nº 0142 foi aprovado pela diretoria.', new Date(2026, 2, 10, 9, 30, 0), NotificationStatus.NEW, NotificationType.SUCCESS),
  notificacao('n2', 'Fechamento contábil atrasado', 'A conciliação de fevereiro ainda não foi concluída.', new Date(2026, 1, 27, 16, 5, 0), NotificationStatus.NEW, NotificationType.DANGER),
  notificacao('n3', 'Manutenção programada', 'O sistema ficará indisponível no sábado, das 22h às 23h.', new Date(2026, 1, 20, 8, 0, 0), NotificationStatus.NOTIFIED, NotificationType.WARNING),
  notificacao('n4', 'Novo relatório disponível', 'O relatório de vendas de janeiro já pode ser consultado.', new Date(2026, 1, 3, 11, 45, 0), NotificationStatus.VIEWED, NotificationType.INFO),
  notificacao('n5', 'Conheça a central de ajuda', 'Veja as perguntas frequentes no botão de ajuda da tela.', new Date(2026, 0, 15, 14, 0, 0), NotificationStatus.VIEWED, NotificationType.HELP),
  notificacao('n6', 'Inventário concluído', 'A contagem dos três centros de distribuição foi encerrada.', new Date(2026, 0, 12, 10, 20, 0), NotificationStatus.ARCHIVED, NotificationType.SUCCESS),
];

/**
 * Galeria: `smz-ui-notifications` (sino com contador e lista de notificações).
 *
 * O componente lê tudo do estado `notifications` do app (NGXS), que só é preenchido pela API. Para mostrá-lo com
 * dados fixos e sem rede, a entrada troca esse trecho do estado enquanto está na tela e devolve o anterior ao sair;
 * o sino do cabeçalho do app hospedeiro mostra os mesmos dados nesse intervalo.
 *
 * Cenas: `default` (sino fechado com 2 novas), `open` (lista aberta: novas, notificada, vistas, uma de cada tipo)
 * e `empty` (lista aberta sem notificações). Em tela estreita a lista abre em diálogo, não em popover.
 */
@Component({
  selector: 'smz-gallery-smz-notifications-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzNotificationsModule, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Sino de notificações" [columns]="3">
      <smz-gallery-case [label]="descricao()">
        @if (disponivel) {
          <div class="flex w-16"><smz-ui-notifications></smz-ui-notifications></div>
        } @else {
          <span class="text-ui-md text-ui-fg-muted">Este app não habilita notificações no SmzUiBuilder; o componente não pode ser exibido.</span>
        }
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class SmzNotificationsGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly disponivel: boolean;

  private readonly store = inject(Store);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private marcado = false;

  constructor() {
    const anterior = this.store.selectSnapshot((state: Record<string, unknown>) => state[NOTIFICATIONS_STATE_NAME]);
    this.disponivel = anterior != null;
    if (!this.disponivel) {
      return;
    }

    this.gravar({
      items: this.scene() === 'empty' ? [] : NOTIFICACOES,
      lastUpdated: new Date(2026, 2, 10, 9, 30, 0),
      hasRuningRequest: false,
    });
    inject(DestroyRef).onDestroy(() => this.gravar(anterior));

    // Nas cenas abertas, marca a área clicável do sino para a galeria clicar nela (abre a lista).
    afterEveryRender(() => this.marcarSino());
  }

  protected descricao(): string {
    switch (this.scene()) {
    case 'open':
      return 'lista aberta · caixa de entrada com novas, notificada e vistas';
    case 'empty':
      return 'lista aberta · sem notificações';
    default:
      return 'fechado · contador com 2 novas';
    }
  }

  private gravar(notifications: NotificationsUiStateModel | unknown): void {
    this.store.reset({ ...this.store.snapshot(), [NOTIFICATIONS_STATE_NAME]: notifications });
  }

  private marcarSino(): void {
    if (this.marcado || this.scene() === 'default') {
      return;
    }

    const sino = this.element.nativeElement.querySelector<HTMLElement>('.notification-container');
    if (sino != null) {
      sino.setAttribute('data-smz-auto-click', '');
      this.marcado = true;
    }
  }
}
