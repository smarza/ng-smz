import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzPickListComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface Permissao {
  nome: string;
}

function permissoes(...nomes: string[]): Permissao[] {
  return nomes.map((nome) => ({ nome }));
}

/**
 * Galeria: pick-list (duas listas em linha) com os estados de item e dos botões de transferência.
 *
 * O componente altera os arrays recebidos, por isso cada caso tem o seu par origem/destino. A seleção é interna
 * (não há input), então o caso "item selecionado" marca o item com um clique automático repassado ao `li`.
 */
@Component({
  selector: 'smz-gallery-pick-list-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzPickListComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Estados" [columns]="2">
      <smz-gallery-case label="padrão (sem seleção: mover selecionados desabilitado)">
        <ui-pick-list
          class="w-full"
          [source]="padrao.origem"
          [target]="padrao.destino"
          filterBy="nome"
          sourceHeader="Disponíveis"
          targetHeader="Concedidas"
          sourceFilterPlaceholder="Filtrar disponíveis"
          targetFilterPlaceholder="Filtrar concedidas"
        />
      </smz-gallery-case>
      <smz-gallery-case label="item selecionado na origem (mover para o destino habilitado)">
        <ui-pick-list class="w-full" data-smz-auto-click (click)="clickInner($event, 'ul li:nth-child(2)')" [source]="selecionado.origem" [target]="selecionado.destino" filterBy="nome" sourceHeader="Disponíveis" targetHeader="Concedidas" />
      </smz-gallery-case>
      <smz-gallery-case label="hover no item" force="hover" target="ul li:nth-child(1)">
        <ui-pick-list class="w-full" [source]="hoverItem.origem" [target]="hoverItem.destino" filterBy="nome" sourceHeader="Disponíveis" targetHeader="Concedidas" />
      </smz-gallery-case>
      <smz-gallery-case label="foco no filtro" force="focus" target="input">
        <ui-pick-list class="w-full" [source]="focoFiltro.origem" [target]="focoFiltro.destino" filterBy="nome" sourceHeader="Disponíveis" targetHeader="Concedidas" sourceFilterPlaceholder="Filtrar disponíveis" />
      </smz-gallery-case>
      <smz-gallery-case label="hover no botão de transferência" force="hover" target="button:not([disabled])">
        <ui-pick-list class="w-full" [source]="hoverBotao.origem" [target]="hoverBotao.destino" filterBy="nome" sourceHeader="Disponíveis" targetHeader="Concedidas" />
      </smz-gallery-case>
      <smz-gallery-case label="destino vazio (botões de retorno desabilitados)">
        <ui-pick-list class="w-full" [source]="destinoVazio.origem" [target]="destinoVazio.destino" filterBy="nome" sourceHeader="Disponíveis" targetHeader="Concedidas" />
      </smz-gallery-case>
      <smz-gallery-case label="origem vazia (botões de envio desabilitados)">
        <ui-pick-list class="w-full" [source]="origemVazia.origem" [target]="origemVazia.destino" filterBy="nome" sourceHeader="Disponíveis" targetHeader="Concedidas" />
      </smz-gallery-case>
      <smz-gallery-case label="arrastar e soltar habilitado, sem cabeçalho">
        <ui-pick-list class="w-full" dragdrop [source]="arrastar.origem" [target]="arrastar.destino" filterBy="nome" />
      </smz-gallery-case>
      <smz-gallery-case label="altura limitada (rolagem)">
        <ui-pick-list class="w-full" [source]="rolagem.origem" [target]="rolagem.destino" filterBy="nome" sourceHeader="Disponíveis" targetHeader="Concedidas" [listStyle]="listaCurta" />
      </smz-gallery-case>
      <smz-gallery-case label="responsivo">
        <ui-pick-list class="w-full" responsive [source]="responsivo.origem" [target]="responsivo.destino" filterBy="nome" sourceHeader="Disponíveis" targetHeader="Concedidas" />
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class PickListGalleryEntryComponent {
  protected readonly padrao = this.par();
  protected readonly selecionado = this.par();
  protected readonly hoverItem = this.par();
  protected readonly focoFiltro = this.par();
  protected readonly hoverBotao = this.par();
  protected readonly arrastar = this.par();
  protected readonly rolagem = this.par();
  protected readonly responsivo = this.par();
  protected readonly destinoVazio = { origem: permissoes('Cadastrar', 'Consultar', 'Editar', 'Excluir', 'Exportar'), destino: permissoes() };
  protected readonly origemVazia = { origem: permissoes(), destino: permissoes('Cadastrar', 'Consultar', 'Editar', 'Excluir', 'Exportar') };
  protected readonly listaCurta: Record<string, string> = { 'max-height': '6rem', 'min-height': '6rem' };

  /** Repassa o clique automático (feito no hospedeiro) ao item interno do componente. */
  protected clickInner(event: Event, selector: string): void {
    const host = event.currentTarget as HTMLElement;
    if (event.target === host) host.querySelector<HTMLElement>(selector)?.click();
  }

  private par(): { origem: Permissao[]; destino: Permissao[] } {
    return { origem: permissoes('Cadastrar', 'Consultar', 'Editar', 'Excluir'), destino: permissoes('Exportar', 'Imprimir') };
  }
}
