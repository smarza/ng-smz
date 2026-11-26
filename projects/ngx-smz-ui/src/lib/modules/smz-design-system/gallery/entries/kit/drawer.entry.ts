import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { SmzButtonComponent, SmzDrawerComponent, SmzDrawerPosition, SmzTemplateDirective } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

const SCENE_POSITIONS: Record<string, SmzDrawerPosition> = { right: 'right', left: 'left' };

/**
 * Galeria: drawer. A cena `default` mostra só os gatilhos (fechado); as cenas `right` e `left` abrem a gaveta
 * com `visible` verdadeiro (cabeçalho, corpo e rodapé).
 */
@Component({
  selector: 'smz-gallery-drawer-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzDrawerComponent, SmzTemplateDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @if (scenePosition(); as position) {
      <ui-drawer header="Filtros" [position]="position" [visible]="true">
        <div class="flex flex-col gap-3 p-4">
          <span class="text-ui-md text-ui-fg">Situação: ativos</span>
          <span class="text-ui-md text-ui-fg">Período: março de 2026</span>
          <span class="text-ui-sm text-ui-fg-muted">Os filtros valem para a listagem e para a exportação.</span>
        </div>
        <ng-template smzTemplate="footer">
          <div class="flex justify-end gap-2">
            <button smzButton type="button" label="Limpar" variant="outlined" severity="secondary"></button>
            <button smzButton type="button" label="Aplicar"></button>
          </div>
        </ng-template>
      </ui-drawer>
    } @else {
      <smz-gallery-section label="Drawer fechado (gatilhos por posição)" [columns]="5">
        @for (position of positions; track position) {
          <smz-gallery-case [label]="position">
            <button smzButton type="button" [label]="'Abrir ' + position" variant="outlined" (click)="aberto.set(position)"></button>
          </smz-gallery-case>
        }
      </smz-gallery-section>

      @if (aberto(); as position) {
        <ui-drawer header="Filtros" [position]="position" [visible]="true" (visibleChange)="aberto.set(null)">
          <div class="flex flex-col gap-3 p-4">
            <span class="text-ui-md text-ui-fg">Situação: ativos</span>
            <span class="text-ui-md text-ui-fg">Período: março de 2026</span>
          </div>
        </ui-drawer>
      }
    }
  `,
})
export class DrawerGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly scenePosition = computed<SmzDrawerPosition | null>(() => SCENE_POSITIONS[this.scene()] ?? null);

  protected readonly positions: SmzDrawerPosition[] = ['left', 'right', 'top', 'bottom', 'full'];
  protected readonly aberto = signal<SmzDrawerPosition | null>(null);
}
