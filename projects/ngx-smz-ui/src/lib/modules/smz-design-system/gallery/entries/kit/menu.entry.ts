import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SmzButtonComponent, SmzMenuListComponent, SmzUiMenuItem } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

/** Galeria: menu em linha com os estados de item e, na cena `popup`, o menu ancorado a um botão. */
@Component({
  selector: 'smz-gallery-menu-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzMenuListComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('popup') {
        <smz-gallery-section label="Menu popup aberto" [columns]="2">
          <smz-gallery-case label="grupos, separador, ícones, selo e item desabilitado">
            <button smzButton type="button" label="Ações" icon="fa-solid fa-ellipsis-vertical" data-smz-auto-click (click)="menu.toggle($event)"></button>
            <ui-menu #menu popup [model]="agrupado" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
        <smz-gallery-section label="Menu em linha" [columns]="4">
          <smz-gallery-case label="itens simples">
            <ui-menu [model]="simples" />
          </smz-gallery-case>
          <smz-gallery-case label="ícones, selo, separador e item desabilitado">
            <ui-menu [model]="completo" />
          </smz-gallery-case>
          <smz-gallery-case label="grupos com rótulo">
            <ui-menu [model]="agrupado" />
          </smz-gallery-case>
          <smz-gallery-case label="links (url)">
            <ui-menu [model]="links" />
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Estados do item" [columns]="4">
          <smz-gallery-case label="hover no item" force="hover" target="[role=menuitem]:nth-of-type(2)">
            <ui-menu [model]="simples" />
          </smz-gallery-case>
          <smz-gallery-case label="foco no item" force="focus-visible" target="[role=menuitem]:nth-of-type(2)">
            <ui-menu [model]="simples" />
          </smz-gallery-case>
          <smz-gallery-case label="hover + ativo no item" force="hover active" target="[role=menuitem]:nth-of-type(2)">
            <ui-menu [model]="simples" />
          </smz-gallery-case>
          <smz-gallery-case label="hover no item desabilitado" force="hover" target="[role=menuitem][disabled]">
            <ui-menu [model]="completo" />
          </smz-gallery-case>
          <smz-gallery-case label="hover no link" force="hover" target="a[role=menuitem]">
            <ui-menu [model]="links" />
          </smz-gallery-case>
          <smz-gallery-case label="foco no link" force="focus-visible" target="a[role=menuitem]">
            <ui-menu [model]="links" />
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Popup fechado" [columns]="4">
          <smz-gallery-case label="gatilho (abre ao clicar)">
            <button smzButton type="button" label="Ações" icon="fa-solid fa-ellipsis-vertical" (click)="fechado.toggle($event)"></button>
            <ui-menu #fechado popup [model]="agrupado" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
    }
  `,
})
export class MenuGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  protected readonly simples: SmzUiMenuItem[] = [
    { label: 'Visualizar' },
    { label: 'Editar' },
    { label: 'Duplicar' },
  ];

  protected readonly completo: SmzUiMenuItem[] = [
    { label: 'Visualizar', icon: 'fa-solid fa-eye' },
    { label: 'Editar', icon: 'fa-solid fa-pen' },
    { label: 'Pendências', icon: 'fa-solid fa-bell', badge: '3' },
    { label: 'Arquivar', icon: 'fa-solid fa-box-archive', disabled: true },
    { separator: true },
    { label: 'Excluir', icon: 'fa-solid fa-trash' },
  ];

  protected readonly agrupado: SmzUiMenuItem[] = [
    {
      label: 'Documento',
      items: [
        { label: 'Visualizar', icon: 'fa-solid fa-eye' },
        { label: 'Editar', icon: 'fa-solid fa-pen' },
        { label: 'Pendências', icon: 'fa-solid fa-bell', badge: '3' },
      ],
    },
    { separator: true },
    {
      label: 'Zona de risco',
      items: [
        { label: 'Arquivar', icon: 'fa-solid fa-box-archive', disabled: true },
        { label: 'Excluir', icon: 'fa-solid fa-trash' },
      ],
    },
  ];

  protected readonly links: SmzUiMenuItem[] = [
    { label: 'Documentação', icon: 'fa-solid fa-book', url: '#documentacao' },
    { label: 'Suporte', icon: 'fa-solid fa-life-ring', url: '#suporte' },
  ];
}
