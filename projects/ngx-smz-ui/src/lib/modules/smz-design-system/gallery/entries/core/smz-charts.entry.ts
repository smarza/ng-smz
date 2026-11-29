import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CreateLinearChart } from '../../../../../builders/smz-charts/linear-chart-builder';
import { ChartType } from '../../../../../builders/smz-charts/models/chart-type';
import { ColorPallete } from '../../../../../builders/smz-charts/models/color-pallete';
import { DatasetType } from '../../../../../builders/smz-charts/models/dataset-type';
import { CreateRadialChart } from '../../../../../builders/smz-charts/radial-chart-builder';
import { SmzChart } from '../../../../smz-charts/models/chart';
import { SmzChartModule } from '../../../../smz-charts/ngx-smz-charts.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface Venda {
  mes: string;
  canal: 'Loja' | 'Online';
  valor: number;
}

/** O `RadialChartBuilder` lê `category` e `value` de cada item. */
interface Fatia {
  category: string;
  value: number;
}

const VENDAS: Venda[] = [
  { mes: 'Jan', canal: 'Loja', valor: 42 },
  { mes: 'Fev', canal: 'Loja', valor: 38 },
  { mes: 'Mar', canal: 'Loja', valor: 51 },
  { mes: 'Abr', canal: 'Loja', valor: 47 },
  { mes: 'Mai', canal: 'Loja', valor: 60 },
  { mes: 'Jun', canal: 'Loja', valor: 55 },
  { mes: 'Jan', canal: 'Online', valor: 18 },
  { mes: 'Fev', canal: 'Online', valor: 27 },
  { mes: 'Mar', canal: 'Online', valor: 33 },
  { mes: 'Abr', canal: 'Online', valor: 45 },
  { mes: 'Mai', canal: 'Online', valor: 52 },
  { mes: 'Jun', canal: 'Online', valor: 66 },
];

const SETORES: Fatia[] = [
  { category: 'Contabilidade', value: 28 },
  { category: 'Compras', value: 17 },
  { category: 'Jurídico', value: 9 },
  { category: 'Recursos Humanos', value: 14 },
  { category: 'Tecnologia', value: 32 },
];

/** Cores da paleta `ColorPallete.Vivid1` do builder, passadas por `colors()` e `color()`. */
const VIVID_1 = ['#FF3784', '#36A2EB', '#4BC0C0', '#F77825', '#9966FF'];
/** Cores da paleta `ColorPallete.General1` do builder. */
const GENERAL_1 = ['#4573A7', '#AA4644', '#89A54E', '#71588F', '#4298AF'];

function somar(grupo: Venda[]): number {
  return grupo.reduce((total, venda) => total + venda.valor, 0);
}

/** Captura estável: o gráfico nasce no estado final, sem a animação de entrada do Chart.js. */
function semAnimacao(chart: SmzChart): SmzChart {
  (chart.config as { animation?: boolean }).animation = false;
  return chart;
}

function barras(): SmzChart {
  return semAnimacao(CreateLinearChart<Venda>(VENDAS.filter((venda) => venda.canal === 'Loja'))
    .prepareLinearCategoryData()
      .categoryFrom((venda) => venda.mes)
      .seriesFrom((venda) => venda.canal)
      .valueFrom(somar)
      .chart
    .ofType(ChartType.Bar)
    .withTitle('Vendas da loja (R$ mil)')
      .chart
    .withLegend()
      .at('top')
      .chart
    .withTooltips()
      .chart
    .setupDataset('Loja')
      .color(VIVID_1[1], 'cc')
      .chart
    .build());
}

function barrasAgrupadas(): SmzChart {
  return semAnimacao(CreateLinearChart<Venda>(VENDAS)
    .prepareLinearCategoryData()
      .categoryFrom((venda) => venda.mes)
      .seriesFrom((venda) => venda.canal)
      .valueFrom(somar)
      .chart
    .ofType(ChartType.Bar)
    .withTitle('Vendas por canal (R$ mil)')
      .chart
    .withLegend()
      .at('bottom')
      .chart
    .setupDataset('Loja')
      .color(GENERAL_1[0])
      .chart
    .setupDataset('Online')
      .color(GENERAL_1[2])
      .chart
    .build());
}

function linhas(): SmzChart {
  return semAnimacao(CreateLinearChart<Venda>(VENDAS)
    .prepareLinearCategoryData()
      .categoryFrom((venda) => venda.mes)
      .seriesFrom((venda) => venda.canal)
      .valueFrom(somar)
      .chart
    .ofType(ChartType.Line)
    .withTitle('Evolução das vendas (R$ mil)')
      .chart
    .withLegend()
      .at('top')
      .chart
    .setupDataset('Loja')
      .ofType(DatasetType.Line)
      .color(VIVID_1[0], '55')
      .thickness(2)
      .chart
    .setupDataset('Online')
      .ofType(DatasetType.Line)
      .color(VIVID_1[4], '55')
      .thickness(2)
      .chart
    .build());
}

