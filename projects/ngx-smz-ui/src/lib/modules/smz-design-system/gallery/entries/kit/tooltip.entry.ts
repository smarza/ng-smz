import { ChangeDetectionStrategy, Component, computed, inject, viewChild } from '@angular/core';
import { SmzButtonComponent, SmzTooltipDirective, SmzTooltipVariant } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

type Severity = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
type Position = 'top' | 'bottom' | 'left' | 'right' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';

interface TooltipScene {
  label: string;
  variant: SmzTooltipVariant;
  severity: Severity | null;
  title: string;
  shortcut: string;
  arrow: boolean;
}

function tooltipScene(label: string, variant: SmzTooltipVariant, extra: Partial<TooltipScene> = {}): TooltipScene {
  return { label, variant, severity: null, title: '', shortcut: '', arrow: true, ...extra };
}

/** Uma cena por aparência do balão: variantes, conteúdo rico (título + atalho), sem seta e severidades. */
const SCENES: Record<string, TooltipScene> = {
  dark: tooltipScene('variante dark', 'dark'),
  light: tooltipScene('variante light', 'light'),
  'dark-rich': tooltipScene('dark · título e atalho', 'dark', { title: 'Salvar alterações', shortcut: 'Ctrl+S' }),
  'light-rich': tooltipScene('light · título e atalho', 'light', { title: 'Salvar alterações', shortcut: 'Ctrl+S' }),
  'no-arrow': tooltipScene('dark · sem seta', 'dark', { arrow: false }),
  primary: tooltipScene('severidade primary', 'dark', { severity: 'primary' }),
  secondary: tooltipScene('severidade secondary', 'dark', { severity: 'secondary' }),
  success: tooltipScene('severidade success', 'dark', { severity: 'success' }),
  warning: tooltipScene('severidade warning', 'dark', { severity: 'warning' }),
  danger: tooltipScene('severidade danger', 'dark', { severity: 'danger' }),
  'primary-rich': tooltipScene('severidade primary · título e atalho', 'dark', { severity: 'primary', title: 'Salvar alterações', shortcut: 'Ctrl+S' }),
};

/**
 * Galeria: tooltip. O balão abre por hover/foco de teclado, não por clique; nas cenas o gatilho recebe o clique
 * automático da galeria e chama `show(true)` da diretiva, o que abre o balão sem depender do ponteiro.
 * A cena `default` mostra só os gatilhos (balão fechado).
 */
@Component({
  selector: 'smz-gallery-tooltip-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzTooltipDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @if (current(); as tip) {
      <smz-gallery-section label="Tooltip aberto" [columns]="2">
        <smz-gallery-case [label]="tip.label">
          <div class="flex w-full justify-center py-16">
            <button
              #opened
              smzButton
              type="button"
              label="Salvar"
              icon="fa-solid fa-floppy-disk"
              data-smz-auto-click
              smzTooltip="Grava o registro e volta para a lista"
              tooltipPosition="top"
              [tooltipVariant]="tip.variant"
              [tooltipSeverity]="tip.severity"
              [tooltipTitle]="tip.title"
              [tooltipShortcut]="tip.shortcut"
              [tooltipArrow]="tip.arrow"
              (click)="open()"
            ></button>
          </div>
        </smz-gallery-case>
      </smz-gallery-section>
    } @else {
      <smz-gallery-section label="Gatilhos (balão fechado; abre por hover ou foco de teclado)" [columns]="5">
        <smz-gallery-case label="dark">
          <button smzButton type="button" label="Salvar" variant="outlined" smzTooltip="Grava o registro" tooltipVariant="dark"></button>
        </smz-gallery-case>
        <smz-gallery-case label="light">
          <button smzButton type="button" label="Salvar" variant="outlined" smzTooltip="Grava o registro" tooltipVariant="light"></button>
        </smz-gallery-case>
        <smz-gallery-case label="título e atalho">
          <button smzButton type="button" label="Salvar" variant="outlined" smzTooltip="Grava o registro" tooltipTitle="Salvar alterações" tooltipShortcut="Ctrl+S"></button>
        </smz-gallery-case>
        <smz-gallery-case label="sem seta">
          <button smzButton type="button" label="Salvar" variant="outlined" smzTooltip="Grava o registro" [tooltipArrow]="false"></button>
        </smz-gallery-case>
        <smz-gallery-case label="desabilitado (não abre)">
          <button smzButton type="button" label="Salvar" variant="outlined" smzTooltip="Grava o registro" tooltipDisabled></button>
        </smz-gallery-case>
        @for (severity of severities; track severity) {
          <smz-gallery-case [label]="'severidade ' + severity">
            <button smzButton type="button" label="Salvar" variant="outlined" smzTooltip="Grava o registro" [tooltipSeverity]="severity"></button>
          </smz-gallery-case>
        }
      </smz-gallery-section>

      <smz-gallery-section label="Posições (gatilhos)" [columns]="4">
        @for (position of positions; track position) {
          <smz-gallery-case [label]="position">
            <button smzButton type="button" [label]="position" variant="outlined" smzTooltip="Grava o registro" [tooltipPosition]="position"></button>
          </smz-gallery-case>
        }
      </smz-gallery-section>

      <smz-gallery-section label="Só quando o texto está cortado" [columns]="4">
        <smz-gallery-case label="tooltipOnOverflow · texto cortado">
          <span class="block w-40 truncate text-ui-md text-ui-fg" tabindex="0" tooltipOnOverflow smzTooltip="Relatório consolidado de pendências do primeiro trimestre">
            Relatório consolidado de pendências do primeiro trimestre
          </span>
        </smz-gallery-case>
        <smz-gallery-case label="tooltipOnOverflow · texto inteiro (não abre)">
          <span class="block w-40 truncate text-ui-md text-ui-fg" tabindex="0" tooltipOnOverflow smzTooltip="Relatório">Relatório</span>
        </smz-gallery-case>
      </smz-gallery-section>
    }
  `,
})
export class TooltipGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly current = computed<TooltipScene | null>(() => SCENES[this.scene()] ?? null);

  protected readonly severities: Severity[] = ['primary', 'secondary', 'success', 'warning', 'danger'];
  protected readonly positions: Position[] = ['top', 'bottom', 'left', 'right', 'top-start', 'top-end', 'bottom-start', 'bottom-end'];

  private readonly opened = viewChild('opened', { read: SmzTooltipDirective });

  /** Abre o balão sem atraso; chamado pelo clique automático da cena. */
  protected open(): void {
    this.opened()?.show(true);
  }
}
