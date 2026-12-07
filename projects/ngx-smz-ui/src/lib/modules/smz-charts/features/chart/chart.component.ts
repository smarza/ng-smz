/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */

import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnDestroy,
  Output,
  ViewEncapsulation,
  effect,
  inject,
  untracked
} from '@angular/core';
import { SmzThemeService } from '@ngx-smz/ui-kit';
import Chart from 'chart.js/auto';
import { getRelativePosition } from 'chart.js/helpers';
import { SmzDialogsConfig } from '../../../smz-dialogs/smz-dialogs.config';
import { SmzChartTypes } from '../../models/chart';
import { SmzChartInteractionEvent } from '../../models/chart-click-event';
import { GlobalInjector } from '../../../../common/services/global-injector';

@Component({
  selector: 'smz-ui-chart',
  templateUrl: './chart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['./chart.component.css'],
  host: { '[class.smz-chart-empty]': 'type === \'empty\'' },
  standalone: false
})
export class SmzChartComponent implements AfterViewInit, OnDestroy {
  @Input() type: SmzChartTypes;

  @Input() plugins: any[] = [];

  @Input() width: string;

  @Input() height: string;

  @Input() responsive = true;
  @Input() styleClass = '';

  @Output() chartClick: EventEmitter<SmzChartInteractionEvent<any>> = new EventEmitter<SmzChartInteractionEvent<any>>();
  @Output() chartHover: EventEmitter<SmzChartInteractionEvent<any>> = new EventEmitter<SmzChartInteractionEvent<any>>();

  private _originalData: any;
  private _data: any;

  private _options: any = {};

  public title: string;
  public chart: any;
  public uiConfig = GlobalInjector.config;

  private readonly themeService = inject(SmzThemeService);
  /** Cores do tema com que o gráfico foi desenhado; mudou, redesenha. */
  private themeSignature = '';
  private themeObserver: MutationObserver | null = null;
  /** Espera o host entrar no documento quando o gráfico foi criado fora dele. */
  private connectionObserver: ResizeObserver | null = null;

  constructor(public el: ElementRef) {
    // Tema ou modo trocados pelo serviço de tema: as variáveis já estão no documento quando o efeito roda.
    effect(() => {
      this.themeService.theme();
      this.themeService.mode();
      untracked(() => this.syncThemeColors());
    });
  }

  @Input() public get data(): any {
    return this._data;
  }

  public set data(val: any) {
    this._data = val;
    this._originalData = JSON.parse(JSON.stringify(val));
    this.reinit();
  }

  @Input() public get options(): any {
    return this._options;
  }

  public set options(val: any) {
    this._options = val;

    if (this._options != null) {
      this.title = this._options.plugins?.title?.text;

      // 'info' is an array of all elements in the clicked index
      this._options.onClick = (e, info) => {
        const canvasPosition = getRelativePosition(e, this.chart);

        const element = (this.chart as Chart).getElementsAtEventForMode(
          e,
          'dataset',
          { axis: '', intersect: true },
          true
        );

        let datasetIndex = -1;
        let pointIndex = -1;
        let value = null;

        // TODO: tratar o clique em gráficos de barras horizontais
        if (this.chart.scales.x != null) {
          // linear charts, except horizontal bar charts
          if (element != null && element.length > 0) {
            datasetIndex = element[0].datasetIndex;
          }
          pointIndex = this.chart.scales.x.getValueForPixel(canvasPosition.x);

          if (datasetIndex != -1 && pointIndex != -1) {
            value = this._originalData.datasets[datasetIndex].data[pointIndex];
          }
        }
        else {
          // radial charts
          const activeElements = (this.chart as Chart).getActiveElements();
          if (activeElements.length > 0) {
            datasetIndex = activeElements[0].datasetIndex;
            pointIndex = activeElements[0].index;
          }
          if (datasetIndex != -1 && pointIndex != -1 && this._originalData.datasets[datasetIndex].extra?.length > 0) {
            value = this._originalData.datasets[datasetIndex].extra[pointIndex];
          }
        }

        this.chartClick.emit({ chart: this.chart, event: e, value: value });
      };

      this._options.onHover = (e, dataset, chart) => {
        this.chartHover.emit({ chart: this.chart, event: e, value: dataset });
      };

      // this._options.events = ['mousemove', 'mouseout', 'click', 'touchstart', 'touchmove'];
    }
    this.reinit();
  }

