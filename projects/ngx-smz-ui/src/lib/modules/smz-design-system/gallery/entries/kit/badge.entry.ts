import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzBadgeComponent, SmzBadgeDirective, SmzButtonComponent, SmzLegacySeverity, SmzSeverity } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

/** Galeria: badge (componente `ui-badge` e diretiva `smzBadge`) em todas as severidades e conteúdos. */
@Component({
  selector: 'smz-gallery-badge-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzBadgeComponent, SmzBadgeDirective, SmzButtonComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Severidades" [columns]="5">
      @for (severity of severities; track severity) {
        <smz-gallery-case [label]="severity">
          <ui-badge value="8" [severity]="severity" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Severidades do vocabulário antigo (apelidos)" [columns]="5">
      @for (severity of legacySeverities; track severity) {
        <smz-gallery-case [label]="severity">
          <ui-badge value="8" [severity]="severity" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Conteúdo" [columns]="6">
      <smz-gallery-case label="um dígito"><ui-badge [value]="3" /></smz-gallery-case>
      <smz-gallery-case label="dois dígitos"><ui-badge [value]="42" /></smz-gallery-case>
      <smz-gallery-case label="limite"><ui-badge value="99+" /></smz-gallery-case>
      <smz-gallery-case label="texto"><ui-badge value="Novo" severity="success" /></smz-gallery-case>
      <smz-gallery-case label="conteúdo projetado"><ui-badge severity="warning">Beta</ui-badge></smz-gallery-case>
      <smz-gallery-case label="vazio (ponto)"><ui-badge severity="danger" /></smz-gallery-case>
      <smz-gallery-case label="severidade nula (padrão)"><ui-badge value="8" [severity]="null" /></smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Diretiva smzBadge · severidades" [columns]="5">
      @for (severity of severities; track severity) {
        <smz-gallery-case [label]="severity">
          <div class="flex p-3">
            <i class="fa-solid fa-bell text-ui-lg text-ui-fg" smzBadge value="5" [severity]="severity"></i>
          </div>
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Diretiva smzBadge · hospedeiros e conteúdo" [columns]="5">
      <smz-gallery-case label="em ícone · um dígito">
        <div class="flex p-3"><i class="fa-solid fa-envelope text-ui-lg text-ui-fg" smzBadge [value]="2"></i></div>
      </smz-gallery-case>
      <smz-gallery-case label="em ícone · limite">
        <div class="flex p-3"><i class="fa-solid fa-envelope text-ui-lg text-ui-fg" smzBadge value="99+" severity="danger"></i></div>
      </smz-gallery-case>
      <smz-gallery-case label="em botão">
        <div class="flex p-3">
          <span smzBadge value="12" severity="danger">
            <button smzButton type="button" label="Pendências" variant="outlined"></button>
          </span>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="em botão só ícone">
        <div class="flex p-3">
          <span smzBadge value="3" severity="success">
            <button smzButton type="button" icon="fa-solid fa-cart-shopping" variant="text" severity="secondary" aria-label="Carrinho"></button>
          </span>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="valor vazio (sem badge)">
        <div class="flex p-3"><i class="fa-solid fa-bell text-ui-lg text-ui-fg" smzBadge value=""></i></div>
      </smz-gallery-case>
      <smz-gallery-case label="valor nulo (sem badge)">
        <div class="flex p-3"><i class="fa-solid fa-bell text-ui-lg text-ui-fg" smzBadge [value]="null"></i></div>
      </smz-gallery-case>
      <smz-gallery-case label="valor zero">
        <div class="flex p-3"><i class="fa-solid fa-bell text-ui-lg text-ui-fg" smzBadge [value]="0" severity="secondary"></i></div>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class BadgeGalleryEntryComponent {
  protected readonly severities: SmzSeverity[] = ['primary', 'secondary', 'success', 'warning', 'danger'];
  protected readonly legacySeverities: SmzLegacySeverity[] = ['info', 'warn', 'error', 'help', 'contrast'];
}
