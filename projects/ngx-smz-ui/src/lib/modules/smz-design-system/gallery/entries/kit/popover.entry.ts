import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SmzButtonComponent, SmzPopoverComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

/** Galeria: popover. A cena `default` mostra só o gatilho (fechado); a cena `open` mostra o painel ancorado. */
@Component({
  selector: 'smz-gallery-popover-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzPopoverComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('open') {
        <smz-gallery-section label="Popover aberto" [columns]="2">
          <smz-gallery-case label="painel ancorado ao gatilho, com título, texto e ações">
            <button smzButton type="button" label="Filtros" icon="fa-solid fa-filter" variant="outlined" data-smz-auto-click (click)="aberto.toggle($event)"></button>
            <ui-popover #aberto>
              <div class="flex w-64 flex-col gap-3">
                <span class="text-ui-md text-ui-fg">Filtros aplicados</span>
                <span class="text-ui-sm text-ui-fg-muted">Situação: ativos. Período: março de 2026. Setor: Contabilidade.</span>
                <div class="flex justify-end gap-2">
                  <button smzButton type="button" label="Limpar" size="sm" variant="text" severity="secondary"></button>
                  <button smzButton type="button" label="Aplicar" size="sm"></button>
                </div>
              </div>
            </ui-popover>
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
        <smz-gallery-section label="Popover fechado" [columns]="4">
          <smz-gallery-case label="gatilho (abre ao clicar)">
            <button smzButton type="button" label="Filtros" icon="fa-solid fa-filter" variant="outlined" (click)="fechado.toggle($event)"></button>
            <ui-popover #fechado>
              <div class="flex w-64 flex-col gap-3">
                <span class="text-ui-md text-ui-fg">Filtros aplicados</span>
                <span class="text-ui-sm text-ui-fg-muted">Situação: ativos. Período: março de 2026. Setor: Contabilidade.</span>
              </div>
            </ui-popover>
          </smz-gallery-case>
          <smz-gallery-case label="gatilho · não dispensável (fecha só pelo gatilho)">
            <button smzButton type="button" label="Ajuda" icon="fa-solid fa-circle-question" variant="outlined" (click)="fixo.toggle($event)"></button>
            <ui-popover #fixo [dismissable]="false">
              <span class="text-ui-sm text-ui-fg-muted">Clique no gatilho de novo para fechar.</span>
            </ui-popover>
          </smz-gallery-case>
        </smz-gallery-section>
      }
    }
  `,
})
export class PopoverGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
}
