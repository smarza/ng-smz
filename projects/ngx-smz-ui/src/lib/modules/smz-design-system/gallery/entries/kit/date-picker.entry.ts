import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, afterEveryRender, inject } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { SmzDatePickerComponent } from '@ngx-smz/ui-kit';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

/** Cena -> elementos do painel aberto que a captura automática mostra sob o ponteiro (um por elemento pai). */
const OVERLAY_HOVER_TARGETS: Record<string, string[] | undefined> = {
  'open-hover': ['[data-smz-part="nav"]', '[data-smz-part="day"]:not([disabled]):not([class*="day-today"])', '[data-smz-part="buttonbar"] button'],
  'open-month': ['[data-smz-part="cell"]:not([class*="cell-selected"])'],
};

/**
 * O painel abre fora da entrada (overlay no `body`), onde `<smz-gallery-case force>` não alcança. Aqui o pai do
 * alvo recebe os mesmos atributos que o caso da galeria usa, e a captura força o `:hover` no alvo.
 */
function forceOverlayHover(panel: HTMLElement, selector: string): void {
  const target = panel.querySelector<HTMLElement>(selector);
  const holder = target?.parentElement;
  if (target == null || holder == null || holder.hasAttribute('data-smz-force')) return;
  target.setAttribute('data-smz-hover-target', '');
  holder.setAttribute('data-smz-force', 'hover');
  holder.setAttribute('data-smz-force-target', ':scope > [data-smz-hover-target]');
}

/**
 * Galeria: date-picker fechado em todos os estados e, nas cenas, o calendário aberto.
 * Todas as datas são fixas (março de 2026) para o calendário não depender do dia da captura.
 */
