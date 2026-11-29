import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { SmzAutoCompleteComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

const PAISES: readonly string[] = ['Brasil', 'Argentina', 'Chile', 'Colômbia', 'Paraguai', 'Uruguai'];

/** Galeria: auto-complete fechado em todos os estados e, na cena `open`, o painel de sugestões. */
@Component({
  selector: 'smz-gallery-auto-complete-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, ReactiveFormsModule, SmzAutoCompleteComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('open') {
        <smz-gallery-section label="Painel de sugestões aberto" [columns]="2">
          <smz-gallery-case label="sugestões, primeira ativa">
            <ui-auto-complete
              class="w-64"
              dropdown
              data-smz-auto-click
              (click)="clickInner($event, 'button')"
              [suggestions]="sugestoes()"
              (completeMethod)="buscar()"
              [ngModel]="'Brasil'"
            />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('open-empty') {
        <smz-gallery-section label="Painel de sugestões sem resultado" [columns]="2">
          <smz-gallery-case label="mensagem de lista vazia">
            <ui-auto-complete
              class="w-64"
              dropdown
              data-smz-auto-click
              (click)="clickInner($event, 'button')"
              emptyMessage="Nenhum país encontrado"
              [suggestions]="semResultado()"
              (completeMethod)="buscarSemResultado()"
              [ngModel]="'Peru'"
            />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
        <smz-gallery-section label="Estados" [columns]="4">
          <smz-gallery-case label="padrão (vazio)">
            <ui-auto-complete class="w-full" [suggestions]="paises" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="placeholder">
            <ui-auto-complete class="w-full" [suggestions]="paises" placeholder="Digite o país" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="com valor">
            <ui-auto-complete class="w-full" [suggestions]="paises" [ngModel]="'Brasil'" />
          </smz-gallery-case>
          <smz-gallery-case label="hover" force="hover">
            <ui-auto-complete class="w-full" [suggestions]="paises" placeholder="Digite o país" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="foco" force="focus">
            <ui-auto-complete class="w-full" [suggestions]="paises" placeholder="Digite o país" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="desabilitado · placeholder">
            <ui-auto-complete class="w-full" [suggestions]="paises" placeholder="Digite o país" disabled [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="desabilitado · com valor">
            <ui-auto-complete class="w-full" [suggestions]="paises" disabled [ngModel]="'Brasil'" />
          </smz-gallery-case>
          <smz-gallery-case label="inválido (obrigatório, alterado)">
            <ui-auto-complete class="w-full" [suggestions]="paises" placeholder="Digite o país" [formControl]="invalido" />
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Botão de sugestões e limpar" [columns]="4">
          <smz-gallery-case label="dropdown">
            <ui-auto-complete class="w-full" dropdown [suggestions]="paises" placeholder="Digite o país" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="dropdown · hover no botão" force="hover" target="button">
            <ui-auto-complete class="w-full" dropdown [suggestions]="paises" placeholder="Digite o país" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="dropdown · desabilitado">
            <ui-auto-complete class="w-full" dropdown disabled [suggestions]="paises" [ngModel]="'Brasil'" />
          </smz-gallery-case>
          <smz-gallery-case label="limpar">
            <ui-auto-complete class="w-full" showClear [suggestions]="paises" [ngModel]="'Brasil'" />
          </smz-gallery-case>
          <smz-gallery-case label="limpar · hover no botão" force="hover" target="button">
            <ui-auto-complete class="w-full" showClear [suggestions]="paises" [ngModel]="'Brasil'" />
          </smz-gallery-case>
          <smz-gallery-case label="dropdown + limpar">
            <ui-auto-complete class="w-full" dropdown showClear [suggestions]="paises" [ngModel]="'Brasil'" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
    }
  `,
})
export class AutoCompleteGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  protected readonly paises = PAISES;
  protected readonly sugestoes = signal<readonly string[]>([]);
  protected readonly semResultado = signal<readonly string[]>(PAISES);
  protected readonly invalido = new FormControl<string | null>(null, Validators.required);

  constructor() {
    this.invalido.markAsDirty();
  }

  /** O painel só abre quando o consumidor entrega uma nova lista depois de `completeMethod`. */
  protected buscar(): void {
    this.sugestoes.set([...PAISES]);
  }

  /** Entrega uma lista nova e vazia: com `emptyMessage` o painel abre mostrando a mensagem. */
  protected buscarSemResultado(): void {
    this.semResultado.set([]);
  }

  /** Repassa o clique automático da cena (feito no hospedeiro) ao gatilho interno do componente. */
  protected clickInner(event: Event, selector: string): void {
    const host = event.currentTarget as HTMLElement;
    if (event.target === host) host.querySelector<HTMLElement>(selector)?.click();
  }
}
