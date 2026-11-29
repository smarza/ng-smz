import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { SmzSelectComponent, SmzSelectItem } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

function dirtyInvalidControl(): FormControl<string | null> {
  const control = new FormControl<string | null>(null, Validators.required);
  control.markAsDirty();
  return control;
}

/** Galeria: select fechado em todos os estados e, nas cenas, o painel aberto (com e sem filtro). */
@Component({
  selector: 'smz-gallery-select-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, ReactiveFormsModule, SmzSelectComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('open') {
        <smz-gallery-section label="Painel aberto" [columns]="2">
          <smz-gallery-case label="opção selecionada, opção desabilitada">
            <ui-select
              class="w-64"
              data-smz-auto-click
              (click)="clickInner($event, 'button')"
              [options]="cidades"
              optionLabel="label"
              optionValue="value"
              optionDisabled="disabled"
              [ngModel]="'sp'"
            />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('open-filter') {
        <smz-gallery-section label="Painel aberto com filtro" [columns]="2">
          <smz-gallery-case label="filtro, opção selecionada">
            <ui-select
              class="w-64"
              data-smz-auto-click
              (click)="clickInner($event, 'button')"
              [options]="cidades"
              optionLabel="label"
              optionValue="value"
              optionDisabled="disabled"
              filter
              filterPlaceholder="Buscar cidade"
              [ngModel]="'sp'"
            />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('open-active') {
        <smz-gallery-section label="Painel aberto sem valor" [columns]="2">
          <smz-gallery-case label="primeira opção ativa">
            <ui-select
              class="w-64"
              data-smz-auto-click
              (click)="clickInner($event, 'button')"
              [options]="cidades"
              optionLabel="label"
              optionValue="value"
              optionDisabled="disabled"
              [ngModel]="null"
            />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('open-empty') {
        <smz-gallery-section label="Painel aberto sem opções" [columns]="2">
          <smz-gallery-case label="lista vazia">
            <ui-select class="w-64" data-smz-auto-click (click)="clickInner($event, 'button')" [options]="[]" placeholder="Nenhuma opção" [ngModel]="null" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('clear-hover') {
        <smz-gallery-section label="Botão de limpar" [columns]="4">
          <smz-gallery-case label="limpar · hover" force="hover" target="[data-smz-part=clear]">
            <ui-select class="w-full" [options]="cidades" optionLabel="label" optionValue="value" showClear [ngModel]="'sp'" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('invalid') {
        <smz-gallery-section label="Controle inválido e sujo" [columns]="4">
          <smz-gallery-case label="inválido">
            <ui-select class="w-full" [options]="cidades" optionLabel="label" optionValue="value" placeholder="Obrigatório" [formControl]="invalid" />
          </smz-gallery-case>
          <smz-gallery-case label="inválido · foco" force="focus">
            <ui-select class="w-full" [options]="cidades" optionLabel="label" optionValue="value" placeholder="Obrigatório" [formControl]="invalidFocus" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
        <smz-gallery-section label="Estados" [columns]="4">
          <smz-gallery-case label="padrão (vazio)">
            <ui-select class="w-full" [options]="cidades" optionLabel="label" optionValue="value" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="placeholder">
            <ui-select class="w-full" [options]="cidades" optionLabel="label" optionValue="value" placeholder="Selecione a cidade" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="com valor">
            <ui-select class="w-full" [options]="cidades" optionLabel="label" optionValue="value" placeholder="Selecione a cidade" [ngModel]="'sp'" />
          </smz-gallery-case>
          <smz-gallery-case label="com valor · limpar">
            <ui-select class="w-full" [options]="cidades" optionLabel="label" optionValue="value" showClear [ngModel]="'sp'" />
          </smz-gallery-case>
          <smz-gallery-case label="hover" force="hover">
            <ui-select class="w-full" [options]="cidades" optionLabel="label" optionValue="value" placeholder="Selecione a cidade" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="foco" force="focus">
            <ui-select class="w-full" [options]="cidades" optionLabel="label" optionValue="value" placeholder="Selecione a cidade" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="desabilitado · placeholder">
            <ui-select class="w-full" [options]="cidades" optionLabel="label" optionValue="value" placeholder="Selecione a cidade" disabled [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="desabilitado · com valor">
            <ui-select class="w-full" [options]="cidades" optionLabel="label" optionValue="value" disabled [ngModel]="'sp'" />
          </smz-gallery-case>
          <smz-gallery-case label="texto longo (truncado)">
            <ui-select class="w-40" [options]="cidades" optionLabel="label" optionValue="value" [ngModel]="'sjrp'" />
          </smz-gallery-case>
          <smz-gallery-case label="sem opções">
            <ui-select class="w-full" [options]="[]" placeholder="Nenhuma opção" [ngModel]="null" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
    }
  `,
})
export class SelectGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly invalid = dirtyInvalidControl();
  protected readonly invalidFocus = dirtyInvalidControl();

  protected readonly cidades: SmzSelectItem<string>[] = [
    { label: 'Belo Horizonte', value: 'bh' },
    { label: 'Curitiba', value: 'cwb' },
    { label: 'Rio de Janeiro', value: 'rj' },
    { label: 'São Paulo', value: 'sp' },
    { label: 'Salvador (indisponível)', value: 'ssa', disabled: true },
    { label: 'São José do Rio Preto e região metropolitana', value: 'sjrp' },
  ];

  /** Repassa o clique automático da cena (feito no hospedeiro) ao gatilho interno do componente. */
  protected clickInner(event: Event, selector: string): void {
    const host = event.currentTarget as HTMLElement;
    if (event.target === host) host.querySelector<HTMLElement>(selector)?.click();
  }
}
