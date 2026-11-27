import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { SmzTreeSelectComponent, SmzUiTreeNode } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

const FINANCEIRO: SmzUiTreeNode = { key: 'financeiro', label: 'Financeiro', leaf: true };
const CONTABILIDADE: SmzUiTreeNode = { key: 'contabilidade', label: 'Contabilidade', leaf: true };
const SUPORTE: SmzUiTreeNode = { key: 'suporte', label: 'Suporte', leaf: true };
const DESENVOLVIMENTO: SmzUiTreeNode = { key: 'desenvolvimento', label: 'Desenvolvimento', leaf: true };

function dirtyInvalidControl(): FormControl<SmzUiTreeNode | null> {
  const control = new FormControl<SmzUiTreeNode | null>(null, Validators.required);
  control.markAsDirty();
  return control;
}

/** Galeria: tree-select fechado em todos os estados e, na cena `open`, o painel com a árvore. */
@Component({
  selector: 'smz-gallery-tree-select-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, ReactiveFormsModule, SmzTreeSelectComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('open') {
        <smz-gallery-section label="Painel aberto" [columns]="2">
          <smz-gallery-case label="árvore expandida, nó selecionado">
            <ui-tree-select class="w-72" data-smz-auto-click (click)="clickInner($event, 'button')" [options]="setores" [ngModel]="umSetor" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('open-filter') {
        <smz-gallery-section label="Painel aberto com filtro e caixas de seleção" [columns]="2">
          <smz-gallery-case label="filtro, modo checkbox, nós marcados">
            <ui-tree-select
              class="w-72"
              data-smz-auto-click
              (click)="clickInner($event, 'button')"
              [options]="setores"
              selectionMode="checkbox"
              filter
              filterPlaceholder="Buscar setor"
              [ngModel]="doisSetores"
            />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('clear-hover') {
        <smz-gallery-section label="Botão de limpar" [columns]="4">
          <smz-gallery-case label="limpar · hover" force="hover" target="[data-smz-part=clear]">
            <ui-tree-select class="w-full" [options]="setores" showClear [ngModel]="umSetor" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('invalid') {
        <smz-gallery-section label="Controle inválido e sujo" [columns]="4">
          <smz-gallery-case label="inválido">
            <ui-tree-select class="w-full" [options]="setores" placeholder="Obrigatório" [formControl]="invalid" />
          </smz-gallery-case>
          <smz-gallery-case label="inválido · foco" force="focus">
            <ui-tree-select class="w-full" [options]="setores" placeholder="Obrigatório" [formControl]="invalidFocus" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
        <smz-gallery-section label="Estados" [columns]="4">
          <smz-gallery-case label="padrão (vazio)">
            <ui-tree-select class="w-full" [options]="setores" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="placeholder">
            <ui-tree-select class="w-full" [options]="setores" placeholder="Selecione o setor" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="com valor">
            <ui-tree-select class="w-full" [options]="setores" [ngModel]="umSetor" />
          </smz-gallery-case>
          <smz-gallery-case label="com valor · limpar">
            <ui-tree-select class="w-full" [options]="setores" showClear [ngModel]="umSetor" />
          </smz-gallery-case>
          <smz-gallery-case label="hover" force="hover">
            <ui-tree-select class="w-full" [options]="setores" placeholder="Selecione o setor" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="foco" force="focus">
            <ui-tree-select class="w-full" [options]="setores" placeholder="Selecione o setor" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="desabilitado · placeholder">
            <ui-tree-select class="w-full" [options]="setores" placeholder="Selecione o setor" disabled [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="desabilitado · com valor">
            <ui-tree-select class="w-full" [options]="setores" disabled [ngModel]="umSetor" />
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Modos de seleção" [columns]="4">
          <smz-gallery-case label="multiple · com valores">
            <ui-tree-select class="w-full" [options]="setores" selectionMode="multiple" [ngModel]="doisSetores" />
          </smz-gallery-case>
          <smz-gallery-case label="checkbox · com valores">
            <ui-tree-select class="w-full" [options]="setores" selectionMode="checkbox" [ngModel]="doisSetores" />
          </smz-gallery-case>
          <smz-gallery-case label="checkbox · valores longos (truncado)">
            <ui-tree-select class="w-40" [options]="setores" selectionMode="checkbox" [ngModel]="tresSetores" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
    }
  `,
})
export class TreeSelectGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly invalid = dirtyInvalidControl();
  protected readonly invalidFocus = dirtyInvalidControl();

  protected readonly setores: SmzUiTreeNode[] = [
    { key: 'administrativo', label: 'Administrativo', expanded: true, children: [FINANCEIRO, CONTABILIDADE] },
    { key: 'tecnologia', label: 'Tecnologia', expanded: true, children: [SUPORTE, DESENVOLVIMENTO] },
    { key: 'juridico', label: 'Jurídico', leaf: true },
  ];

  protected readonly umSetor: SmzUiTreeNode = CONTABILIDADE;
  protected readonly doisSetores: SmzUiTreeNode[] = [FINANCEIRO, SUPORTE];
  protected readonly tresSetores: SmzUiTreeNode[] = [FINANCEIRO, CONTABILIDADE, DESENVOLVIMENTO];

  /** Repassa o clique automático da cena (feito no hospedeiro) ao gatilho interno do componente. */
  protected clickInner(event: Event, selector: string): void {
    const host = event.currentTarget as HTMLElement;
    if (event.target === host) host.querySelector<HTMLElement>(selector)?.click();
  }
}