@Component({
  selector: 'smz-gallery-date-picker-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, ReactiveFormsModule, SmzDatePickerComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @switch (scene()) {
      @case ('open') {
        <smz-gallery-section label="Calendário aberto" [columns]="2">
          <smz-gallery-case label="data única selecionada, limites mín./máx., barra de botões">
            <ui-date-picker
              class="w-64"
              data-smz-auto-click
              (click)="clickInner($event, 'input')"
              dateFormat="dd/mm/yy"
              showIcon
              showButtonBar
              [showOnFocus]="false"
              [minDate]="minimo"
              [maxDate]="maximo"
              [ngModel]="data"
            />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('open-range') {
        <smz-gallery-section label="Calendário aberto em intervalo" [columns]="2">
          <smz-gallery-case label="início, fim e dias do intervalo">
            <ui-date-picker
              class="w-64"
              data-smz-auto-click
              (click)="clickInner($event, 'input')"
              selectionMode="range"
              dateFormat="dd/mm/yy"
              [showOnFocus]="false"
              [ngModel]="intervalo"
            />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('open-time') {
        <smz-gallery-section label="Calendário aberto com hora" [columns]="2">
          <smz-gallery-case label="data, hora, minuto e segundo">
            <ui-date-picker
              class="w-64"
              data-smz-auto-click
              (click)="clickInner($event, 'input')"
              dateFormat="dd/mm/yy"
              showTime
              showSeconds
              [showOnFocus]="false"
              [ngModel]="dataHora"
            />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('open-hover') {
        <smz-gallery-section label="Calendário aberto sem valor, com ponteiro" [columns]="2">
          <smz-gallery-case label="hoje, hora em 12h, barra de botões, hover na navegação, em um dia e em um botão da barra">
            <ui-date-picker
              class="w-64"
              data-smz-auto-click
              (click)="clickInner($event, 'input')"
              dateFormat="dd/mm/yy"
              showTime
              hourFormat="12"
              showButtonBar
              [showOnFocus]="false"
              [ngModel]="null"
            />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @case ('open-month') {
        <smz-gallery-section label="Calendário aberto na escolha do mês" [columns]="2">
          <smz-gallery-case label="mês em exibição, hover em outro mês">
            <ui-date-picker
              class="w-64"
              data-smz-auto-click
              (click)="clickInner($event, 'input')"
              dateFormat="dd/mm/yy"
              [showOnFocus]="false"
              [ngModel]="data"
            />
          </smz-gallery-case>
        </smz-gallery-section>
      }
      @default {
        <smz-gallery-section label="Estados" [columns]="4">
          <smz-gallery-case label="padrão (vazio)">
            <ui-date-picker class="w-full" dateFormat="dd/mm/yy" [showOnFocus]="false" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="placeholder">
            <ui-date-picker class="w-full" dateFormat="dd/mm/yy" placeholder="dd/mm/aaaa" [showOnFocus]="false" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="com valor">
            <ui-date-picker class="w-full" dateFormat="dd/mm/yy" [showOnFocus]="false" [ngModel]="data" />
          </smz-gallery-case>
          <smz-gallery-case label="hover" force="hover">
            <ui-date-picker class="w-full" dateFormat="dd/mm/yy" placeholder="dd/mm/aaaa" [showOnFocus]="false" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="foco" force="focus">
            <ui-date-picker class="w-full" dateFormat="dd/mm/yy" placeholder="dd/mm/aaaa" [showOnFocus]="false" [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="desabilitado · placeholder">
            <ui-date-picker class="w-full" dateFormat="dd/mm/yy" placeholder="dd/mm/aaaa" disabled [ngModel]="null" />
          </smz-gallery-case>
          <smz-gallery-case label="desabilitado · com valor">
            <ui-date-picker class="w-full" dateFormat="dd/mm/yy" disabled [ngModel]="data" />
          </smz-gallery-case>
          <smz-gallery-case label="somente leitura">
            <ui-date-picker class="w-full" dateFormat="dd/mm/yy" readonlyInput [showOnFocus]="false" [ngModel]="data" />
          </smz-gallery-case>
          <smz-gallery-case label="inválido (obrigatório, alterado)">
            <ui-date-picker class="w-full" dateFormat="dd/mm/yy" placeholder="dd/mm/aaaa" [showOnFocus]="false" [formControl]="invalido" />
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Ícone" [columns]="4">
          <smz-gallery-case label="com ícone">
            <ui-date-picker class="w-full" dateFormat="dd/mm/yy" showIcon [showOnFocus]="false" [ngModel]="data" />
          </smz-gallery-case>
          <smz-gallery-case label="com ícone · hover no botão" force="hover" target="button">
            <ui-date-picker class="w-full" dateFormat="dd/mm/yy" showIcon [showOnFocus]="false" [ngModel]="data" />
          </smz-gallery-case>
          <smz-gallery-case label="com ícone · desabilitado">
            <ui-date-picker class="w-full" dateFormat="dd/mm/yy" showIcon disabled [ngModel]="data" />
          </smz-gallery-case>
        </smz-gallery-section>

        <smz-gallery-section label="Modos e formatos" [columns]="4">
          <smz-gallery-case label="intervalo">
            <ui-date-picker class="w-full" selectionMode="range" dateFormat="dd/mm/yy" [showOnFocus]="false" [ngModel]="intervalo" />
          </smz-gallery-case>
          <smz-gallery-case label="múltiplas datas">
            <ui-date-picker class="w-full" selectionMode="multiple" dateFormat="dd/mm/yy" [showOnFocus]="false" [ngModel]="varias" />
          </smz-gallery-case>
          <smz-gallery-case label="data e hora">
            <ui-date-picker class="w-full" dateFormat="dd/mm/yy" showTime [showOnFocus]="false" [ngModel]="dataHora" />
          </smz-gallery-case>
          <smz-gallery-case label="data e hora com segundos">
            <ui-date-picker class="w-full" dateFormat="dd/mm/yy" showTime showSeconds [showOnFocus]="false" [ngModel]="dataHora" />
          </smz-gallery-case>
          <smz-gallery-case label="hora em 12h">
            <ui-date-picker class="w-full" dateFormat="dd/mm/yy" showTime hourFormat="12" [showOnFocus]="false" [ngModel]="dataHora" />
          </smz-gallery-case>
          <smz-gallery-case label="só hora">
            <ui-date-picker class="w-full" timeOnly [showOnFocus]="false" [ngModel]="dataHora" />
          </smz-gallery-case>
          <smz-gallery-case label="formato por extenso (MM d, yy)">
            <ui-date-picker class="w-full" dateFormat="MM d, yy" [showOnFocus]="false" [ngModel]="data" />
          </smz-gallery-case>
        </smz-gallery-section>
      }
    }
  `,
})
export class DatePickerGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  protected readonly data = new Date(2026, 2, 15);
  protected readonly dataHora = new Date(2026, 2, 15, 14, 30, 45);
  protected readonly intervalo: Date[] = [new Date(2026, 2, 10), new Date(2026, 2, 20)];
  protected readonly varias: Date[] = [new Date(2026, 2, 3), new Date(2026, 2, 15)];
  protected readonly minimo = new Date(2026, 2, 5);
  protected readonly maximo = new Date(2026, 2, 27);
  protected readonly invalido = new FormControl<Date | null>(null, Validators.required);

  private readonly document = inject(DOCUMENT);
  private monthViewOpened = false;

  constructor() {
    this.invalido.markAsDirty();
    afterEveryRender(() => this.prepareOverlay());
  }

  /** Nas cenas de hover, troca a visão (cena `open-month`) e marca os alvos de `:hover` dentro do painel aberto. */
  private prepareOverlay(): void {
    const scene = this.scene();
    const targets = OVERLAY_HOVER_TARGETS[scene];
    const panel = targets == null ? null : this.document.querySelector<HTMLElement>('.cdk-overlay-container [data-smz-part="panel"]');
    if (targets == null || panel == null) return;
    if (scene === 'open-month' && !this.monthViewOpened) {
      this.monthViewOpened = true;
      panel.querySelector<HTMLElement>('[data-smz-part="title-month"]')?.click();

      return;
    }
    for (const selector of targets) forceOverlayHover(panel, selector);
  }

  /** Repassa o clique automático da cena (feito no hospedeiro) ao gatilho interno do componente. */
  protected clickInner(event: Event, selector: string): void {
    const host = event.currentTarget as HTMLElement;
    if (event.target === host) host.querySelector<HTMLElement>(selector)?.click();
  }
}
