import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzBlockUiComponent, SmzButtonComponent, SmzProgressSpinnerComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/**
 * Galeria: bloqueio de interação. A máscara é absoluta dentro do elemento bloqueado (o pai ou o `target`), nunca a
 * página inteira, então os estados bloqueados ficam lado a lado na cena `default`.
 */
@Component({
  selector: 'smz-gallery-block-ui-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzBlockUiComponent, SmzButtonComponent, SmzProgressSpinnerComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Bloqueando o próprio pai (sem target)" [columns]="2">
      <smz-gallery-case label="desbloqueado">
        <div class="flex w-full flex-col gap-3 bg-ui-surface-2 p-4">
          <span class="text-ui-md text-ui-fg">Pedido nº 1042 · Maria Souza</span>
          <span class="text-ui-sm text-ui-fg-muted">3 itens · R$ 248,90</span>
          <div class="flex gap-2">
            <button smzButton type="button" label="Aprovar"></button>
            <button smzButton type="button" label="Recusar" variant="outlined" severity="danger"></button>
          </div>
          <ui-block-ui [blocked]="false"><i class="fa-solid fa-lock text-ui-xl" aria-hidden="true"></i></ui-block-ui>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="bloqueado · sem conteúdo">
        <div class="flex w-full flex-col gap-3 bg-ui-surface-2 p-4">
          <span class="text-ui-md text-ui-fg">Pedido nº 1042 · Maria Souza</span>
          <span class="text-ui-sm text-ui-fg-muted">3 itens · R$ 248,90</span>
          <div class="flex gap-2">
            <button smzButton type="button" label="Aprovar"></button>
            <button smzButton type="button" label="Recusar" variant="outlined" severity="danger"></button>
          </div>
          <ui-block-ui blocked />
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="bloqueado · ícone">
        <div class="flex w-full flex-col gap-3 bg-ui-surface-2 p-4">
          <span class="text-ui-md text-ui-fg">Pedido nº 1042 · Maria Souza</span>
          <span class="text-ui-sm text-ui-fg-muted">3 itens · R$ 248,90</span>
          <div class="flex gap-2">
            <button smzButton type="button" label="Aprovar"></button>
            <button smzButton type="button" label="Recusar" variant="outlined" severity="danger"></button>
          </div>
          <ui-block-ui blocked><i class="fa-solid fa-lock text-ui-xl" aria-hidden="true"></i></ui-block-ui>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="bloqueado · spinner e texto">
        <div class="flex w-full flex-col gap-3 bg-ui-surface-2 p-4">
          <span class="text-ui-md text-ui-fg">Pedido nº 1042 · Maria Souza</span>
          <span class="text-ui-sm text-ui-fg-muted">3 itens · R$ 248,90</span>
          <div class="flex gap-2">
            <button smzButton type="button" label="Aprovar"></button>
            <button smzButton type="button" label="Recusar" variant="outlined" severity="danger"></button>
          </div>
          <ui-block-ui blocked>
            <span class="inline-flex items-center gap-2 text-ui-md">
              <ui-progress-spinner class="h-6 w-6" />
              Salvando...
            </span>
          </ui-block-ui>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Bloqueando um alvo (target)" [columns]="2">
      <smz-gallery-case label="target · desbloqueado">
        <div class="flex w-full flex-col gap-3">
          <div #freeTarget class="flex flex-col gap-2 bg-ui-surface-2 p-4">
            <span class="text-ui-md text-ui-fg">Painel alvo</span>
            <span class="text-ui-sm text-ui-fg-muted">Continua interativo.</span>
          </div>
          <span class="text-ui-sm text-ui-fg-muted">Área fora do alvo.</span>
          <ui-block-ui [target]="freeTarget" [blocked]="false"><i class="fa-solid fa-lock text-ui-xl" aria-hidden="true"></i></ui-block-ui>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="target · bloqueado (só o painel alvo)">
        <div class="flex w-full flex-col gap-3">
          <div #lockedTarget class="flex flex-col gap-2 bg-ui-surface-2 p-4">
            <span class="text-ui-md text-ui-fg">Painel alvo</span>
            <span class="text-ui-sm text-ui-fg-muted">Coberto pela máscara.</span>
          </div>
          <span class="text-ui-sm text-ui-fg-muted">Área fora do alvo, sem máscara.</span>
          <ui-block-ui [target]="lockedTarget" blocked><i class="fa-solid fa-lock text-ui-xl" aria-hidden="true"></i></ui-block-ui>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="target · bloqueado · área alta">
        <div class="flex w-full flex-col gap-3">
          <div #tallTarget class="flex h-48 flex-col gap-2 bg-ui-surface-2 p-4">
            <span class="text-ui-md text-ui-fg">Relatório mensal</span>
            <span class="text-ui-sm text-ui-fg-muted">A máscara cobre a altura inteira e centraliza o conteúdo.</span>
          </div>
          <ui-block-ui [target]="tallTarget" blocked>
            <ui-progress-spinner class="h-12 w-12" />
          </ui-block-ui>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="target · bloqueado · sobre campo de formulário">
        <div class="flex w-full flex-col gap-3">
          <div #formTarget class="flex items-center gap-2 bg-ui-surface-2 p-4">
            <button smzButton type="button" label="Enviar" icon="fa-solid fa-paper-plane"></button>
            <button smzButton type="button" label="Cancelar" variant="text" severity="secondary"></button>
          </div>
          <ui-block-ui [target]="formTarget" blocked />
        </div>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class BlockUiGalleryEntryComponent {}
