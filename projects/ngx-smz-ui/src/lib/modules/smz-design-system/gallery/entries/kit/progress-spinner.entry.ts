import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzProgressSpinnerComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface SpinnerClass {
  label: string;
  classes: string;
}

/** Galeria: spinner em tamanhos (classes do hospedeiro), espessuras de traço e cores herdadas. */
@Component({
  selector: 'smz-gallery-progress-spinner-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzProgressSpinnerComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Tamanhos (classes do hospedeiro)" [columns]="5">
      <smz-gallery-case label="padrão (h-10 w-10)">
        <ui-progress-spinner />
      </smz-gallery-case>
      @for (size of sizes; track size.label) {
        <smz-gallery-case [label]="size.label">
          <ui-progress-spinner [class]="size.classes" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Espessura do traço (strokeWidth)" [columns]="5">
      @for (stroke of strokes; track stroke) {
        <smz-gallery-case [label]="'strokeWidth ' + stroke">
          <ui-progress-spinner class="h-12 w-12" [strokeWidth]="stroke" />
        </smz-gallery-case>
      }
      <smz-gallery-case label="strokeWidth em texto ('6')">
        <ui-progress-spinner class="h-12 w-12" strokeWidth="6" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Cor herdada do texto" [columns]="6">
      <smz-gallery-case label="primary (padrão)">
        <ui-progress-spinner />
      </smz-gallery-case>
      @for (tone of tones; track tone.label) {
        <smz-gallery-case [label]="tone.label">
          <ui-progress-spinner [class]="tone.classes" />
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Composição" [columns]="2">
      <smz-gallery-case label="ao lado de texto">
        <span class="inline-flex items-center gap-2 text-ui-md text-ui-fg">
          <ui-progress-spinner class="h-5 w-5" />
          Carregando pedidos...
        </span>
      </smz-gallery-case>
      <smz-gallery-case label="centralizado em painel">
        <div class="flex h-32 w-full flex-col items-center justify-center gap-3 bg-ui-surface-2">
          <ui-progress-spinner class="h-12 w-12" />
          <span class="text-ui-sm text-ui-fg-muted">Gerando relatório</span>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class ProgressSpinnerGalleryEntryComponent {
  protected readonly sizes: SpinnerClass[] = [
    { label: 'h-4 w-4', classes: 'h-4 w-4' },
    { label: 'h-6 w-6', classes: 'h-6 w-6' },
    { label: 'h-12 w-12', classes: 'h-12 w-12' },
    { label: 'h-20 w-20', classes: 'h-20 w-20' },
  ];

  protected readonly strokes: number[] = [1, 2, 4, 8];

  protected readonly tones: SpinnerClass[] = [
    { label: 'success', classes: 'text-ui-success' },
    { label: 'warning', classes: 'text-ui-warning' },
    { label: 'danger', classes: 'text-ui-danger' },
    { label: 'fg', classes: 'text-ui-fg' },
    { label: 'fg-muted', classes: 'text-ui-fg-muted' },
  ];
}
