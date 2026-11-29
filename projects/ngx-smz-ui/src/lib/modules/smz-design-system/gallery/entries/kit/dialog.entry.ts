import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, afterEveryRender, inject, signal } from '@angular/core';
import { SMZ_COMPONENT_DEFAULTS, SmzButtonComponent, SmzComponentDefaults, SmzConfirmationService, SmzDialogComponent, SmzTemplateDirective } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

/**
 * Cena `close-outlined`: o mesmo dialog aberto com `defaults.dialog.closeButtonVariant: 'outlined'`. O padrão do
 * tema é fornecido só para este trecho da árvore (`SMZ_COMPONENT_DEFAULTS`), somado ao que o app já define.
 */
@Component({
  selector: 'smz-gallery-dialog-close-outlined',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzDialogComponent, SmzTemplateDirective],
  providers: [
    {
      provide: SMZ_COMPONENT_DEFAULTS,
      useFactory: (): SmzComponentDefaults => {
        const parent = inject(SMZ_COMPONENT_DEFAULTS, { optional: true, skipSelf: true }) ?? {};

        return { ...parent, dialog: { ...(parent['dialog'] ?? {}), closeButtonVariant: 'outlined' } };
      },
    },
  ],
  template: `
    <ui-dialog header="Editar cadastro (botão fechar outlined)" [visible]="true" [style]="tamanho">
      <span class="text-ui-md text-ui-fg">Revise os dados antes de salvar.</span>
      <ng-template smzTemplate="footer">
        <button smzButton type="button" label="Cancelar" variant="outlined" severity="secondary"></button>
        <button smzButton type="button" label="Salvar"></button>
      </ng-template>
    </ui-dialog>
  `,
})
export class DialogCloseOutlinedGallerySceneComponent {
  protected readonly tamanho: Record<string, string> = { width: '32rem' };
}

/**
 * Galeria: dialog. A cena `default` mostra só os gatilhos (fechado). Nas cenas `open` e `maximized` o
 * `ui-dialog` nasce com `visible` verdadeiro; na cena `confirm` o gatilho chama `SmzConfirmationService`
 * (que usa o `SmzDialogService` e o `ui-dialog-frame`). A cena `close-outlined` mostra o botão fechar com o
 * padrão de tema `defaults.dialog.closeButtonVariant: 'outlined'`.
 */
@Component({
  selector: 'smz-gallery-dialog-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzDialogComponent, SmzTemplateDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent, DialogCloseOutlinedGallerySceneComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('close-outlined') {
        <smz-gallery-dialog-close-outlined />
      }
      @case ('open') {
        <ui-dialog header="Editar cadastro" maximizable [visible]="true" [style]="tamanho">
          <div class="flex flex-col gap-3">
            <span class="text-ui-md text-ui-fg">Revise os dados antes de salvar.</span>
            <span class="text-ui-sm text-ui-fg-muted">As alterações passam a valer para todos os usuários do setor Contabilidade a partir de 15/03/2026.</span>
          </div>
          <ng-template smzTemplate="footer">
            <button smzButton type="button" label="Cancelar" variant="outlined" severity="secondary"></button>
            <button smzButton type="button" label="Salvar"></button>
          </ng-template>
        </ui-dialog>
      }
      @case ('maximized') {
        <ui-dialog header="Editar cadastro" maximizable [visible]="true" [maximized]="true" [style]="tamanho">
          <div class="flex flex-col gap-3">
            <span class="text-ui-md text-ui-fg">Revise os dados antes de salvar.</span>
            <span class="text-ui-sm text-ui-fg-muted">As alterações passam a valer para todos os usuários do setor Contabilidade a partir de 15/03/2026.</span>
          </div>
          <ng-template smzTemplate="footer">
            <button smzButton type="button" label="Cancelar" variant="outlined" severity="secondary"></button>
            <button smzButton type="button" label="Salvar"></button>
          </ng-template>
        </ui-dialog>
      }
      @case ('open-hover') {
        <ui-dialog header="Editar cadastro (ponteiro e foco no botão fechar)" maximizable [visible]="true" [style]="tamanho">
          <span class="text-ui-md text-ui-fg">Revise os dados antes de salvar.</span>
        </ui-dialog>
      }
      @case ('confirm') {
        <smz-gallery-section label="Confirmação aberta" [columns]="2">
          <smz-gallery-case label="ícone, mensagem, rejeitar e aceitar (danger)">
            <button smzButton type="button" label="Excluir registro" severity="danger" data-smz-auto-click (click)="confirmar()"></button>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
        <smz-gallery-section label="Dialog fechado (gatilhos)" [columns]="4">
          <smz-gallery-case label="dialog com cabeçalho, corpo e rodapé">
            <button smzButton type="button" label="Abrir dialog" (click)="aberto.set(true)"></button>
          </smz-gallery-case>
          <smz-gallery-case label="dialog sem modal, arrastável e redimensionável">
            <button smzButton type="button" label="Abrir sem modal" variant="outlined" (click)="solto.set(true)"></button>
          </smz-gallery-case>
          <smz-gallery-case label="confirmação">
            <button smzButton type="button" label="Excluir registro" severity="danger" (click)="confirmar()"></button>
          </smz-gallery-case>
        </smz-gallery-section>

        <ui-dialog header="Editar cadastro" maximizable [(visible)]="aberto" [style]="tamanho">
          <span class="text-ui-md text-ui-fg">Revise os dados antes de salvar.</span>
          <ng-template smzTemplate="footer">
            <button smzButton type="button" label="Cancelar" variant="outlined" severity="secondary" (click)="aberto.set(false)"></button>
            <button smzButton type="button" label="Salvar" (click)="aberto.set(false)"></button>
          </ng-template>
        </ui-dialog>

        <ui-dialog header="Painel auxiliar" draggable resizable position="topright" [modal]="false" [(visible)]="solto" [style]="tamanho">
          <span class="text-ui-md text-ui-fg">Arraste pelo cabeçalho ou redimensione pelo canto.</span>
        </ui-dialog>
      }
    }
  `,
})
export class DialogGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly aberto = signal(false);
  protected readonly solto = signal(false);
  protected readonly tamanho: Record<string, string> = { width: '32rem' };

  private readonly confirmation = inject(SmzConfirmationService);
  private readonly document = inject(DOCUMENT);

  constructor() {
    afterEveryRender(() => this.forceCloseButtonStates());
  }

  /**
   * Cena `open-hover`: o dialog abre fora da entrada (overlay no `body`), onde `<smz-gallery-case force>` não alcança.
   * O pai do botão fechar recebe os mesmos atributos que o caso da galeria usa, e a captura força `:hover` e foco nele.
   */
  private forceCloseButtonStates(): void {
    if (this.scene() !== 'open-hover') return;
    const holder = this.document.querySelector<HTMLElement>('.cdk-overlay-container [data-smz-part="actions"]');
    if (holder == null || holder.hasAttribute('data-smz-force')) return;
    holder.setAttribute('data-smz-force', 'hover focus-visible');
    holder.setAttribute('data-smz-force-target', '[data-smz-part="close"]');
  }

  protected confirmar(): void {
    this.confirmation.confirm({
      header: 'Excluir registro',
      message: 'O registro de Maria Souza será excluído e não poderá ser recuperado. Deseja continuar?',
      icon: 'fa-solid fa-triangle-exclamation',
      acceptLabel: 'Excluir',
      rejectLabel: 'Cancelar',
      acceptSeverity: 'danger',
    });
  }
}
