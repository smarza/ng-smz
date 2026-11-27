import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { of } from 'rxjs';
import { SmzGaugeBuilder } from '../../../../../builders/smz-gauge/gauge-builder';
import { SmzGaugeComponent } from '../../../../smz-gauge/smz-gauge.component';
import { SmzGaugeState } from '../../../../smz-gauge/smz-gauge.types';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

interface Caso {
  rotulo: string;
  estado: SmzGaugeState;
}

/** Limites do medidor de ocupação: até 30 (verde), até 70 (amarelo) e até 100 (vermelho). */
function comLimites(builder: SmzGaugeBuilder): SmzGaugeBuilder {
  return builder
    .addThreshold()
      .withValue(30)
      .withColor('#2a9d8f')
      .gauge
    .addThreshold()
      .withValue(70)
      .withColor('#e9c46a')
      .gauge
    .addThreshold()
      .withValue(100)
      .withColor('#e76f51')
      .gauge;
}

function ocupacao(valor: number): SmzGaugeBuilder {
  return comLimites(new SmzGaugeBuilder()
    .withSize(180)
    .withValue(of(valor))
    .withRange(0, 100)
    .withUnit('%'));
}

function semLimites(builder: SmzGaugeBuilder): SmzGaugeState {
  return { ...builder.build(), thresholds: [] };
}

/**
 * Galeria: `smz-ui-gauge` montado pelo `SmzGaugeBuilder`, com valores fixos (`of(valor)`) abaixo, dentro e
 * acima dos limites, e as opções de título, unidade, casas decimais, faixa, tamanho e cores.
 */
@Component({
  selector: 'smz-gallery-smz-gauge-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzGaugeComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @if (scene() === 'no-thresholds') {
      <smz-gallery-section label="Sem limites: arco e trilho com as cores do tema" [columns]="3">
        @for (caso of semLimites; track caso.rotulo) {
          <smz-gallery-case [label]="caso.rotulo">
            <smz-ui-gauge [state]="caso.estado"></smz-ui-gauge>
          </smz-gallery-case>
        }
      </smz-gallery-section>
    } @else {
    <smz-gallery-section label="Valor em relação aos limites (30 · 70 · 100)" [columns]="4">
      @for (caso of limites; track caso.rotulo) {
        <smz-gallery-case [label]="caso.rotulo">
          <smz-ui-gauge [state]="caso.estado"></smz-ui-gauge>
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Título, unidade, casas decimais e faixa" [columns]="4">
      @for (caso of opcoes; track caso.rotulo) {
        <smz-gallery-case [label]="caso.rotulo">
          <smz-ui-gauge [state]="caso.estado"></smz-ui-gauge>
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Tamanhos" [columns]="3">
      @for (caso of tamanhos; track caso.rotulo) {
        <smz-gallery-case [label]="caso.rotulo">
          <smz-ui-gauge [state]="caso.estado"></smz-ui-gauge>
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Sem estado" [columns]="3">
      <smz-gallery-case label="state nulo">
        <smz-ui-gauge [state]="null"></smz-ui-gauge>
      </smz-gallery-case>
    </smz-gallery-section>
    }
  `,
})
export class SmzGaugeGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  /** O builder exige ao menos um limite; um estado montado à mão pode vir sem nenhum, e o arco usa a cor do tema. */
  protected readonly semLimites: Caso[] = [
    { rotulo: 'sem limites (45)', estado: semLimites(ocupacao(45)) },
    { rotulo: 'sem limites · com título', estado: semLimites(ocupacao(80).withTitle('Ocupação do servidor')) },
    { rotulo: 'sem limites · cor de fundo do app', estado: semLimites(ocupacao(20).withBackgroundColor('#cfd8dc')) },
  ];

  protected readonly limites: Caso[] = [
    { rotulo: 'abaixo do mínimo (-20) · arco vazio', estado: ocupacao(-20).build() },
    { rotulo: 'no mínimo (0)', estado: ocupacao(0).build() },
    { rotulo: 'abaixo do 1º limite (15)', estado: ocupacao(15).build() },
    { rotulo: 'no 1º limite (30)', estado: ocupacao(30).build() },
    { rotulo: 'entre o 1º e o 2º limite (50) · cor interpolada', estado: ocupacao(50).build() },
    { rotulo: 'no 2º limite (70)', estado: ocupacao(70).build() },
    { rotulo: 'entre o 2º e o 3º limite (85) · cor interpolada', estado: ocupacao(85).build() },
    { rotulo: 'no máximo (100)', estado: ocupacao(100).build() },
    { rotulo: 'acima do máximo (130) · arco cheio', estado: ocupacao(130).build() },
  ];

  protected readonly opcoes: Caso[] = [
    { rotulo: 'com título', estado: ocupacao(72).withTitle('Ocupação do servidor').build() },
    { rotulo: 'título com estilo próprio', estado: ocupacao(72).withTitle('Ocupação do servidor').withTitleStyle('text-ui-sm text-ui-fg-muted').build() },
    { rotulo: 'sem mínimo e máximo', estado: ocupacao(72).hideMinMax().build() },
    { rotulo: 'uma casa decimal no valor', estado: ocupacao(72.5).withDecimalPlaces(1).build() },
    { rotulo: 'duas casas decimais no valor, no mínimo e no máximo', estado: ocupacao(72.25).withDecimalPlaces(2, true).build() },
    {
      rotulo: 'sem unidade · faixa de 200 a 800',
      estado: new SmzGaugeBuilder()
        .withSize(180)
        .withValue(of(640))
        .withRange(200, 800)
        .addThreshold()
          .withValue(400)
          .withColor('#e76f51')
          .gauge
        .addThreshold()
          .withValue(800)
          .withColor('#2a9d8f')
          .gauge
        .build(),
    },
    {
      rotulo: 'um único limite · cor fixa',
      estado: new SmzGaugeBuilder()
        .withSize(180)
        .withValue(of(45))
        .withRange(0, 100)
        .withUnit('%')
        .addThreshold()
          .withValue(100)
          .withColor('#264653')
          .gauge
        .build(),
    },
    {
      rotulo: 'cor de fundo e fontes customizadas',
      estado: ocupacao(72)
        .withBackgroundColor('#cfd8dc')
        .withFont('normal', '#264653')
        .withMinMaxFont('normal', '#264653')
        .build(),
    },
  ];

  protected readonly tamanhos: Caso[] = [
    { rotulo: '120', estado: ocupacao(72).withSize(120).build() },
    { rotulo: '200 (padrão)', estado: ocupacao(72).withSize(200).build() },
    { rotulo: '260', estado: ocupacao(72).withSize(260).build() },
  ];
}
