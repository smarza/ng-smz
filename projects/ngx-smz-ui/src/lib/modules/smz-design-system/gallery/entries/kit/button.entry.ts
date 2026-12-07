import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

type Severity = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
type Variant = 'solid' | 'outlined' | 'text';

/** Galeria: botão em todas as variantes, severidades, tamanhos e estados. Cenas `icon-only` e `icon-only-rounded`: só ícone, quadrado e arredondado. Cena `raised`: variante elevada. */
@Component({
  selector: 'smz-gallery-button-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @if (scene() === 'icon-only') {
      <smz-gallery-section label="Só ícone, por tamanho" [columns]="3">
        <smz-gallery-case label="sm"><button smzButton type="button" icon="fa-solid fa-plus" size="sm" aria-label="Adicionar"></button></smz-gallery-case>
        <smz-gallery-case label="md"><button smzButton type="button" icon="fa-solid fa-plus" size="md" aria-label="Adicionar"></button></smz-gallery-case>
        <smz-gallery-case label="lg"><button smzButton type="button" icon="fa-solid fa-plus" size="lg" aria-label="Adicionar"></button></smz-gallery-case>
      </smz-gallery-section>
    }
    @else if (scene() === 'icon-only-rounded') {
      <smz-gallery-section label="Só ícone, arredondado, por tamanho" [columns]="3">
        <smz-gallery-case label="sm"><button smzButton type="button" icon="fa-solid fa-plus" size="sm" rounded aria-label="Adicionar"></button></smz-gallery-case>
        <smz-gallery-case label="md"><button smzButton type="button" icon="fa-solid fa-plus" size="md" rounded aria-label="Adicionar"></button></smz-gallery-case>
        <smz-gallery-case label="lg"><button smzButton type="button" icon="fa-solid fa-plus" size="lg" rounded aria-label="Adicionar"></button></smz-gallery-case>
      </smz-gallery-section>
    }
    @else if (scene() === 'raised') {
      <smz-gallery-section label="Elevado (raised), por variante" [columns]="3">
        @for (variant of variants; track variant) {
          <smz-gallery-case [label]="variant"><button smzButton type="button" label="Salvar" [variant]="variant" raised></button></smz-gallery-case>
        }
        <smz-gallery-case label="solid · hover" force="hover"><button smzButton type="button" label="Salvar" raised></button></smz-gallery-case>
        <smz-gallery-case label="só ícone"><button smzButton type="button" icon="fa-solid fa-plus" raised aria-label="Adicionar"></button></smz-gallery-case>
        <smz-gallery-case label="styleClass p-button-raised (descartada, sem sombra)"><button smzButton type="button" label="Salvar" severity="secondary" styleClass="p-button-raised"></button></smz-gallery-case>
      </smz-gallery-section>
    }
    @else {
      @for (variant of variants; track variant) {
        <smz-gallery-section [label]="'Variante ' + variant" [columns]="5">
          @for (severity of severities; track severity) {
            <smz-gallery-case [label]="severity">
              <button smzButton type="button" label="Salvar" [variant]="variant" [severity]="severity"></button>
            </smz-gallery-case>
          }
          @for (severity of severities; track severity) {
            <smz-gallery-case [label]="severity + ' · hover'" force="hover">
              <button smzButton type="button" label="Salvar" [variant]="variant" [severity]="severity"></button>
            </smz-gallery-case>
          }
          @for (severity of severities; track severity) {
            <smz-gallery-case [label]="severity + ' · ativo'" force="hover active">
              <button smzButton type="button" label="Salvar" [variant]="variant" [severity]="severity"></button>
            </smz-gallery-case>
          }
          @for (severity of severities; track severity) {
            <smz-gallery-case [label]="severity + ' · foco'" force="focus-visible">
              <button smzButton type="button" label="Salvar" [variant]="variant" [severity]="severity"></button>
            </smz-gallery-case>
          }
          @for (severity of severities; track severity) {
            <smz-gallery-case [label]="severity + ' · desabilitado'">
              <button smzButton type="button" label="Salvar" [variant]="variant" [severity]="severity" disabled></button>
            </smz-gallery-case>
          }
        </smz-gallery-section>
      }

      <smz-gallery-section label="Tamanhos" [columns]="3">
        <smz-gallery-case label="sm"><button smzButton type="button" label="Salvar" size="sm"></button></smz-gallery-case>
        <smz-gallery-case label="md"><button smzButton type="button" label="Salvar" size="md"></button></smz-gallery-case>
        <smz-gallery-case label="lg"><button smzButton type="button" label="Salvar" size="lg"></button></smz-gallery-case>
      </smz-gallery-section>

      <smz-gallery-section label="Ícone, arredondado e carregando" [columns]="6">
        <smz-gallery-case label="ícone à esquerda"><button smzButton type="button" label="Excluir" icon="fa-solid fa-trash"></button></smz-gallery-case>
        <smz-gallery-case label="ícone à direita"><button smzButton type="button" label="Avançar" icon="fa-solid fa-arrow-right" iconPosition="right"></button></smz-gallery-case>
        <smz-gallery-case label="só ícone"><button smzButton type="button" icon="fa-solid fa-plus" aria-label="Adicionar"></button></smz-gallery-case>
        <smz-gallery-case label="só ícone · texto"><button smzButton type="button" icon="fa-solid fa-xmark" variant="text" severity="secondary" aria-label="Fechar"></button></smz-gallery-case>
        <smz-gallery-case label="arredondado"><button smzButton type="button" label="Salvar" rounded></button></smz-gallery-case>
        <smz-gallery-case label="carregando"><button smzButton type="button" label="Salvar" loading></button></smz-gallery-case>
      </smz-gallery-section>
    }
  `,
})
export class ButtonGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly variants: Variant[] = ['solid', 'outlined', 'text'];
  protected readonly severities: Severity[] = ['primary', 'secondary', 'success', 'warning', 'danger'];
}
