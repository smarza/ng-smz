import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterEveryRender, computed, inject } from '@angular/core';
import { SmzButtonComponent, SmzMessageService, SmzToastContainerComponent, SmzToastMessage, SmzToastPosition } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

/** Chave própria: os toasts da galeria não aparecem no `ui-toast` do app, nem os do app aparecem aqui. */
const KEY = 'smz-gallery-toast';

const POSITIONS: SmzToastPosition[] = ['top-left', 'top-center', 'top-right', 'center', 'bottom-left', 'bottom-center', 'bottom-right'];

function positionKey(position: SmzToastPosition): string {
  return `${KEY}-${position}`;
}

/** Todo toast da galeria é `sticky`: sem tempo de vida não há barra de progresso nem fechamento durante a captura. */
function sticky(message: SmzToastMessage): SmzToastMessage {
  return { key: KEY, sticky: true, ...message };
}

function noop(): void {
  /* ação de exemplo: o toast fica aberto para a captura */
}

interface ToastScene {
  id: string;
  label: string;
  button: string;
}

const SCENES: ToastScene[] = [
  { id: 'severities', label: 'um toast de cada severidade', button: 'Abrir severidades' },
  { id: 'content', label: 'só título, só detalhe, ícone próprio, sem fechar, texto longo', button: 'Abrir conteúdos' },
  { id: 'action', label: 'botão de ação em cada severidade', button: 'Abrir com ação' },
  { id: 'loading', label: 'carregando (spinner, sem fechar)', button: 'Abrir carregando' },
  { id: 'grouped', label: 'mensagens repetidas agrupadas (contador)', button: 'Abrir agrupados' },
  { id: 'positions', label: 'um contêiner em cada posição', button: 'Abrir posições' },
];

/**
 * Cenas que não têm gatilho na cena `default`: `action-hover` repete a cena `action` com o ponteiro em cada botão de
 * ação e ponteiro e foco no primeiro botão fechar.
 */
const STATE_SCENES: ToastScene[] = [
  { id: 'action-hover', label: 'hover no botão de ação de cada severidade; hover e foco no botão fechar', button: 'Abrir com ação' },
];

/**
 * Galeria: toast. A entrada monta os próprios `ui-toast` com chave dedicada. Cada cena abre os toasts pelo
 * `SmzMessageService` no clique automático do gatilho. A cena `default` mostra só os gatilhos (nenhum toast aberto).
 */
