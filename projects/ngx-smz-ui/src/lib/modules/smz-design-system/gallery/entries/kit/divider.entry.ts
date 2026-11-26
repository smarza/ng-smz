import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzDividerComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/** Galeria: divisor horizontal e vertical. O componente não tem conteúdo central, alinhamento nem tipo de traço. */
@Component({
  selector: 'smz-gallery-divider-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzDividerComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Horizontal" [columns]="2">
      <smz-gallery-case label="horizontal (padrão)">
        <div class="flex w-full flex-col">
          <span class="text-ui-md text-ui-fg">Dados pessoais</span>
          <ui-divider />
          <span class="text-ui-md text-ui-fg">Endereço</span>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="horizontal explícito">
        <div class="flex w-full flex-col">
          <span class="text-ui-md text-ui-fg">Dados pessoais</span>
          <ui-divider layout="horizontal" />
          <span class="text-ui-md text-ui-fg">Endereço</span>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="sozinho">
        <div class="w-full"><ui-divider /></div>
      </smz-gallery-case>
      <smz-gallery-case label="em sequência (lista)">
        <div class="flex w-full flex-col">
          @for (item of items; track item; let last = $last) {
            <span class="text-ui-md text-ui-fg">{{ item }}</span>
            @if (!last) {
              <ui-divider />
            }
          }
        </div>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Vertical" [columns]="2">
      <smz-gallery-case label="vertical entre textos">
        <div class="flex items-center">
          <span class="text-ui-md text-ui-fg">Editar</span>
          <ui-divider layout="vertical" />
          <span class="text-ui-md text-ui-fg">Duplicar</span>
          <ui-divider layout="vertical" />
          <span class="text-ui-md text-ui-fg">Excluir</span>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="vertical · altura do contêiner">
        <div class="flex h-24 w-full">
          <span class="flex-1 text-ui-md text-ui-fg">Coluna da esquerda</span>
          <ui-divider layout="vertical" />
          <span class="flex-1 text-ui-md text-ui-fg">Coluna da direita</span>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="vertical · altura fixa (h-12) em contêiner mais alto">
        <div class="flex h-24 w-full">
          <span class="flex-1 text-ui-md text-ui-fg">Coluna da esquerda</span>
          <ui-divider class="h-12" layout="vertical" />
          <span class="flex-1 text-ui-md text-ui-fg">Coluna da direita</span>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="vertical · em barra de ações">
        <div class="flex items-center">
          <i class="fa-solid fa-bold text-ui-md text-ui-fg" aria-hidden="true"></i>
          <ui-divider layout="vertical" />
          <i class="fa-solid fa-italic text-ui-md text-ui-fg" aria-hidden="true"></i>
          <ui-divider layout="vertical" />
          <i class="fa-solid fa-underline text-ui-md text-ui-fg" aria-hidden="true"></i>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class DividerGalleryEntryComponent {
  protected readonly items: string[] = ['Contratos', 'Faturas', 'Relatórios', 'Configurações'];
}
