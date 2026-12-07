import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SmzSelectButtonComponent, SmzTemplateDirective } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

interface PeriodOption {
  label: string;
  value: string;
  blocked: boolean;
}

interface FolderOption {
  label: string;
  value: string;
  icon: string;
  count: number;
}

interface ViewOption {
  label: string;
  value: string;
  icon: string;
}

/**
 * Galeria: grupo de botões de seleção única e múltipla, em todos os tamanhos e estados.
 * Cena `item-template`: opção desenhada pelo template de item (`#item` ou `smzTemplate="item"`), como o seletor de pasta
 * do painel de notificações.
 */
@Component({
  selector: 'smz-gallery-select-button-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, SmzSelectButtonComponent, SmzTemplateDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @if (scene() === 'item-template') {
      <smz-gallery-section label="Template de item" [columns]="3">
        <smz-gallery-case label="#item: ícone e contador">
          <ui-select-button [options]="folders" [formControl]="folder">
            <ng-template #item let-option><i [class]="option.icon" aria-hidden="true"></i><span>({{ option.count }})</span></ng-template>
          </ui-select-button>
        </smz-gallery-case>
        <smz-gallery-case label="smzTemplate=&quot;item&quot;: rótulo e contador">
          <ui-select-button [options]="folders" [formControl]="folder">
            <ng-template smzTemplate="item" let-option><span>{{ option.label }}</span><span>({{ option.count }})</span></ng-template>
          </ui-select-button>
        </smz-gallery-case>
        <smz-gallery-case label="#item · hover" force="hover" target="button:nth-child(2)">
          <ui-select-button [options]="folders" [formControl]="folder">
            <ng-template #item let-option><i [class]="option.icon" aria-hidden="true"></i><span>({{ option.count }})</span></ng-template>
          </ui-select-button>
        </smz-gallery-case>
      </smz-gallery-section>
    } @else {
    <smz-gallery-section label="Seleção única · estados" [columns]="3">
      <smz-gallery-case label="nenhum selecionado"><ui-select-button [options]="periods" [formControl]="empty" /></smz-gallery-case>
      <smz-gallery-case label="um selecionado"><ui-select-button [options]="periods" [formControl]="single" /></smz-gallery-case>
      <smz-gallery-case label="hover · não selecionado" force="hover" target="button:nth-child(2)"><ui-select-button [options]="periods" [formControl]="single" /></smz-gallery-case>
      <smz-gallery-case label="hover · selecionado" force="hover" target="button:nth-child(1)"><ui-select-button [options]="periods" [formControl]="single" /></smz-gallery-case>
      <smz-gallery-case label="foco · não selecionado" force="focus-visible" target="button:nth-child(2)"><ui-select-button [options]="periods" [formControl]="single" /></smz-gallery-case>
      <smz-gallery-case label="foco · selecionado" force="focus-visible" target="button:nth-child(1)"><ui-select-button [options]="periods" [formControl]="single" /></smz-gallery-case>
      <smz-gallery-case label="desabilitado · nenhum selecionado"><ui-select-button [options]="periods" [formControl]="disabledEmpty" /></smz-gallery-case>
      <smz-gallery-case label="desabilitado · um selecionado"><ui-select-button [options]="periods" [formControl]="disabledSingle" /></smz-gallery-case>
      <smz-gallery-case label="entrada disabled (sem formulário)"><ui-select-button disabled [options]="periods" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Opções" [columns]="3">
      <smz-gallery-case label="objetos label/value"><ui-select-button [options]="periodOptions" [formControl]="single" /></smz-gallery-case>
      <smz-gallery-case label="optionLabel/optionValue explícitos"><ui-select-button optionLabel="label" optionValue="value" [options]="periodOptions" [formControl]="single" /></smz-gallery-case>
      <smz-gallery-case label="opção desabilitada (optionDisabled)"><ui-select-button optionDisabled="blocked" [options]="periodOptions" [formControl]="single" /></smz-gallery-case>
      <smz-gallery-case label="opção desabilitada · selecionada"><ui-select-button optionDisabled="blocked" [options]="periodOptions" [formControl]="blockedSelected" /></smz-gallery-case>
      <smz-gallery-case label="com ícone"><ui-select-button [options]="views" [formControl]="view" /></smz-gallery-case>
      <smz-gallery-case label="com ícone · hover" force="hover" target="button:nth-child(2)"><ui-select-button [options]="views" [formControl]="view" /></smz-gallery-case>
      <smz-gallery-case label="duas opções"><ui-select-button [options]="binary" [formControl]="yes" /></smz-gallery-case>
      <smz-gallery-case label="sem opções"><ui-select-button [options]="noOptions" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Seleção múltipla" [columns]="3">
      <smz-gallery-case label="nenhum selecionado"><ui-select-button multiple [options]="periods" [formControl]="multipleEmpty" /></smz-gallery-case>
      <smz-gallery-case label="dois selecionados"><ui-select-button multiple [options]="periods" [formControl]="multipleSome" /></smz-gallery-case>
      <smz-gallery-case label="todos selecionados"><ui-select-button multiple [options]="periods" [formControl]="multipleAll" /></smz-gallery-case>
      <smz-gallery-case label="hover · não selecionado" force="hover" target="button:nth-child(2)"><ui-select-button multiple [options]="periods" [formControl]="multipleSome" /></smz-gallery-case>
      <smz-gallery-case label="foco" force="focus-visible" target="button:nth-child(2)"><ui-select-button multiple [options]="periods" [formControl]="multipleSome" /></smz-gallery-case>
      <smz-gallery-case label="desabilitado"><ui-select-button multiple [options]="periods" [formControl]="disabledMultiple" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Tamanhos" [columns]="3">
      <smz-gallery-case label="small"><ui-select-button size="small" [options]="periods" [formControl]="single" /></smz-gallery-case>
      <smz-gallery-case label="padrão"><ui-select-button [options]="periods" [formControl]="single" /></smz-gallery-case>
      <smz-gallery-case label="large"><ui-select-button size="large" [options]="periods" [formControl]="single" /></smz-gallery-case>
      <smz-gallery-case label="small · com ícone"><ui-select-button size="small" [options]="views" [formControl]="view" /></smz-gallery-case>
      <smz-gallery-case label="padrão · com ícone"><ui-select-button [options]="views" [formControl]="view" /></smz-gallery-case>
      <smz-gallery-case label="large · com ícone"><ui-select-button size="large" [options]="views" [formControl]="view" /></smz-gallery-case>
      <smz-gallery-case label="small · desabilitado"><ui-select-button size="small" [options]="periods" [formControl]="disabledSingle" /></smz-gallery-case>
      <smz-gallery-case label="padrão · desabilitado"><ui-select-button [options]="periods" [formControl]="disabledSingle" /></smz-gallery-case>
      <smz-gallery-case label="large · desabilitado"><ui-select-button size="large" [options]="periods" [formControl]="disabledSingle" /></smz-gallery-case>
    </smz-gallery-section>
    }
  `,
})
export class SelectButtonGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly folders: FolderOption[] = [
    { label: 'Caixa de Entrada', value: 'inbox', icon: 'fa-solid fa-inbox', count: 4 },
    { label: 'Arquivados', value: 'archived', icon: 'fa-solid fa-box-archive', count: 12 },
  ];
  protected readonly folder = new FormControl<string | null>('inbox');
  protected readonly periods: string[] = ['Dia', 'Semana', 'Mês'];
  protected readonly binary: string[] = ['Sim', 'Não'];
  protected readonly noOptions: string[] = [];
  protected readonly periodOptions: PeriodOption[] = [
    { label: 'Dia', value: 'Dia', blocked: false },
    { label: 'Semana', value: 'Semana', blocked: false },
    { label: 'Mês', value: 'Mês', blocked: true },
  ];

  protected readonly views: ViewOption[] = [
    { label: 'Lista', value: 'lista', icon: 'fa-solid fa-list' },
    { label: 'Grade', value: 'grade', icon: 'fa-solid fa-table-cells' },
    { label: 'Mapa', value: 'mapa', icon: 'fa-solid fa-map' },
  ];

  protected readonly empty = new FormControl<string | null>(null);
  protected readonly single = new FormControl<string | null>('Dia');
  protected readonly blockedSelected = new FormControl<string | null>('Mês');
  protected readonly view = new FormControl<string | null>('lista');
  protected readonly yes = new FormControl<string | null>('Sim');
  protected readonly disabledEmpty = new FormControl<string | null>({ value: null, disabled: true });
  protected readonly disabledSingle = new FormControl<string | null>({ value: 'Dia', disabled: true });

  protected readonly multipleEmpty = new FormControl<string[]>([]);
  protected readonly multipleSome = new FormControl<string[]>(['Dia', 'Mês']);
  protected readonly multipleAll = new FormControl<string[]>(['Dia', 'Semana', 'Mês']);
  protected readonly disabledMultiple = new FormControl<string[]>({ value: ['Dia', 'Mês'], disabled: true });
}
