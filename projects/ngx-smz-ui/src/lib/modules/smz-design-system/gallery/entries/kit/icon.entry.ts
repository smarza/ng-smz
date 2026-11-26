import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzIconComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface IconSample {
  label: string;
  name: string;
}

interface IconTone {
  label: string;
  classes: string;
}

/** Galeria: ícone por classe de fonte. Tamanho e cor são herdados do texto do hospedeiro. */
@Component({
  selector: 'smz-gallery-icon-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzIconComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Font Awesome (sólido e regular)" [columns]="6">
      @for (icon of fontAwesome; track icon.name) {
        <smz-gallery-case [label]="icon.label">
          <ui-icon class="text-ui-fg" [name]="icon.name" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="PrimeIcons" [columns]="6">
      @for (icon of primeIcons; track icon.name) {
        <smz-gallery-case [label]="icon.label">
          <ui-icon class="text-ui-fg" [name]="icon.name" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Tamanho herdado do texto" [columns]="5">
      @for (size of sizes; track size.label) {
        <smz-gallery-case [label]="size.label">
          <ui-icon name="fa-solid fa-gear" [class]="size.classes" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Cor herdada do texto" [columns]="6">
      @for (tone of tones; track tone.label) {
        <smz-gallery-case [label]="tone.label">
          <ui-icon name="fa-solid fa-circle-check" [class]="tone.classes" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Composição" [columns]="3">
      <smz-gallery-case label="ao lado de texto">
        <span class="inline-flex items-center gap-2 text-ui-md text-ui-fg">
          <ui-icon name="fa-solid fa-calendar-days" />
          Vencimento em 15/03/2025
        </span>
      </smz-gallery-case>
      <smz-gallery-case label="largura fixa (fa-fw) em lista">
        <div class="flex flex-col gap-2 text-ui-md text-ui-fg">
          <span class="inline-flex items-center gap-2"><ui-icon name="fa-solid fa-fw fa-house" />Início</span>
          <span class="inline-flex items-center gap-2"><ui-icon name="fa-solid fa-fw fa-users" />Clientes</span>
          <span class="inline-flex items-center gap-2"><ui-icon name="fa-solid fa-fw fa-file-invoice" />Faturas</span>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="classe inexistente (sem glifo)">
        <ui-icon class="text-ui-fg" name="fa-solid fa-icone-inexistente" />
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class IconGalleryEntryComponent {
  protected readonly fontAwesome: IconSample[] = [
    { label: 'check', name: 'fa-solid fa-check' },
    { label: 'xmark', name: 'fa-solid fa-xmark' },
    { label: 'plus', name: 'fa-solid fa-plus' },
    { label: 'trash', name: 'fa-solid fa-trash' },
    { label: 'pen', name: 'fa-solid fa-pen' },
    { label: 'magnifying-glass', name: 'fa-solid fa-magnifying-glass' },
    { label: 'bell', name: 'fa-solid fa-bell' },
    { label: 'user', name: 'fa-solid fa-user' },
    { label: 'gear', name: 'fa-solid fa-gear' },
    { label: 'triangle-exclamation', name: 'fa-solid fa-triangle-exclamation' },
    { label: 'bell (regular)', name: 'fa-regular fa-bell' },
    { label: 'user (regular)', name: 'fa-regular fa-user' },
  ];

  protected readonly primeIcons: IconSample[] = [
    { label: 'pi-check', name: 'pi pi-check' },
    { label: 'pi-times', name: 'pi pi-times' },
    { label: 'pi-plus', name: 'pi pi-plus' },
    { label: 'pi-trash', name: 'pi pi-trash' },
    { label: 'pi-search', name: 'pi pi-search' },
    { label: 'pi-cog', name: 'pi pi-cog' },
  ];

  protected readonly sizes: IconTone[] = [
    { label: 'text-ui-xs', classes: 'text-ui-xs text-ui-fg' },
    { label: 'text-ui-sm', classes: 'text-ui-sm text-ui-fg' },
    { label: 'text-ui-md', classes: 'text-ui-md text-ui-fg' },
    { label: 'text-ui-lg', classes: 'text-ui-lg text-ui-fg' },
    { label: 'text-ui-xl', classes: 'text-ui-xl text-ui-fg' },
  ];

  protected readonly tones: IconTone[] = [
    { label: 'fg', classes: 'text-ui-lg text-ui-fg' },
    { label: 'fg-muted', classes: 'text-ui-lg text-ui-fg-muted' },
    { label: 'primary', classes: 'text-ui-lg text-ui-primary' },
    { label: 'success', classes: 'text-ui-lg text-ui-success' },
    { label: 'warning', classes: 'text-ui-lg text-ui-warning' },
    { label: 'danger', classes: 'text-ui-lg text-ui-danger' },
  ];
}
