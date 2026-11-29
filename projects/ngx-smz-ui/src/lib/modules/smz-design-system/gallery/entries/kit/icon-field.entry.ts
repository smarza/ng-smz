import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  SmzIconFieldComponent,
  SmzInputGroupAddonComponent,
  SmzInputGroupComponent,
  SmzInputIconComponent,
  SmzInputSize,
  SmzInputTextDirective,
} from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/** Galeria: campo com ícone (`ui-icon-field` + `ui-input-icon`) e grupo de input (`ui-input-group` + `ui-input-group-addon`). */
@Component({
  selector: 'smz-gallery-icon-field-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    SmzIconFieldComponent,
    SmzInputIconComponent,
    SmzInputGroupComponent,
    SmzInputGroupAddonComponent,
    SmzInputTextDirective,
    SmzGalleryCaseComponent,
    SmzGallerySectionComponent,
  ],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Campo com ícone · estados" [columns]="4">
      <smz-gallery-case label="padrão">
        <ui-icon-field class="w-full"><ui-input-icon styleClass="fa-solid fa-magnifying-glass" /><input smzInputText type="text" aria-label="Pesquisar" /></ui-icon-field>
      </smz-gallery-case>
      <smz-gallery-case label="placeholder">
        <ui-icon-field class="w-full"><ui-input-icon styleClass="fa-solid fa-magnifying-glass" /><input smzInputText type="text" placeholder="Pesquisar" aria-label="Pesquisar" /></ui-icon-field>
      </smz-gallery-case>
      <smz-gallery-case label="preenchido">
        <ui-icon-field class="w-full"><ui-input-icon styleClass="fa-solid fa-magnifying-glass" /><input smzInputText type="text" value="Contrato 2024" aria-label="Pesquisar" /></ui-icon-field>
      </smz-gallery-case>
      <smz-gallery-case label="hover" force="hover">
        <ui-icon-field class="w-full"><ui-input-icon styleClass="fa-solid fa-magnifying-glass" /><input smzInputText type="text" value="Contrato 2024" aria-label="Pesquisar" /></ui-icon-field>
      </smz-gallery-case>
      <smz-gallery-case label="foco" force="focus">
        <ui-icon-field class="w-full"><ui-input-icon styleClass="fa-solid fa-magnifying-glass" /><input smzInputText type="text" value="Contrato 2024" aria-label="Pesquisar" /></ui-icon-field>
      </smz-gallery-case>
      <smz-gallery-case label="foco · vazio" force="focus">
        <ui-icon-field class="w-full"><ui-input-icon styleClass="fa-solid fa-magnifying-glass" /><input smzInputText type="text" placeholder="Pesquisar" aria-label="Pesquisar" /></ui-icon-field>
      </smz-gallery-case>
      <smz-gallery-case label="somente leitura">
        <ui-icon-field class="w-full"><ui-input-icon styleClass="fa-solid fa-magnifying-glass" /><input smzInputText type="text" value="Contrato 2024" readonly aria-label="Pesquisar" /></ui-icon-field>
      </smz-gallery-case>
      <smz-gallery-case label="inválido">
        <ui-icon-field class="w-full"><ui-input-icon styleClass="fa-solid fa-magnifying-glass" /><input smzInputText type="text" value="Contrato 2024" invalid aria-label="Pesquisar" /></ui-icon-field>
      </smz-gallery-case>
      <smz-gallery-case label="inválido · foco" force="focus">
        <ui-icon-field class="w-full"><ui-input-icon styleClass="fa-solid fa-magnifying-glass" /><input smzInputText type="text" value="Contrato 2024" invalid aria-label="Pesquisar" /></ui-icon-field>
      </smz-gallery-case>
      <smz-gallery-case label="desabilitado">
        <ui-icon-field class="w-full"><ui-input-icon styleClass="fa-solid fa-magnifying-glass" /><input smzInputText type="text" placeholder="Pesquisar" disabled aria-label="Pesquisar" /></ui-icon-field>
      </smz-gallery-case>
      <smz-gallery-case label="desabilitado · preenchido">
        <ui-icon-field class="w-full"><ui-input-icon styleClass="fa-solid fa-magnifying-glass" /><input smzInputText type="text" value="Contrato 2024" disabled aria-label="Pesquisar" /></ui-icon-field>
      </smz-gallery-case>
      <smz-gallery-case label="ícone projetado (sem styleClass)">
        <ui-icon-field class="w-full"><ui-input-icon><i class="fa-solid fa-envelope" aria-hidden="true"></i></ui-input-icon><input smzInputText type="text" placeholder="E-mail" aria-label="E-mail" /></ui-icon-field>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Campo com ícone · tamanhos do input" [columns]="3">
      @for (size of sizes; track size) {
        <smz-gallery-case [label]="size">
          <ui-icon-field class="w-full"><ui-input-icon styleClass="fa-solid fa-magnifying-glass" /><input smzInputText type="text" value="Contrato 2024" aria-label="Pesquisar" [size]="size" /></ui-icon-field>
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Grupo de input" [columns]="4">
      <smz-gallery-case label="complemento à esquerda">
        <ui-input-group class="w-full"><ui-input-group-addon>R$</ui-input-group-addon><input smzInputText type="text" value="1.250,00" aria-label="Valor" /></ui-input-group>
      </smz-gallery-case>
      <smz-gallery-case label="complemento à direita">
        <ui-input-group class="w-full"><input smzInputText type="text" value="75" aria-label="Peso" /><ui-input-group-addon>kg</ui-input-group-addon></ui-input-group>
      </smz-gallery-case>
      <smz-gallery-case label="dois complementos">
        <ui-input-group class="w-full"><ui-input-group-addon>R$</ui-input-group-addon><input smzInputText type="text" value="1.250" aria-label="Valor" /><ui-input-group-addon>,00</ui-input-group-addon></ui-input-group>
      </smz-gallery-case>
      <smz-gallery-case label="complemento com ícone">
        <ui-input-group class="w-full"><ui-input-group-addon><i class="fa-solid fa-user" aria-hidden="true"></i></ui-input-group-addon><input smzInputText type="text" placeholder="Usuário" aria-label="Usuário" /></ui-input-group>
      </smz-gallery-case>
      <smz-gallery-case label="hover" force="hover">
        <ui-input-group class="w-full"><ui-input-group-addon>R$</ui-input-group-addon><input smzInputText type="text" value="1.250,00" aria-label="Valor" /></ui-input-group>
      </smz-gallery-case>
      <smz-gallery-case label="foco" force="focus">
        <ui-input-group class="w-full"><ui-input-group-addon>R$</ui-input-group-addon><input smzInputText type="text" value="1.250,00" aria-label="Valor" /></ui-input-group>
      </smz-gallery-case>
      <smz-gallery-case label="inválido">
        <ui-input-group class="w-full"><ui-input-group-addon>R$</ui-input-group-addon><input smzInputText type="text" value="1.250,00" invalid aria-label="Valor" /></ui-input-group>
      </smz-gallery-case>
      <smz-gallery-case label="desabilitado">
        <ui-input-group class="w-full"><ui-input-group-addon>R$</ui-input-group-addon><input smzInputText type="text" value="1.250,00" disabled aria-label="Valor" /></ui-input-group>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class IconFieldGalleryEntryComponent {
  protected readonly sizes: SmzInputSize[] = ['sm', 'md', 'lg'];
}
