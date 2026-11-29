import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';
import { SmzSideContent } from '../../../../smz-side-content/models/side-content';
import { NgxSmzSideContentModule } from '../../../../smz-side-content/smz-side-content.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

/**
 * Galeria: `smz-side-content` (painel lateral sobre a página, montado no `ui-drawer`).
 *
 * A cena `default` mostra só os gatilhos (fechado). Nas cenas `right`, `left`, `full-screen` e `plain` o painel
 * nasce com `visible` verdadeiro. Todas usam `overlay`, para o painel não deslocar o layout do app hospedeiro.
 */
@Component({
  selector: 'smz-gallery-smz-side-content-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgxSmzSideContentModule, SmzButtonComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('right') {
        <smz-side-content [visible]="true" [overlay]="true" position="right" [config]="padrao">
          <ng-template smzTemplate="content">
            <div class="flex flex-col gap-3">
              <span class="text-ui-lg text-ui-fg">Detalhes do chamado</span>
              @for (linha of linhas; track linha.rotulo) {
                <div class="flex flex-col gap-1">
                  <span class="text-ui-xs text-ui-fg-muted">{{ linha.rotulo }}</span>
                  <span class="text-ui-md text-ui-fg">{{ linha.valor }}</span>
                </div>
              }
              <div class="flex gap-2">
                <button smzButton type="button" label="Fechar" variant="outlined" severity="secondary"></button>
                <button smzButton type="button" label="Atender"></button>
              </div>
            </div>
          </ng-template>
        </smz-side-content>
      }
      @case ('left') {
        <smz-side-content [visible]="true" [overlay]="true" position="left" [config]="padrao">
          <ng-template smzTemplate="content">
            <div class="flex flex-col gap-3">
              <span class="text-ui-lg text-ui-fg">Detalhes do chamado</span>
              @for (linha of linhas; track linha.rotulo) {
                <div class="flex flex-col gap-1">
                  <span class="text-ui-xs text-ui-fg-muted">{{ linha.rotulo }}</span>
                  <span class="text-ui-md text-ui-fg">{{ linha.valor }}</span>
                </div>
              }
            </div>
          </ng-template>
        </smz-side-content>
      }
      @case ('full-screen') {
        <smz-side-content [visible]="true" [overlay]="true" [config]="telaCheia">
          <ng-template smzTemplate="content">
            <div class="flex flex-col gap-3">
              <span class="text-ui-lg text-ui-fg">Detalhes do chamado</span>
              @for (linha of linhas; track linha.rotulo) {
                <div class="flex flex-col gap-1">
                  <span class="text-ui-xs text-ui-fg-muted">{{ linha.rotulo }}</span>
                  <span class="text-ui-md text-ui-fg">{{ linha.valor }}</span>
                </div>
              }
            </div>
          </ng-template>
        </smz-side-content>
      }
      @case ('plain') {
        <smz-gallery-section label="Página visível atrás do painel (sem máscara)" [columns]="2">
          <smz-gallery-case label="modal desligado, sem botão de fechar, largura própria">
            <span class="text-ui-md text-ui-fg">O conteúdo da página continua disponível enquanto o painel está aberto.</span>
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-side-content [visible]="true" [overlay]="true" position="right" [config]="simples">
          <ng-template smzTemplate="content">
            <div class="flex flex-col gap-3">
              <span class="text-ui-lg text-ui-fg">Filtros</span>
              @for (linha of linhas; track linha.rotulo) {
                <div class="flex flex-col gap-1">
                  <span class="text-ui-xs text-ui-fg-muted">{{ linha.rotulo }}</span>
                  <span class="text-ui-md text-ui-fg">{{ linha.valor }}</span>
                </div>
              }
            </div>
          </ng-template>
        </smz-side-content>
      }
      @default {
        <smz-gallery-section label="Painel fechado (gatilhos)" [columns]="4">
          <smz-gallery-case label="à direita (padrão)">
            <button smzButton type="button" label="Abrir à direita" (click)="direita.set(true)"></button>
          </smz-gallery-case>
          <smz-gallery-case label="à esquerda">
            <button smzButton type="button" label="Abrir à esquerda" variant="outlined" (click)="esquerda.set(true)"></button>
          </smz-gallery-case>
          <smz-gallery-case label="tela cheia">
            <button smzButton type="button" label="Abrir em tela cheia" variant="outlined" (click)="cheia.set(true)"></button>
          </smz-gallery-case>
          <smz-gallery-case label="sem máscara e sem botão de fechar">
            <button smzButton type="button" label="Abrir sem máscara" variant="outlined" (click)="solto.set(true)"></button>
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-side-content [visible]="direita()" [overlay]="true" position="right" [config]="padrao" (onHide)="direita.set(false)">
          <ng-template smzTemplate="content">
            <span class="text-ui-md text-ui-fg">Painel à direita, com máscara e botão de fechar.</span>
          </ng-template>
        </smz-side-content>

        <smz-side-content [visible]="esquerda()" [overlay]="true" position="left" [config]="padrao" (onHide)="esquerda.set(false)">
          <ng-template smzTemplate="content">
            <span class="text-ui-md text-ui-fg">Painel à esquerda, com máscara e botão de fechar.</span>
          </ng-template>
        </smz-side-content>

        <smz-side-content [visible]="cheia()" [overlay]="true" [config]="telaCheia" (onHide)="cheia.set(false)">
          <ng-template smzTemplate="content">
            <span class="text-ui-md text-ui-fg">Painel em tela cheia.</span>
          </ng-template>
        </smz-side-content>

        <smz-side-content [visible]="solto()" [overlay]="true" position="right" [config]="simples" (onHide)="solto.set(false)">
          <ng-template smzTemplate="content">
            <div class="flex flex-col gap-3">
              <span class="text-ui-md text-ui-fg">Painel sem máscara e sem botão de fechar.</span>
              <button smzButton type="button" label="Fechar" variant="outlined" severity="secondary" (click)="solto.set(false)"></button>
            </div>
          </ng-template>
        </smz-side-content>
      }
    }
  `,
})
export class SmzSideContentGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  protected readonly direita = signal(false);
  protected readonly esquerda = signal(false);
  protected readonly cheia = signal(false);
  protected readonly solto = signal(false);

  /** Configuração vazia: vale o `SmzSideContentDefault` (máscara, botão de fechar, fecha no Esc e no clique fora). */
  protected readonly padrao: SmzSideContent = {};
  protected readonly telaCheia: SmzSideContent = { fullScreen: true };
  protected readonly simples: SmzSideContent = {
    modal: false,
    dismissible: false,
    showCloseIcon: false,
    closeOnEscape: false,
    style: { width: '24rem' },
  };

  protected readonly linhas: { rotulo: string; valor: string }[] = [
    { rotulo: 'Solicitante', valor: 'Maria Souza' },
    { rotulo: 'Setor', valor: 'Contabilidade' },
    { rotulo: 'Prioridade', valor: 'Alta' },
    { rotulo: 'Aberto em', valor: '05/03/2026' },
  ];
}
