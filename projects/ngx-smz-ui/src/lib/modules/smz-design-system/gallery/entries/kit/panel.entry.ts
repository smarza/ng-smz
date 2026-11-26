import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzButtonComponent, SmzPanelComponent, SmzTemplateDirective } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/** Galeria: painel fixo e recolhível (pelo ícone ou pelo cabeçalho), expandido e recolhido, com templates. */
@Component({
  selector: 'smz-gallery-panel-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzPanelComponent, SmzTemplateDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Painel fixo" [columns]="3">
      <smz-gallery-case label="com cabeçalho">
        <ui-panel class="w-full" header="Filtros">{{ texto }}</ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="sem cabeçalho">
        <ui-panel class="w-full">{{ texto }}</ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="com rodapé">
        <ui-panel class="w-full" header="Filtros">
          {{ texto }}
          <ng-template smzTemplate="footer">
            <div class="flex justify-end gap-2">
              <button smzButton type="button" label="Limpar" variant="text" severity="secondary"></button>
              <button smzButton type="button" label="Aplicar"></button>
            </div>
          </ng-template>
        </ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="template de cabeçalho">
        <ui-panel class="w-full">
          <ng-template smzTemplate="header">
            <span class="flex items-center gap-2"><i class="fa-solid fa-filter" aria-hidden="true"></i><span>Filtros</span><span class="text-ui-fg-muted">2 ativos</span></span>
          </ng-template>
          {{ texto }}
        </ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="template de ícones">
        <ui-panel class="w-full" header="Filtros">
          <ng-template smzTemplate="icons">
            <button smzButton type="button" icon="fa-solid fa-rotate" variant="text" severity="secondary" size="sm" aria-label="Recarregar"></button>
            <button smzButton type="button" icon="fa-solid fa-gear" variant="text" severity="secondary" size="sm" aria-label="Configurar"></button>
          </ng-template>
          {{ texto }}
        </ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="título longo e sem conteúdo">
        <ui-panel class="w-full" header="Filtros avançados de contratos por fornecedor, vigência e situação" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Recolhível pelo ícone (toggler icon)" [columns]="3">
      <smz-gallery-case label="expandido">
        <ui-panel class="w-full" header="Filtros" toggleable [collapsed]="false">{{ texto }}</ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="recolhido">
        <ui-panel class="w-full" header="Filtros" toggleable [collapsed]="true">{{ texto }}</ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="recolhível sem título">
        <ui-panel class="w-full" toggleable [collapsed]="false">{{ texto }}</ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="hover no botão (expandido)" force="hover" target="[data-panel-toggle]">
        <ui-panel class="w-full" header="Filtros" toggleable [collapsed]="false">{{ texto }}</ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="hover no botão (recolhido)" force="hover" target="[data-panel-toggle]">
        <ui-panel class="w-full" header="Filtros" toggleable [collapsed]="true">{{ texto }}</ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="foco no botão" force="focus-visible" target="[data-panel-toggle]">
        <ui-panel class="w-full" header="Filtros" toggleable [collapsed]="false">{{ texto }}</ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="hover no cabeçalho (sem efeito neste modo)" force="hover" target=".p-panel-header">
        <ui-panel class="w-full" header="Filtros" toggleable [collapsed]="false">{{ texto }}</ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="expandido com ícones e rodapé">
        <ui-panel class="w-full" header="Filtros" toggleable [collapsed]="false">
          <ng-template smzTemplate="icons">
            <button smzButton type="button" icon="fa-solid fa-rotate" variant="text" severity="secondary" size="sm" aria-label="Recarregar"></button>
          </ng-template>
          {{ texto }}
          <ng-template smzTemplate="footer"><span class="text-ui-fg-muted">2 filtros ativos</span></ng-template>
        </ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="recolhido com ícones e rodapé (rodapé oculto)">
        <ui-panel class="w-full" header="Filtros" toggleable [collapsed]="true">
          <ng-template smzTemplate="icons">
            <button smzButton type="button" icon="fa-solid fa-rotate" variant="text" severity="secondary" size="sm" aria-label="Recarregar"></button>
          </ng-template>
          {{ texto }}
          <ng-template smzTemplate="footer"><span class="text-ui-fg-muted">2 filtros ativos</span></ng-template>
        </ui-panel>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Recolhível pelo cabeçalho (toggler header)" [columns]="3">
      <smz-gallery-case label="expandido">
        <ui-panel class="w-full" header="Filtros" toggleable toggler="header" [collapsed]="false">{{ texto }}</ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="recolhido">
        <ui-panel class="w-full" header="Filtros" toggleable toggler="header" [collapsed]="true">{{ texto }}</ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="hover no cabeçalho (expandido)" force="hover" target=".p-panel-header">
        <ui-panel class="w-full" header="Filtros" toggleable toggler="header" [collapsed]="false">{{ texto }}</ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="hover no cabeçalho (recolhido)" force="hover" target=".p-panel-header">
        <ui-panel class="w-full" header="Filtros" toggleable toggler="header" [collapsed]="true">{{ texto }}</ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="foco no cabeçalho (expandido)" force="focus-visible" target=".p-panel-header">
        <ui-panel class="w-full" header="Filtros" toggleable toggler="header" [collapsed]="false">{{ texto }}</ui-panel>
      </smz-gallery-case>
      <smz-gallery-case label="foco no cabeçalho (recolhido)" force="focus-visible" target=".p-panel-header">
        <ui-panel class="w-full" header="Filtros" toggleable toggler="header" [collapsed]="true">{{ texto }}</ui-panel>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Painéis empilhados" [columns]="2">
      <smz-gallery-case label="um expandido, um recolhido">
        <div class="flex w-full flex-col gap-2">
          <ui-panel header="Dados do contrato" toggleable [collapsed]="false">{{ texto }}</ui-panel>
          <ui-panel header="Anexos" toggleable [collapsed]="true">{{ texto }}</ui-panel>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="painel dentro de painel">
        <ui-panel class="w-full" header="Contrato">
          <div class="flex flex-col gap-2">
            <span>{{ texto }}</span>
            <ui-panel header="Aditivos" toggleable [collapsed]="false">Aditivo 01, prorrogação de prazo por doze meses.</ui-panel>
          </div>
        </ui-panel>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class PanelGalleryEntryComponent {
  protected readonly texto = 'Situação: ativo. Fornecedor: Metalúrgica Aurora. Vigência até 31/12/2025.';
}
