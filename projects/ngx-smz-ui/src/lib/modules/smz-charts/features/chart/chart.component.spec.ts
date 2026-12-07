import '@angular/compiler';
import {
  ElementRef,
  EnvironmentInjector,
  createEnvironmentInjector,
  runInInjectionContext,
  signal,
  ɵChangeDetectionScheduler as ChangeDetectionScheduler,
  ɵINJECTOR_SCOPE as INJECTOR_SCOPE,
} from '@angular/core';
import { type Mock, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SmzThemeService } from '@ngx-smz/ui-kit';
import { SmzChartComponent } from './chart.component';

/** O Chart.js precisa de canvas real; o teste só olha as opções com que ele foi criado e as atualizações. */
vi.mock('chart.js/auto', () => {
  class FakeChart {
    public static overrides = { line: { scales: { _index_: {}, _value_: {} } } };
    public options: unknown;
    public update = vi.fn();
    public destroy = vi.fn();
    constructor(public canvas: unknown, config: { options: unknown }) {
      this.options = config.options;
    }
  }

  return { default: FakeChart };
});

vi.mock('chart.js/helpers', () => ({ getRelativePosition: vi.fn() }));

/** Parte das opções do Chart.js que o teste confere. */
interface ChartOptionsView {
  color?: string;
  scales: Record<string, { ticks: { color?: string }; grid: { color?: string } }>;
  plugins: { legend: { labels: { color?: string } }; title: { color?: string } };
}

/** O que o teste lê da instância criada pelo FakeChart. */
interface FakeChartView {
  options: ChartOptionsView;
  update: Mock;
}

const chartOf = (component: SmzChartComponent): FakeChartView => component.chart as FakeChartView;

/** Estilo computado como o navegador devolve: vazio fora do documento, cores do tema dentro dele. */
function fakeComputedStyle(element: Element): CSSStyleDeclaration {
  if (!element.isConnected) return { color: '', borderTopColor: '' } as CSSStyleDeclaration;

  return { color: 'rgb(102, 102, 102)', borderTopColor: 'rgba(0, 0, 0, 0.1)' } as CSSStyleDeclaration;
}

describe('smz-ui-chart criado fora do documento (smarza/ng-smz#145)', () => {
  const resizeCallbacks: (() => void)[] = [];
  const observedTargets: Element[] = [];
  let injector: EnvironmentInjector;

  beforeEach(() => {
    vi.spyOn(window, 'getComputedStyle').mockImplementation((element: Element) => fakeComputedStyle(element));
    vi.stubGlobal('ResizeObserver', class {
      constructor(private readonly callback: () => void) {}
      public observe(target: Element): void { resizeCallbacks.push(this.callback); observedTargets.push(target); }
      public disconnect(): void { resizeCallbacks.splice(resizeCallbacks.indexOf(this.callback), 1); }
    });
    const themeService = { theme: signal('default'), mode: signal('light') };
    injector = createEnvironmentInjector([
      { provide: INJECTOR_SCOPE, useValue: 'root' },
      { provide: SmzThemeService, useValue: themeService },
      // O efeito do construtor só precisa de um agendador; o teste não roda detecção de mudanças.
      { provide: ChangeDetectionScheduler, useValue: { notify: (): void => undefined, runningTick: false } },
    ], null as unknown as EnvironmentInjector);
  });

  afterEach(() => {
    injector.destroy();
    resizeCallbacks.splice(0);
    observedTargets.splice(0);
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  function create(attached: boolean): { host: HTMLElement; component: SmzChartComponent } {
    const host = document.createElement('smz-ui-chart');
    host.innerHTML = '<div><canvas></canvas></div>';
    if (attached) document.body.appendChild(host);
    const component = runInInjectionContext(injector, () => new SmzChartComponent(new ElementRef(host)));
    component.type = 'line';
    component.options = {};
    component.ngAfterViewInit();

    return { host, component };
  }

  it('não passa cor vazia ao Chart.js: a cor fica ausente e vale o padrão dele', () => {
    const { component } = create(false);
    const options = chartOf(component).options;

    expect(options.color).toBeUndefined();
    expect(options.scales.x.ticks.color).toBeUndefined();
    expect(options.scales.x.grid.color).toBeUndefined();
    expect(options.scales.y.ticks.color).toBeUndefined();
    expect(options.plugins.legend.labels.color).toBeUndefined();
    expect(options.plugins.title.color).toBeUndefined();
  });

  it('relê as cores do tema quando o host entra no documento', () => {
    const { host, component } = create(false);
    expect(resizeCallbacks).toHaveLength(1);
    // Observa o contêiner em bloco, não o host inline (o ResizeObserver mede elemento inline como 0x0 e não notifica).
    expect(observedTargets).toEqual([host.children[0]]);

    // Antes de entrar no documento o observador não faz nada.
    resizeCallbacks[0]();
    expect(chartOf(component).update).not.toHaveBeenCalled();

    document.body.appendChild(host);
    resizeCallbacks[0]();

    const options = chartOf(component).options;
    expect(options.color).toBe('rgb(102, 102, 102)');
    expect(options.scales.x.ticks.color).toBe('rgb(102, 102, 102)');
    expect(options.scales.x.grid.color).toBe('rgba(0, 0, 0, 0.1)');
    expect(options.plugins.legend.labels.color).toBe('rgb(102, 102, 102)');
    expect(chartOf(component).update).toHaveBeenCalledWith('none');
    expect(resizeCallbacks).toHaveLength(0);
  });

  it('não observa a conexão quando o host já está no documento', () => {
    const { component } = create(true);

    expect(resizeCallbacks).toHaveLength(0);
    expect(chartOf(component).options.scales.x.ticks.color).toBe('rgb(102, 102, 102)');
  });
});