@Component({
  selector: 'smz-gallery-toast-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzToastContainerComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @if (current(); as active) {
      <smz-gallery-section label="Toasts abertos" [columns]="2">
        <smz-gallery-case [label]="active.label">
          <button smzButton type="button" variant="outlined" data-smz-auto-click [label]="active.button" (click)="open(active.id)"></button>
        </smz-gallery-case>
      </smz-gallery-section>
    } @else {
      <smz-gallery-section label="Gatilhos (nenhum toast aberto; cada um corresponde a uma cena)" [columns]="3">
        @for (item of scenes; track item.id) {
          <smz-gallery-case [label]="item.label">
            <button smzButton type="button" variant="outlined" [label]="item.button" (click)="open(item.id)"></button>
          </smz-gallery-case>
        }
        <smz-gallery-case label="fechar todos">
          <button smzButton type="button" variant="text" severity="secondary" label="Limpar" (click)="clear()"></button>
        </smz-gallery-case>
      </smz-gallery-section>
    }

    <ui-toast [key]="key" position="top-right" [maxVisible]="0" [showProgress]="false" />
    @for (position of positions; track position) {
      <ui-toast [key]="keyOf(position)" [position]="position" [showProgress]="false" />
    }
  `,
})
export class ToastGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly scenes = SCENES;
  protected readonly current = computed<ToastScene | null>(() => [...SCENES, ...STATE_SCENES].find((item) => item.id === this.scene()) ?? null);
  protected readonly key = KEY;
  protected readonly positions = POSITIONS;

  private readonly messages = inject(SmzMessageService);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    inject(DestroyRef).onDestroy(() => this.clear());
    afterEveryRender(() => this.forceButtonStates());
  }

  /**
   * Cena `action-hover`: os toasts ficam fora de `<smz-gallery-case>`, onde `force` não alcança. O elemento pai de
   * cada botão recebe os mesmos atributos que o caso da galeria usa, e a captura força os pseudo-estados neles.
   */
  private forceButtonStates(): void {
    if (this.scene() !== 'action-hover') return;
    const root = this.host.nativeElement;
    for (const content of Array.from(root.querySelectorAll<HTMLElement>('[data-smz-part="content"]:not([data-smz-force])'))) {
      content.setAttribute('data-smz-force', 'hover');
      content.setAttribute('data-smz-force-target', '[data-part="action"]');
    }
    const card = root.querySelector<HTMLElement>('[data-smz-part="card"]');
    if (card != null && !card.hasAttribute('data-smz-force')) {
      card.setAttribute('data-smz-force', 'hover focus-visible');
      card.setAttribute('data-smz-force-target', '[data-smz-part="close"]');
    }
  }

  protected keyOf(position: SmzToastPosition): string {
    return positionKey(position);
  }

  /** Fecha o que a galeria abriu e abre os toasts da cena; repetir o clique dá sempre a mesma imagem. */
  protected open(scene: string): void {
    this.clear();
    switch (scene) {
    case 'severities':
      this.messages.addAll([
        sticky({ severity: 'info', summary: 'Informação', detail: 'Uma nova versão está disponível.' }),
        sticky({ severity: 'success', summary: 'Sucesso', detail: 'Cadastro salvo com sucesso.' }),
        sticky({ severity: 'warn', summary: 'Atenção', detail: 'O prazo de entrega vence amanhã.' }),
        sticky({ severity: 'error', summary: 'Erro', detail: 'Não foi possível salvar o cadastro.' }),
        sticky({ severity: 'secondary', summary: 'Secundário', detail: 'Nenhuma alteração pendente.' }),
        sticky({ severity: 'contrast', summary: 'Contraste', detail: 'Mesma aparência do secundário.' }),
        sticky({ summary: 'Sem severidade', detail: 'Usa o tom de informação.' }),
      ]);
      break;
    case 'content':
      this.messages.addAll([
        sticky({ severity: 'success', summary: 'Só título' }),
        sticky({ severity: 'info', detail: 'Só detalhe, sem título.' }),
        sticky({ severity: 'info', summary: 'Ícone próprio', detail: 'Você tem 3 notificações.', icon: 'fa-solid fa-bell' }),
        sticky({ severity: 'warn', summary: 'Sem botão de fechar', detail: 'Só some quando o app remover.', closable: false }),
        sticky({ severity: 'secondary', summary: 'Ícone de fechar próprio', detail: 'Usa closeIcon.', closeIcon: 'fa-solid fa-circle-xmark' }),
        sticky({
          severity: 'error',
          summary: 'Falha na importação da planilha de colaboradores do primeiro trimestre',
          detail: 'Foram encontradas 14 linhas com CPF inválido e 3 linhas sem data de admissão. Corrija o arquivo e envie novamente.',
        }),
      ]);
      break;
    case 'action':
    case 'action-hover':
      this.messages.addAll([
        sticky({ severity: 'info', summary: 'Relatório pronto', detail: 'O relatório mensal foi gerado.', action: { label: 'Abrir', callback: noop, closeOnClick: false } }),
        sticky({ severity: 'success', summary: 'Registro excluído', detail: 'Cliente Maria Souza removido.', action: { label: 'Desfazer', callback: noop, closeOnClick: false } }),
        sticky({ severity: 'warn', summary: 'Sessão expirando', detail: 'Sua sessão termina em 5 minutos.', action: { label: 'Continuar conectado', callback: noop, closeOnClick: false } }),
        sticky({ severity: 'error', summary: 'Falha no envio', detail: 'Sem conexão com o servidor.', action: { label: 'Tentar novamente', callback: noop, closeOnClick: false } }),
        sticky({ severity: 'secondary', detail: 'Ação sem título.', action: { label: 'Ver detalhes', callback: noop, closeOnClick: false } }),
      ]);
      break;
    case 'loading':
      this.messages.loading({ key: KEY, summary: 'Gerando Excel...' });
      this.messages.loading({ key: KEY, summary: 'Enviando arquivos', detail: 'contrato.pdf · 2 de 5' });
      this.messages.loading({ key: KEY, summary: 'Carregando com fechar', closable: true });
      break;
    case 'grouped':
      this.messages.addAll([
        sticky({ severity: 'error', summary: 'Falha ao salvar', detail: 'Sem conexão com o servidor.' }),
        sticky({ severity: 'error', summary: 'Falha ao salvar', detail: 'Sem conexão com o servidor.' }),
        sticky({ severity: 'error', summary: 'Falha ao salvar', detail: 'Sem conexão com o servidor.' }),
        sticky({ severity: 'info', detail: 'Mensagem repetida sem título.' }),
        sticky({ severity: 'info', detail: 'Mensagem repetida sem título.' }),
        sticky({ severity: 'success', summary: 'Sem agrupamento', detail: 'group: false empilha.', group: false }),
        sticky({ severity: 'success', summary: 'Sem agrupamento', detail: 'group: false empilha.', group: false }),
      ]);
      break;
    case 'positions':
      this.messages.addAll(
        POSITIONS.map((position) => sticky({ key: positionKey(position), severity: 'info', summary: position, detail: 'Posição do contêiner.' })),
      );
      break;
    default:
      break;
    }
  }

  protected clear(): void {
    this.messages.clear(KEY);
    for (const position of POSITIONS) this.messages.clear(positionKey(position));
  }
}