  public ngAfterViewInit(): void {
    this.initChart();
    // Modo ou variável trocados direto no `<html>` (classe `app-dark`, `data-smz-mode`, `setVariable`), fora dos sinais do serviço.
    if (typeof MutationObserver !== 'undefined') {
      this.themeObserver = new MutationObserver(() => this.syncThemeColors());
      this.themeObserver.observe((this.el.nativeElement as HTMLElement).ownerDocument.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-smz-mode'] });
    }
  }

  /**
   * Cores do tema para o canvas, lidas do estilo computado dos elementos que carregam os tokens `chart.*`
   * (ver `chart.component.css`): eixos no host, legenda no contêiner, título e grade no canvas.
   */
  private themeColors(): { axis: string | undefined; legend: string | undefined; title: string | undefined; grid: string | undefined } {
    const host = this.el.nativeElement as HTMLElement;
    const plot = host.children[0];
    const canvas = plot.children[0];
    const canvasStyle = getComputedStyle(canvas);
    // Fora do documento o estilo computado vem vazio: cor vazia é ausente, e o Chart.js usa o padrão dele até a releitura.
    const color = (value: string): string | undefined => (value ? value : undefined);

    return { axis: color(getComputedStyle(host).color), legend: color(getComputedStyle(plot).color), title: color(canvasStyle.color), grid: color(canvasStyle.borderTopColor) };
  }

  /**
   * Gráfico criado com o host fora do documento (diretiva estrutural, `ng-template`, aba ainda não ligada):
   * as cores do tema são relidas quando o host entra no documento.
   */
  private watchConnection(): void {
    const host = this.el.nativeElement as HTMLElement;
    if (host.isConnected || this.connectionObserver || typeof ResizeObserver === 'undefined') return;

    this.connectionObserver = new ResizeObserver(() => {
      if (!host.isConnected) return;
      this.connectionObserver?.disconnect();
      this.connectionObserver = null;
      this.syncThemeColors();
    });
    // O host é um elemento customizado inline: o ResizeObserver mede 0x0 em elemento inline e nunca notifica.
    // O contêiner do gráfico (`data-smz-part="plot"`) é bloco e ganha caixa quando o host entra no documento.
    this.connectionObserver.observe(host.children[0] ?? host);
  }

  /** Opções do gráfico com as cores do tema onde o app não definiu a sua. As opções recebidas não são alteradas. */
  private themedOptions(): any {
    const options = this.options ?? {};
    const colors = this.themeColors();
    this.themeSignature = Object.values(colors).join('|');
    const plugins = options.plugins ?? {};
    // Os padrões de escala do Chart.js apontam para os padrões globais, não para `color`/`borderColor` do gráfico:
    // as cores entram em cada escala que o tipo do gráfico cria (`x` e `y`, ou `r`) e nas que o app declarou.
    const scales: Record<string, any> = { ...(options.scales ?? {}) };
    const axisOf = (id: string, scale: any): string => {
      if (id === 'x' || id === 'y' || id === 'r') return id;
      if (scale?.axis != null) return scale.axis;
      if (scale?.position === 'top' || scale?.position === 'bottom') return 'x';
      if (scale?.position === 'left' || scale?.position === 'right') return 'y';

      return id.charAt(0).toLowerCase();
    };
    const declaredAxes = new Set(Object.keys(scales).map((id) => axisOf(id, scales[id])));
    // `_index_` e `_value_` são os nomes internos do Chart.js para os eixos `x` e `y` dos gráficos de barras e linhas.
    // A escala padrão de um eixo só entra se o app não declarou outra para ele (senão o gráfico ganharia um eixo a mais).
    const defaultIds = Object.keys((Chart as any).overrides?.[this.type]?.scales ?? {})
      .map((id) => (id === '_index_' ? 'x' : id === '_value_' ? 'y' : id))
      .filter((id) => !declaredAxes.has(id));
    const scaleIds = new Set<string>([...defaultIds, ...Object.keys(scales)]);
    for (const id of scaleIds) {
      const scale = scales[id] ?? {};
      scales[id] = {
        ...scale,
        ticks: { ...scale.ticks, color: scale.ticks?.color ?? colors.axis },
        title: { ...scale.title, color: scale.title?.color ?? colors.axis },
        grid: { ...scale.grid, color: scale.grid?.color ?? colors.grid, borderColor: scale.grid?.borderColor ?? colors.grid },
        ...(id === 'r' ? {
          angleLines: { ...scale.angleLines, color: scale.angleLines?.color ?? colors.grid },
          pointLabels: { ...scale.pointLabels, color: scale.pointLabels?.color ?? colors.axis },
        } : {}),
      };
    }

    return {
      ...options,
      ...(scaleIds.size > 0 ? { scales } : {}),
      color: options.color ?? colors.axis,
      plugins: {
        ...plugins,
        title: { ...plugins.title, color: plugins.title?.color ?? colors.title },
        legend: { ...plugins.legend, labels: { ...plugins.legend?.labels, color: plugins.legend?.labels?.color ?? colors.legend } },
      },
    };
  }

  /** Redesenha, sem animação, quando as cores do tema mudaram desde o último desenho. */
  private syncThemeColors(): void {
    if (!this.chart) return;
    if (Object.values(this.themeColors()).join('|') === this.themeSignature) return;
    this.chart.options = this.themedOptions();
    this.chart.update('none');
  }

  public initChart(): void {
    if (this.type === 'empty') return;

    const opts = this.options || {};
    opts.responsive = this.responsive;

    // allows chart to resize in responsive mode
    if (opts.responsive && (this.height || this.width)) {
      opts.maintainAspectRatio = false;
    }

    this.chart = new Chart(this.el.nativeElement.children[0].children[0], {
      type: this.type,
      data: this.data,
      options: this.themedOptions(),
      plugins: this.plugins
    });
    this.watchConnection();
  }

  public getCanvas(): void {
    return this.el.nativeElement.children[0].children[0];
  }

  public getBase64Image(): void {
    return this.chart.toBase64Image();
  }

  public generateLegend(): void {
    if (this.chart) {
      return this.chart.generateLegend();
    }
  }

  public refresh(): void {
    if (this.chart) {
      this.chart.update();
    }
  }

  public reinit(): void {
    if (this.chart) {
      this.chart.destroy();
      this.initChart();
    }
  }

  public ngOnDestroy(): void {
    this.themeObserver?.disconnect();
    this.themeObserver = null;
    this.connectionObserver?.disconnect();
    this.connectionObserver = null;
    if (this.chart) {
      this.chart.destroy();
      this.chart = null;
    }
  }
}
