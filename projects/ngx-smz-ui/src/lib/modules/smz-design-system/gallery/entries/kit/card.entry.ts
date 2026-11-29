import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SmzButtonComponent, SmzCardComponent, SmzTemplateDirective, SmzThemeDefinition, SmzThemeDirective } from '@ngx-smz/ui-kit';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/**
 * Galeria: card com título e subtítulo em texto ou template, área de cabeçalho, rodapé e conteúdos extremos.
 *
 * A cena `theme-scope` mostra o card dentro de `[smzTheme]` com `smzThemeMode` fixo, claro e escuro lado a lado:
 * na captura escura da galeria o escopo claro fica claro, e na clara o escopo escuro fica escuro (smarza/ng-smz#101).
 */
@Component({
  selector: 'smz-gallery-card-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzCardComponent, SmzTemplateDirective, SmzThemeDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @if (scene() === 'theme-scope') {
      <smz-gallery-section label="Escopo de tema com modo fixo" [columns]="2">
        <smz-gallery-case label="[smzTheme] smzThemeMode light · claro também com o app no modo escuro">
          <div class="flex w-full flex-col gap-4 bg-ui-surface-0 p-4 text-ui-fg" [smzTheme]="scopeTheme" smzThemeMode="light" data-smz-gallery-scope="light">
            <ui-card class="w-full" header="Contrato 2024/018" subheader="Vigente até 31/12/2025">{{ resumo }}</ui-card>
            <div class="flex gap-2">
              <button smzButton type="button" label="Renovar"></button>
              <button smzButton type="button" label="Detalhes" variant="outlined"></button>
            </div>
          </div>
        </smz-gallery-case>
        <smz-gallery-case label="[smzTheme] smzThemeMode dark · escuro também com o app no modo claro">
          <div class="flex w-full flex-col gap-4 bg-ui-surface-0 p-4 text-ui-fg" [smzTheme]="scopeTheme" smzThemeMode="dark" data-smz-gallery-scope="dark">
            <ui-card class="w-full" header="Contrato 2024/018" subheader="Vigente até 31/12/2025">{{ resumo }}</ui-card>
            <div class="flex gap-2">
              <button smzButton type="button" label="Renovar"></button>
              <button smzButton type="button" label="Detalhes" variant="outlined"></button>
            </div>
          </div>
        </smz-gallery-case>
      </smz-gallery-section>
    }
    @else {
    <smz-gallery-section label="Título e subtítulo" [columns]="4">
      <smz-gallery-case label="só conteúdo">
        <ui-card class="w-full">{{ resumo }}</ui-card>
      </smz-gallery-case>
      <smz-gallery-case label="título">
        <ui-card class="w-full" header="Contrato 2024/018">{{ resumo }}</ui-card>
      </smz-gallery-case>
      <smz-gallery-case label="título e subtítulo">
        <ui-card class="w-full" header="Contrato 2024/018" subheader="Vigente até 31/12/2025">{{ resumo }}</ui-card>
      </smz-gallery-case>
      <smz-gallery-case label="só subtítulo">
        <ui-card class="w-full" subheader="Vigente até 31/12/2025">{{ resumo }}</ui-card>
      </smz-gallery-case>
      <smz-gallery-case label="título e subtítulo sem conteúdo">
        <ui-card class="w-full" header="Contrato 2024/018" subheader="Vigente até 31/12/2025" />
      </smz-gallery-case>
      <smz-gallery-case label="vazio">
        <ui-card class="w-full" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Templates" [columns]="4">
      <smz-gallery-case label="template de título e subtítulo">
        <ui-card class="w-full">
          <ng-template smzTemplate="title">
            <span class="flex items-center gap-2"><i class="fa-solid fa-file-contract" aria-hidden="true"></i><span>Contrato 2024/018</span></span>
          </ng-template>
          <ng-template smzTemplate="subtitle">
            <span class="flex items-center justify-between gap-2"><span>Fornecedor: Metalúrgica Aurora</span><span>Ativo</span></span>
          </ng-template>
          {{ resumo }}
        </ui-card>
      </smz-gallery-case>
      <smz-gallery-case label="área de cabeçalho">
        <ui-card class="w-full" header="Contrato 2024/018" subheader="Vigente até 31/12/2025">
          <ng-template smzTemplate="header">
            <div class="flex h-24 w-full items-center justify-center bg-ui-surface-3 text-ui-fg-muted">
              <i class="fa-solid fa-image" aria-hidden="true"></i>
            </div>
          </ng-template>
          {{ resumo }}
        </ui-card>
      </smz-gallery-case>
      <smz-gallery-case label="rodapé com ações">
        <ui-card class="w-full" header="Contrato 2024/018" subheader="Vigente até 31/12/2025">
          {{ resumo }}
          <ng-template smzTemplate="footer">
            <div class="flex justify-end gap-2">
              <button smzButton type="button" label="Cancelar" variant="text" severity="secondary"></button>
              <button smzButton type="button" label="Renovar"></button>
            </div>
          </ng-template>
        </ui-card>
      </smz-gallery-case>
      <smz-gallery-case label="cabeçalho, título, subtítulo e rodapé">
        <ui-card class="w-full">
          <ng-template smzTemplate="header">
            <div class="flex h-24 w-full items-center justify-center bg-ui-surface-3 text-ui-fg-muted">
              <i class="fa-solid fa-image" aria-hidden="true"></i>
            </div>
          </ng-template>
          <ng-template smzTemplate="title">Contrato 2024/018</ng-template>
          <ng-template smzTemplate="subtitle">Vigente até 31/12/2025</ng-template>
          {{ resumo }}
          <ng-template smzTemplate="footer">
            <div class="flex justify-end gap-2">
              <button smzButton type="button" label="Detalhes" variant="outlined"></button>
            </div>
          </ng-template>
        </ui-card>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Conteúdo e altura" [columns]="4">
      <smz-gallery-case label="título longo (quebra)">
        <ui-card class="w-full" header="Contrato de prestação de serviços de manutenção preventiva e corretiva" subheader="Vigente até 31/12/2025, renovável por períodos iguais e sucessivos">
          {{ resumo }}
        </ui-card>
      </smz-gallery-case>
      <smz-gallery-case label="conteúdo longo">
        <ui-card class="w-full" header="Observações">
          <div class="flex flex-col gap-2">
            <p>{{ resumo }}</p>
            <p>O reajuste anual segue o índice definido na cláusula sétima, aplicado sobre o valor mensal vigente.</p>
            <p>A rescisão antecipada exige aviso prévio de sessenta dias.</p>
          </div>
        </ui-card>
      </smz-gallery-case>
      <smz-gallery-case label="altura fixa · rodapé no fim">
        <ui-card class="h-64 w-full" header="Indicador" subheader="Mês atual">
          128 chamados
          <ng-template smzTemplate="footer"><span class="text-ui-fg-muted">Atualizado às 08h00</span></ng-template>
        </ui-card>
      </smz-gallery-case>
      <smz-gallery-case label="lista de campos">
        <ui-card class="w-full" header="Resumo">
          <div class="flex flex-col gap-2">
            @for (campo of campos; track campo.rotulo) {
              <div class="flex items-center justify-between gap-2">
                <span class="text-ui-fg-muted">{{ campo.rotulo }}</span>
                <span>{{ campo.valor }}</span>
              </div>
            }
          </div>
        </ui-card>
      </smz-gallery-case>
    </smz-gallery-section>
    }
  `,
})
export class CardGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  /** Definição vazia: o escopo só fixa o modo, com os valores do tema do app. */
  protected readonly scopeTheme: SmzThemeDefinition = {};

  protected readonly resumo = 'Manutenção preventiva dos equipamentos da linha 2, com visitas mensais.';

  protected readonly campos: { rotulo: string; valor: string }[] = [
    { rotulo: 'Fornecedor', valor: 'Metalúrgica Aurora' },
    { rotulo: 'Valor mensal', valor: 'R$ 12.400,00' },
    { rotulo: 'Início', valor: '01/01/2024' },
    { rotulo: 'Término', valor: '31/12/2025' },
  ];
}
