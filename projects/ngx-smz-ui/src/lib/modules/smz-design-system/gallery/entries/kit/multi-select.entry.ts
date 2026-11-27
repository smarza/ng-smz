import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { SmzMultiSelectComponent, SmzSelectItem } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

function dirtyInvalidControl(): FormControl<string[]> {
  const control = new FormControl<string[]>([], { nonNullable: true, validators: Validators.required });
  control.markAsDirty();
  return control;
}

/** Galeria: multi-select fechado em todos os estados e, nas cenas, o painel aberto (com e sem filtro). */
@Component({
  selector: 'smz-gallery-multi-select-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, ReactiveFormsModule, SmzMultiSelectComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('open') {
        <smz-gallery-section label="Painel aberto" [columns]="2">
          <smz-gallery-case label="selecionar todos, opções marcadas, opção desabilitada">
            <ui-multi-select
              class="w-72"
              data-smz-auto-click
              (click)="clickInner($event, 'button')"
              [options]="perfis"
              optionLabel="label"
              optionValue="value"
              optionDisabled="disabled"
              [ngModel]="doisPerfis"
            />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('open-filter') {
        <smz-gallery-section label="Painel aberto com filtro" [columns]="2">
          <smz-gallery-case label="filtro, opções marcadas">
            <ui-multi-select
              class="w-72"
              data-smz-auto-click
              (click)="clickInner($event, 'button')"
              [options]="perfis"
              optionLabel="label"
              optionValue="value"
              optionDisabled="disabled"
              filter
              filterPlaceholder="Buscar perfil"
              [ngModel]="doisPerfis"
            />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('open-empty') {
        <smz-gallery-section label="Painel aberto sem opções" [columns]="2">
          <smz-gallery-case label="lista vazia">
            <ui-multi-select class="w-72" data-smz-auto-click (click)="clickInner($event, 'button')" [options]="[]" placeholder="Nenhuma opção" [ngModel]="nenhum" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('clear-hover') {
        <smz-gallery-section label="Botão de limpar" [columns]="4">
          <smz-gallery-case label="limpar · hover" force="hover" target="[data-smz-part=clear]">
            <ui-multi-select class="w-full" [options]="perfis" optionLabel="label" optionValue="value" showClear [ngModel]="doisPerfis" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('invalid') {
        <smz-gallery-section label="Controle inválido e sujo" [columns]="4">
          <smz-gallery-case label="inválido">
            <ui-multi-select class="w-full" [options]="perfis" optionLabel="label" optionValue="value" placeholder="Obrigatório" [formControl]="invalid" />
          </smz-gallery-case>
          <smz-gallery-case label="inválido · foco" force="focus">
            <ui-multi-select class="w-full" [options]="perfis" optionLabel="label" optionValue="value" placeholder="Obrigatório" [formControl]="invalidFocus" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
        <smz-gallery-section label="Estados" [columns]="4">
          <smz-gallery-case label="padrão (vazio)">
            <ui-multi-select class="w-full" [options]="perfis" optionLabel="label" optionValue="value" [ngModel]="nenhum" />
          </smz-gallery-case>
          <smz-gallery-case label="placeholder">
            <ui-multi-select class="w-full" [options]="perfis" optionLabel="label" optionValue="value" placeholder="Selecione os perfis" [ngModel]="nenhum" />
          </smz-gallery-case>
          <smz-gallery-case label="com valor (rótulos)">
            <ui-multi-select class="w-full" [options]="perfis" optionLabel="label" optionValue="value" [ngModel]="doisPerfis" />
          </smz-gallery-case>
          <smz-gallery-case label="com valor (contagem)">
            <ui-multi-select class="w-full" [options]="perfis" optionLabel="label" optionValue="value" [maxSelectedLabels]="2" [ngModel]="quatroPerfis" />
          </smz-gallery-case>
          <smz-gallery-case label="com valor · limpar">
            <ui-multi-select class="w-full" [options]="perfis" optionLabel="label" optionValue="value" showClear [ngModel]="doisPerfis" />
          </smz-gallery-case>
          <smz-gallery-case label="hover" force="hover">
            <ui-multi-select class="w-full" [options]="perfis" optionLabel="label" optionValue="value" placeholder="Selecione os perfis" [ngModel]="nenhum" />
          </smz-gallery-case>
          <smz-gallery-case label="foco" force="focus">
            <ui-multi-select class="w-full" [options]="perfis" optionLabel="label" optionValue="value" placeholder="Selecione os perfis" [ngModel]="nenhum" />
          </smz-gallery-case>
          <smz-gallery-case label="desabilitado · placeholder">
            <ui-multi-select class="w-full" [options]="perfis" optionLabel="label" optionValue="value" placeholder="Selecione os perfis" disabled [ngModel]="nenhum" />
          </smz-gallery-case>
          <smz-gallery-case label="desabilitado · com valor">
            <ui-multi-select class="w-full" [options]="perfis" optionLabel="label" optionValue="value" disabled [ngModel]="doisPerfis" />
          </smz-gallery-case>
          <smz-gallery-case label="rótulos longos (truncado)">
            <ui-multi-select class="w-40" [options]="perfis" optionLabel="label" optionValue="value" [maxSelectedLabels]="4" [ngModel]="quatroPerfis" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
    }
  `,
})
export class MultiSelectGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly invalid = dirtyInvalidControl();
  protected readonly invalidFocus = dirtyInvalidControl();

  protected readonly perfis: SmzSelectItem<string>[] = [
    { label: 'Administrador', value: 'admin' },
    { label: 'Analista', value: 'analista' },
    { label: 'Auditor', value: 'auditor' },
    { label: 'Gestor', value: 'gestor' },
    { label: 'Operador', value: 'operador' },
    { label: 'Visitante (bloqueado)', value: 'visitante', disabled: true },
  ];

  protected readonly nenhum: string[] = [];
  protected readonly doisPerfis: string[] = ['analista', 'gestor'];
  protected readonly quatroPerfis: string[] = ['admin', 'analista', 'auditor', 'gestor'];

  /** Repassa o clique automático da cena (feito no hospedeiro) ao gatilho interno do componente. */
  protected clickInner(event: Event, selector: string): void {
    const host = event.currentTarget as HTMLElement;
    if (event.target === host) host.querySelector<HTMLElement>(selector)?.click();
  }
}
