/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, max-len, @typescript-eslint/explicit-member-accessibility, @typescript-eslint/no-unused-vars, no-bitwise */
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { SmzGaugeThreshold } from './smz-gauge.types';

@Component({
  selector: 'app-svg-gauge',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `

<svg [attr.width]="size" [attr.height]="size" [attr.viewBox]="'0 0 ' + size + ' ' + size">
  <!-- Círculo de Fundo -->
  <circle
    class="smz-gauge-track"
    [attr.cx]="size / 2"
    [attr.cy]="size / 2"
    [attr.r]="radius"
    [attr.stroke-width]="strokeWidth"
    [style.stroke]="backgroundColor"
    stroke-linecap="round"
    [attr.stroke-dasharray]="dashArray"
    [attr.transform]="transformBase"
    fill="transparent">
  </circle>

  <!-- Arco do Gauge -->
  <circle
    class="gauge_percent smz-gauge-arc"
    [attr.cx]="size / 2"
    [attr.cy]="size / 2"
    [attr.r]="radius"
    [attr.stroke-width]="strokeWidth"
    [style.stroke]="currentColor"
    fill="transparent"
    stroke-linecap="round"
    [attr.stroke-dasharray]="dashArray"
    [attr.stroke-dashoffset]="dashOffset"
    [attr.transform]="transformProgress"
    style="transition: stroke-dashoffset 0.3s, stroke 0.3s;">
  </circle>

  <!-- Texto Central -->
  <text
    class="smz-gauge-value"
    x="50%"
    y="50%"
    text-anchor="middle"
    dy=".3em"
    [attr.font-size]="size * 0.16"
    [attr.font-weight]="valueFontWeight"
    [attr.color]="valueFontColor">
    {{ value | number: valuePipeFormat }}{{unit}}
  </text>

  <!-- Texto Min -->
  @if (showMin) {
    <text
      class="smz-gauge-min-max"
      x="18%"
      y="93%"
      text-anchor="middle"
      dy=".3em"
      [attr.font-size]="size * 0.06"
      [attr.font-weight]="minMaxFontWeight"
      [attr.color]="minMaxFontColor">
      {{ min | number: minMaxPipeFormat }}{{unit}}
    </text>
  }

  <!-- Texto Max -->
  @if (showMax) {
    <text
      class="smz-gauge-min-max"
      x="82%"
      y="93%"
      text-anchor="middle"
      dy=".3em"
      [attr.font-size]="size * 0.06"
      [attr.font-weight]="minMaxFontWeight"
      [attr.color]="minMaxFontColor">
      {{ max | number: minMaxPipeFormat }}{{unit}}
    </text>
  }
</svg>

`,
  styles: [
    `
svg {
  display: block;
  margin: 0 auto;
}

/* A cor que o app passa (fundo, limites) entra como estilo inline e vale sobre o token. */
.smz-gauge-track {
  stroke: var(--smz-gauge-track-stroke, #e6e6e6);
}

.smz-gauge-arc {
  stroke: var(--smz-gauge-arc-stroke, #000000);
}

.smz-gauge-value {
  fill: var(--smz-gauge-value-fill, #333);
}

.smz-gauge-min-max {
  fill: var(--smz-gauge-min-max-fill, #333);
}
    `
  ]
})
export class SmzSvgGaugeComponent implements OnChanges {
  @Input() title = 'Plano de Pintura';
  @Input() min = 0;
  @Input() max = 100;
  @Input() value = 50;
  @Input() unit = '';
  @Input() thresholds: SmzGaugeThreshold[] = [];
  @Input() size = 200;

  @Input() valuePipeFormat = '1.0-0';
  @Input() valueFontWeight = 'bold';
  @Input() valueFontColor = '#000000';

  @Input() minMaxPipeFormat = '1.0-0';
  @Input() minMaxFontWeight = 'bold';
  @Input() minMaxFontColor = '#000000';

  /** Cor do trilho. Sem valor, vale o token `gauge.track.stroke` do tema. */
  @Input() backgroundColor: string | null = null;

  @Input() showMin = true;
  @Input() showMax = true;

  public strokeWidth: number | undefined;
  public dashOffset: number | undefined;
  public radius: number | undefined;
  public circumference: number | undefined;
  public dashArray: string | undefined;
  public transformBase: string | undefined;
  public transformProgress: string | undefined;
  /** Cor do arco de valor, calculada dos limites. Sem limites, vale o token `gauge.arc.stroke` do tema. */
  public currentColor: string | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    this.calculateGauge();
  }

  private calculateGauge(): void {
    this.strokeWidth = this.size * 0.1;
    this.radius = (this.size - this.strokeWidth) / 2;
    this.circumference = 2 * Math.PI * this.radius;

    // Define o arco como 270° (3/4 da circunferência total)
    const arc = this.circumference * (270 / 360);
    this.dashArray = `${arc} ${this.circumference}`;
    this.transformProgress = `rotate(135, ${this.size / 2}, ${this.size / 2})`;
    this.transformBase = `rotate(135, ${this.size / 2}, ${this.size / 2})`;

    // Normaliza o valor percentual e calcula o offset
    const percentNormalized = Math.min(Math.max(this.value, this.min), this.max);
    const progress = (percentNormalized - this.min) / (this.max - this.min);
    this.dashOffset = arc - progress * arc;

    // Calcula a cor interpolada
    this.currentColor = this.calculateColor(percentNormalized);
  }

  private calculateColor(value: number): string | null {
    if (this.thresholds.length === 0) {
      // Sem limites, a cor do arco é a do tema (token gauge.arc.stroke)
      return null;
    }

    // Garante que os thresholds estejam ordenados por valor
    const thresholds = this.thresholds.slice().sort((a, b) => a.value - b.value);

    // Se o valor estiver abaixo do primeiro threshold
    if (value <= thresholds[0].value) {
      return thresholds[0].color;
    }

    // Se o valor estiver acima do último threshold
    if (value >= thresholds[thresholds.length - 1].value) {
      return thresholds[thresholds.length - 1].color;
    }

    // Encontra os thresholds entre os quais o valor atual se encontra
    for (let i = 0; i < thresholds.length - 1; i++) {
      const t1 = thresholds[i];
      const t2 = thresholds[i + 1];
      if (value >= t1.value && value <= t2.value) {
        // Calcula o fator de interpolação
        const factor = (value - t1.value) / (t2.value - t1.value);
        // Interpola entre as duas cores
        return this.interpolateColor(t1.color, t2.color, factor);
      }
    }

    // Retorna a cor do último threshold por segurança
    return thresholds[thresholds.length - 1].color;
  }

  private interpolateColor(color1: string, color2: string, factor: number): string {
    const rgb1 = this.hexToRgb(color1);
    const rgb2 = this.hexToRgb(color2);

    const r = Math.round(rgb1.r + factor * (rgb2.r - rgb1.r));
    const g = Math.round(rgb1.g + factor * (rgb2.g - rgb1.g));
    const b = Math.round(rgb1.b + factor * (rgb2.b - rgb1.b));

    return this.rgbToHex(r, g, b);
  }

  private hexToRgb(hex: string): { r: number, g: number, b: number } {
    hex = hex.replace('#', '');
    if (hex.length === 3) {
      hex = hex.split('').map(c => c + c).join('');
    }
    const bigint = parseInt(hex, 16);
    return {
      r: (bigint >> 16) & 255,
      g: (bigint >> 8) & 255,
      b: bigint & 255
    };
  }

  private rgbToHex(r: number, g: number, b: number): string {
    return '#' + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    }).join('');
  }
}
