import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, afterNextRender, viewChild } from '@angular/core';
import { SmzDataViewComponent, SmzTemplateDirective } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface Fornecedor {
  nome: string;
  cidade: string;
  situacao: string;
}

/** Galeria: data-view em lista e em grade, com paginação, filtro, cabeçalho, rodapé e estado vazio. */
@Component({
  selector: 'smz-gallery-data-view-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, SmzDataViewComponent, SmzTemplateDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <ng-template #linhas let-items>
      <div class="flex flex-col">
        @for (item of items; track item.nome) {
          <div class="flex items-center justify-between gap-2 border-b border-ui-line px-2 py-2">
            <span class="flex min-w-0 flex-col">
              <span class="truncate">{{ item.nome }}</span>
              <span class="truncate text-ui-fg-muted">{{ item.cidade }}</span>
            </span>
            <span class="text-ui-fg-muted">{{ item.situacao }}</span>
          </div>
        }
      </div>
    </ng-template>

    <ng-template #cartoes let-items>
      <div class="flex flex-wrap">
        @for (item of items; track item.nome) {
          <div class="w-1/2 p-1">
            <div class="flex flex-col gap-1 border border-ui-line bg-ui-surface-1 p-3">
              <span class="truncate">{{ item.nome }}</span>
              <span class="truncate text-ui-fg-muted">{{ item.cidade }}</span>
              <span class="text-ui-fg-muted">{{ item.situacao }}</span>
            </div>
          </div>
        }
      </div>
    </ng-template>

    <smz-gallery-section label="Layout" [columns]="2">
      <smz-gallery-case label="lista (padrão)">
        <ui-data-view class="w-full" [value]="quatro">
          <ng-template smzTemplate="list" let-items><ng-container [ngTemplateOutlet]="linhas" [ngTemplateOutletContext]="{ $implicit: items }" /></ng-template>
        </ui-data-view>
      </smz-gallery-case>
      <smz-gallery-case label="grade">
        <ui-data-view class="w-full" layout="grid" [value]="quatro">
          <ng-template smzTemplate="list" let-items><ng-container [ngTemplateOutlet]="linhas" [ngTemplateOutletContext]="{ $implicit: items }" /></ng-template>
          <ng-template smzTemplate="grid" let-items><ng-container [ngTemplateOutlet]="cartoes" [ngTemplateOutletContext]="{ $implicit: items }" /></ng-template>
        </ui-data-view>
      </smz-gallery-case>
      <smz-gallery-case label="grade sem template de grade (cai na lista)">
        <ui-data-view class="w-full" layout="grid" [value]="quatro">
          <ng-template smzTemplate="list" let-items><ng-container [ngTemplateOutlet]="linhas" [ngTemplateOutletContext]="{ $implicit: items }" /></ng-template>
        </ui-data-view>
      </smz-gallery-case>
      <smz-gallery-case label="cabeçalho e rodapé">
        <ui-data-view class="w-full" [value]="quatro">
          <ng-template smzTemplate="header"><span class="flex items-center justify-between gap-2"><span>Fornecedores</span><span class="text-ui-fg-muted">4 registros</span></span></ng-template>
          <ng-template smzTemplate="list" let-items><ng-container [ngTemplateOutlet]="linhas" [ngTemplateOutletContext]="{ $implicit: items }" /></ng-template>
          <ng-template smzTemplate="footer"><span class="text-ui-fg-muted">Atualizado em 10/03/2025</span></ng-template>
        </ui-data-view>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Paginação" [columns]="2">
      <smz-gallery-case label="lista · primeira página">
        <ui-data-view class="w-full" paginator [rows]="3" [first]="0" [value]="fornecedores">
          <ng-template smzTemplate="list" let-items><ng-container [ngTemplateOutlet]="linhas" [ngTemplateOutletContext]="{ $implicit: items }" /></ng-template>
        </ui-data-view>
      </smz-gallery-case>
      <smz-gallery-case label="lista · página do meio">
        <ui-data-view class="w-full" paginator [rows]="3" [first]="3" [value]="fornecedores">
          <ng-template smzTemplate="list" let-items><ng-container [ngTemplateOutlet]="linhas" [ngTemplateOutletContext]="{ $implicit: items }" /></ng-template>
        </ui-data-view>
      </smz-gallery-case>
      <smz-gallery-case label="lista · última página (incompleta)">
        <ui-data-view class="w-full" paginator [rows]="3" [first]="6" [value]="fornecedores">
          <ng-template smzTemplate="list" let-items><ng-container [ngTemplateOutlet]="linhas" [ngTemplateOutletContext]="{ $implicit: items }" /></ng-template>
        </ui-data-view>
      </smz-gallery-case>
      <smz-gallery-case label="grade · paginada">
        <ui-data-view class="w-full" layout="grid" paginator [rows]="4" [first]="0" [value]="fornecedores">
          <ng-template smzTemplate="grid" let-items><ng-container [ngTemplateOutlet]="cartoes" [ngTemplateOutletContext]="{ $implicit: items }" /></ng-template>
        </ui-data-view>
      </smz-gallery-case>
      <smz-gallery-case label="paginador ligado, uma só página (paginador oculto)">
        <ui-data-view class="w-full" paginator [rows]="10" [value]="quatro">
          <ng-template smzTemplate="list" let-items><ng-container [ngTemplateOutlet]="linhas" [ngTemplateOutletContext]="{ $implicit: items }" /></ng-template>
        </ui-data-view>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Filtro e vazio" [columns]="2">
      <smz-gallery-case label="filtrado por texto (filterBy nome, cidade)">
        <ui-data-view #filtrado class="w-full" filterBy="nome,cidade" [value]="fornecedores">
          <ng-template smzTemplate="header"><span class="text-ui-fg-muted">Busca: "campinas"</span></ng-template>
          <ng-template smzTemplate="list" let-items><ng-container [ngTemplateOutlet]="linhas" [ngTemplateOutletContext]="{ $implicit: items }" /></ng-template>
          <ng-template smzTemplate="empty"><span class="flex px-2 py-4 text-ui-fg-muted">Nenhum fornecedor encontrado</span></ng-template>
        </ui-data-view>
      </smz-gallery-case>
      <smz-gallery-case label="filtro sem resultado (template de vazio)">
        <ui-data-view #semResultado class="w-full" filterBy="nome,cidade" [value]="fornecedores">
          <ng-template smzTemplate="header"><span class="text-ui-fg-muted">Busca: "recife"</span></ng-template>
          <ng-template smzTemplate="list" let-items><ng-container [ngTemplateOutlet]="linhas" [ngTemplateOutletContext]="{ $implicit: items }" /></ng-template>
          <ng-template smzTemplate="empty"><span class="flex px-2 py-4 text-ui-fg-muted">Nenhum fornecedor encontrado</span></ng-template>
        </ui-data-view>
      </smz-gallery-case>
      <smz-gallery-case label="sem dados (template de vazio)">
        <ui-data-view class="w-full" [value]="[]">
          <ng-template smzTemplate="list" let-items><ng-container [ngTemplateOutlet]="linhas" [ngTemplateOutletContext]="{ $implicit: items }" /></ng-template>
          <ng-template smzTemplate="empty"><span class="flex px-2 py-4 text-ui-fg-muted">Nenhum fornecedor cadastrado</span></ng-template>
        </ui-data-view>
      </smz-gallery-case>
      <smz-gallery-case label="sem dados, com cabeçalho e rodapé">
        <ui-data-view class="w-full" [value]="null">
          <ng-template smzTemplate="header"><span>Fornecedores</span></ng-template>
          <ng-template smzTemplate="list" let-items><ng-container [ngTemplateOutlet]="linhas" [ngTemplateOutletContext]="{ $implicit: items }" /></ng-template>
          <ng-template smzTemplate="empty"><span class="flex px-2 py-4 text-ui-fg-muted">Nenhum fornecedor cadastrado</span></ng-template>
          <ng-template smzTemplate="footer"><span class="text-ui-fg-muted">0 registros</span></ng-template>
        </ui-data-view>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class DataViewGalleryEntryComponent {
  protected readonly fornecedores: Fornecedor[] = [
    { nome: 'Metalúrgica Aurora', cidade: 'Campinas, SP', situacao: 'Ativo' },
    { nome: 'Transportes Litoral', cidade: 'Santos, SP', situacao: 'Ativo' },
    { nome: 'Química Vale Verde', cidade: 'Betim, MG', situacao: 'Suspenso' },
    { nome: 'Embalagens Paraná', cidade: 'Curitiba, PR', situacao: 'Ativo' },
    { nome: 'Elétrica Horizonte', cidade: 'Campinas, SP', situacao: 'Em análise' },
    { nome: 'Usinagem Serra Azul', cidade: 'Caxias do Sul, RS', situacao: 'Ativo' },
    { nome: 'Logística Planalto', cidade: 'Goiânia, GO', situacao: 'Inativo' },
  ];

  protected readonly quatro: Fornecedor[] = this.fornecedores.slice(0, 4);

  private readonly filtrado = viewChild<SmzDataViewComponent>('filtrado');
  private readonly semResultado = viewChild<SmzDataViewComponent>('semResultado');

  constructor() {
    // O filtro do data-view é aplicado por método (o consumidor liga o próprio campo de busca).
    afterNextRender(() => {
      this.filtrado()?.filter('campinas');
      this.semResultado()?.filter('recife');
    });
  }
}