function misto(): SmzChart {
  return semAnimacao(CreateLinearChart<Venda>(VENDAS)
    .prepareLinearCategoryData()
      .categoryFrom((venda) => venda.mes)
      .seriesFrom((venda) => venda.canal)
      .valueFrom(somar)
      .chart
    .ofType(ChartType.Mixed)
    .withTitle('Loja (barras) e Online (linha)')
      .chart
    .withLegend()
      .at('top')
      .chart
    .setupDataset('Loja')
      .ofType(DatasetType.Bar)
      .label('Loja física')
      .color(VIVID_1[2], 'cc')
      .chart
    .setupDataset('Online')
      .ofType(DatasetType.Line)
      .label('Loja online')
      .color(VIVID_1[3], '55')
      .thickness(3)
      .chart
    .build());
}

function radial(tipo: ChartType, titulo: string, cores: string[], legenda: 'top' | 'right' | 'bottom'): SmzChart {
  return semAnimacao(CreateRadialChart<Fatia>(SETORES)
    .ofType(tipo)
    .colors(cores)
    .withTitle(titulo)
      .chart
    .withLegend()
      .at(legenda)
      .chart
    .withTooltips()
      .chart
    .build());
}

/** `theme()` recebe as paletas do builder (`ColorPallete`). */
function rosquinhaComPaleta(): SmzChart {
  return semAnimacao(CreateRadialChart<Fatia>(SETORES)
    .ofType(ChartType.Doughnut)
    .theme([ColorPallete.Vivid1])
    .withTitle('Colaboradores por setor')
      .chart
    .withLegend()
      .at('right')
      .chart
    .build());
}

function vazio(): SmzChart {
  return CreateLinearChart<Venda>([])
    .ofType(ChartType.Empty)
    .withTitle('Vendas por canal (R$ mil)')
      .chart
    .build();
}

/**
 * Galeria: `smz-ui-chart` com os gráficos montados por `CreateLinearChart` e `CreateRadialChart`.
 * A animação de entrada do Chart.js é desligada nas opções geradas (`animation: false`).
 */
@Component({
  selector: 'smz-gallery-smz-charts-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzChartModule, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Lineares (CreateLinearChart)" [columns]="2">
      <smz-gallery-case label="barras · uma série · legenda no topo">
        <smz-ui-chart class="w-full" [type]="barras.type" [data]="barras.data" [options]="barras.config" height="280px"></smz-ui-chart>
      </smz-gallery-case>
      <smz-gallery-case label="barras · duas séries · legenda embaixo">
        <smz-ui-chart class="w-full" [type]="barrasAgrupadas.type" [data]="barrasAgrupadas.data" [options]="barrasAgrupadas.config" height="280px"></smz-ui-chart>
      </smz-gallery-case>
      <smz-gallery-case label="linhas · duas séries · espessura 2">
        <smz-ui-chart class="w-full" [type]="linhas.type" [data]="linhas.data" [options]="linhas.config" height="280px"></smz-ui-chart>
      </smz-gallery-case>
      <smz-gallery-case label="misto · barras e linha · rótulos de série customizados">
        <smz-ui-chart class="w-full" [type]="misto.type" [data]="misto.data" [options]="misto.config" height="280px"></smz-ui-chart>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Radiais (CreateRadialChart)" [columns]="2">
      <smz-gallery-case label="pizza · cores Vivid1 · legenda à direita">
        <smz-ui-chart class="w-full" [type]="pizza.type" [data]="pizza.data" [options]="pizza.config" height="280px"></smz-ui-chart>
      </smz-gallery-case>
      <smz-gallery-case label="rosca · cores General1 · legenda no topo">
        <smz-ui-chart class="w-full" [type]="rosca.type" [data]="rosca.data" [options]="rosca.config" height="280px"></smz-ui-chart>
      </smz-gallery-case>
      <smz-gallery-case label="área polar · cores Vivid1 · legenda embaixo">
        <smz-ui-chart class="w-full" [type]="polar.type" [data]="polar.data" [options]="polar.config" height="280px"></smz-ui-chart>
      </smz-gallery-case>
      <smz-gallery-case label="rosca · theme([ColorPallete.Vivid1])">
        <smz-ui-chart class="w-full" [type]="rosquinhaComPaleta.type" [data]="rosquinhaComPaleta.data" [options]="rosquinhaComPaleta.config" height="280px"></smz-ui-chart>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Tamanho e vazio" [columns]="2">
      <smz-gallery-case label="tamanho fixo · responsive desligado · 320 × 200">
        <smz-ui-chart [type]="fixo.type" [data]="fixo.data" [options]="fixo.config" [responsive]="false" width="320px" height="200px"></smz-ui-chart>
      </smz-gallery-case>
      <smz-gallery-case label="vazio (type empty) · título e mensagem">
        <smz-ui-chart class="w-full" type="empty" [options]="vazio.config" height="200"></smz-ui-chart>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class SmzChartsGalleryEntryComponent {
  protected readonly barras = barras();
  protected readonly barrasAgrupadas = barrasAgrupadas();
  protected readonly linhas = linhas();
  protected readonly misto = misto();
  protected readonly pizza = radial(ChartType.Pie, 'Colaboradores por setor', VIVID_1, 'right');
  protected readonly rosca = radial(ChartType.Doughnut, 'Colaboradores por setor', GENERAL_1, 'top');
  protected readonly polar = radial(ChartType.PolarArea, 'Colaboradores por setor', VIVID_1, 'bottom');
  protected readonly rosquinhaComPaleta = rosquinhaComPaleta();
  protected readonly fixo = barras();
  protected readonly vazio = vazio();
}
