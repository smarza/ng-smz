import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SmzListboxComponent, SmzSelectItem, SmzTemplateDirective } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/** Galeria: listbox (lista em linha) com os estados de item, modos de seleção, filtro e áreas opcionais. */
@Component({
  selector: 'smz-gallery-listbox-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, SmzListboxComponent, SmzTemplateDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Estados do item (seleção única)" [columns]="4">
      <smz-gallery-case label="padrão (sem seleção)">
        <ui-listbox class="w-full" [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" [ngModel]="null" />
      </smz-gallery-case>
      <smz-gallery-case label="item selecionado, item desabilitado">
        <ui-listbox class="w-full" [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" [ngModel]="'media'" />
      </smz-gallery-case>
      <smz-gallery-case label="hover no item" force="hover" target="li:nth-child(1)">
        <ui-listbox class="w-full" [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" [ngModel]="'media'" />
      </smz-gallery-case>
      <smz-gallery-case label="hover no item selecionado" force="hover" target="li:nth-child(2)">
        <ui-listbox class="w-full" [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" [ngModel]="'media'" />
      </smz-gallery-case>
      <smz-gallery-case label="foco no item" force="focus-visible" target="li:nth-child(1)">
        <ui-listbox class="w-full" [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" [ngModel]="'media'" />
      </smz-gallery-case>
      <smz-gallery-case label="hover no item desabilitado" force="hover" target="li:nth-child(4)">
        <ui-listbox class="w-full" [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" [ngModel]="'media'" />
      </smz-gallery-case>
      <smz-gallery-case label="desabilitado">
        <ui-listbox class="w-full" [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" disabled [ngModel]="'media'" />
      </smz-gallery-case>
      <smz-gallery-case label="somente leitura">
        <ui-listbox class="w-full" [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" readonly [ngModel]="'media'" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Seleção múltipla e caixas de seleção" [columns]="4">
      <smz-gallery-case label="múltipla · itens selecionados">
        <ui-listbox class="w-full" multiple [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" [ngModel]="duas" />
      </smz-gallery-case>
      <smz-gallery-case label="checkbox · itens marcados">
        <ui-listbox class="w-full" multiple checkbox [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" [ngModel]="duas" />
      </smz-gallery-case>
      <smz-gallery-case label="checkbox · hover no item" force="hover" target="li:nth-child(2)">
        <ui-listbox class="w-full" multiple checkbox [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" [ngModel]="duas" />
      </smz-gallery-case>
      <smz-gallery-case label="checkbox · desabilitado">
        <ui-listbox class="w-full" multiple checkbox disabled [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" [ngModel]="duas" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Filtro, vazio, rolagem e áreas opcionais" [columns]="4">
      <smz-gallery-case label="com filtro">
        <ui-listbox class="w-full" filter [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" [ngModel]="'media'" />
      </smz-gallery-case>
      <smz-gallery-case label="com filtro · foco no campo" force="focus" target="input">
        <ui-listbox class="w-full" filter [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" [ngModel]="'media'" />
      </smz-gallery-case>
      <smz-gallery-case label="vazio (mensagem padrão)">
        <ui-listbox class="w-full" [options]="[]" [ngModel]="null" />
      </smz-gallery-case>
      <smz-gallery-case label="vazio (template)">
        <ui-listbox class="w-full" [options]="[]" [ngModel]="null">
          <ng-template smzTemplate="empty"><span class="flex px-3 py-2 text-ui-fg-muted">Nenhuma prioridade cadastrada</span></ng-template>
        </ui-listbox>
      </smz-gallery-case>
      <smz-gallery-case label="altura limitada (rolagem)">
        <ui-listbox class="w-full" [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" [listStyle]="listaCurta" [ngModel]="'alta'" />
      </smz-gallery-case>
      <smz-gallery-case label="cabeçalho e rodapé">
        <ui-listbox class="w-full" [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" [ngModel]="'media'">
          <ng-template smzTemplate="header"><span>Prioridade do chamado</span></ng-template>
          <ng-template smzTemplate="footer"><span>4 opções</span></ng-template>
        </ui-listbox>
      </smz-gallery-case>
      <smz-gallery-case label="template de item">
        <ui-listbox class="w-full" [options]="prioridades" optionLabel="label" optionValue="value" optionDisabled="disabled" [ngModel]="'media'">
          <ng-template smzTemplate="item" let-item>
            <span class="flex min-w-0 flex-1 items-center justify-between gap-2">
              <span class="truncate">{{ item.label }}</span>
              <span>{{ item.title }}</span>
            </span>
          </ng-template>
        </ui-listbox>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class ListboxGalleryEntryComponent {
  protected readonly prioridades: SmzSelectItem<string>[] = [
    { label: 'Baixa', value: 'baixa', title: '5 dias' },
    { label: 'Média', value: 'media', title: '2 dias' },
    { label: 'Alta', value: 'alta', title: '8 horas' },
    { label: 'Crítica (indisponível)', value: 'critica', title: '1 hora', disabled: true },
  ];

  protected readonly duas: string[] = ['baixa', 'alta'];
  protected readonly listaCurta: Record<string, string> = { 'max-height': '6rem' };
}
