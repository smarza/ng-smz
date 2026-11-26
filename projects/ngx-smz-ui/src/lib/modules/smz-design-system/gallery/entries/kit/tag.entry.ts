import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzLegacySeverity, SmzSeverity, SmzTagComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/** Galeria: tag em todas as severidades, com e sem ícone, reta e arredondada. */
@Component({
  selector: 'smz-gallery-tag-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzTagComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Severidades" [columns]="5">
      @for (severity of severities; track severity) {
        <smz-gallery-case [label]="severity">
          <ui-tag value="Aprovado" [severity]="severity" />
        </smz-gallery-case>
      }
      @for (severity of severities; track severity) {
        <smz-gallery-case [label]="severity + ' · ícone'">
          <ui-tag value="Aprovado" icon="fa-solid fa-check" [severity]="severity" />
        </smz-gallery-case>
      }
      @for (severity of severities; track severity) {
        <smz-gallery-case [label]="severity + ' · arredondada'">
          <ui-tag value="Aprovado" [rounded]="true" [severity]="severity" />
        </smz-gallery-case>
      }
      @for (severity of severities; track severity) {
        <smz-gallery-case [label]="severity + ' · arredondada com ícone'">
          <ui-tag value="Aprovado" icon="fa-solid fa-check" [rounded]="true" [severity]="severity" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Severidades do vocabulário antigo (apelidos)" [columns]="5">
      @for (severity of legacySeverities; track severity) {
        <smz-gallery-case [label]="severity">
          <ui-tag value="Aprovado" [severity]="severity" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Conteúdo" [columns]="6">
      <smz-gallery-case label="texto curto"><ui-tag value="Ok" severity="success" /></smz-gallery-case>
      <smz-gallery-case label="texto longo"><ui-tag value="Aguardando aprovação do gestor" severity="warning" /></smz-gallery-case>
      <smz-gallery-case label="número"><ui-tag [value]="128" severity="secondary" /></smz-gallery-case>
      <smz-gallery-case label="conteúdo projetado"><ui-tag severity="danger">Cancelado</ui-tag></smz-gallery-case>
      <smz-gallery-case label="só ícone"><ui-tag icon="fa-solid fa-star" severity="warning" /></smz-gallery-case>
      <smz-gallery-case label="só ícone · arredondada"><ui-tag icon="fa-solid fa-star" severity="warning" [rounded]="true" /></smz-gallery-case>
      <smz-gallery-case label="severidade nula (padrão)"><ui-tag value="Aprovado" [severity]="null" /></smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class TagGalleryEntryComponent {
  protected readonly severities: SmzSeverity[] = ['primary', 'secondary', 'success', 'warning', 'danger'];
  protected readonly legacySeverities: SmzLegacySeverity[] = ['info', 'warn', 'error', 'help', 'contrast'];
}
