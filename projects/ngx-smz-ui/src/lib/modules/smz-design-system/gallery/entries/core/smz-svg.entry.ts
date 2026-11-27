import { ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';
import { SmzSvgBuilder } from '../../../../../builders/smz-svgs/svg-builder';
import { SmzSvgState } from '../../../../smz-svg/models/smz-svg';
import { SmzSvgModule } from '../../../../smz-svg/smz-svg.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

const LARGURA = 480;
const ALTURA = 280;

/** Planta baixa fixa (480 × 280). Traço em `currentColor`: acompanha a cor de texto do tema. */
const PLANTA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LARGURA} ${ALTURA}" fill="none" stroke="currentColor" stroke-width="2">`
  + '<rect x="4" y="4" width="472" height="272"/>'
  + '<path d="M164 4v110M164 150v126M324 4v110M324 150v126M4 140h60M100 140h64M324 140h60M420 140h56"/>'
  + '</svg>';

/** Marcador que herda a cor da classe aplicada ao pino (`setStyleClass`). */
const PINO_TEMA = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">'
  + '<path fill="currentColor" d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>'
  + '</svg>';

/** Marcador sem cor própria: recebe a cor do pino (`setColor`). */
const PINO_COR = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">'
  + '<path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>'
  + '</svg>';

const MARCADOR_QUADRADO = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">'
  + '<rect x="3" y="3" width="18" height="18" rx="3"/>'
  + '</svg>';

function planta(): SmzSvgState {
  return new SmzSvgBuilder()
    .setContainerSize(560, 320)
    .setContainerStyles('flex justify-center')
    // Sem o reset animado do início: a planta nasce no enquadramento final.
    .avoidResetOnInit()
    .setInitialScopes(['salas'])
    .feature()
      .root(PLANTA, LARGURA, ALTURA)
        .feature
      // Pino com cor herdada do tema e tooltip.
      .pin(PINO_TEMA, 30)
        .setPosition(84, 70)
        .setStyleClass('text-ui-primary')
        .useTooltip('Sala de reunião 1 · livre')
        .addScope('salas')
        .feature
      .pin(PINO_TEMA, 30)
        .setPosition(244, 70)
        .setStyleClass('text-ui-success')
        .useTooltip('Sala de reunião 2 · livre')
        .addScope('salas')
        .feature
      .pin(PINO_TEMA, 30)
        .setPosition(404, 70)
        .setStyleClass('text-ui-danger')
        .useTooltip('Sala de reunião 3 · ocupada')
        .addScope('salas')
        .feature
      // Pino com cor fixa (`setColor`) e largura maior.
      .pin(PINO_COR, 44)
        .setPosition(244, 210)
        .setColor('#e9c46a')
        .setStroke('#264653')
        .useTooltip('Recepção')
        .addScope('salas')
        .feature
      // Pino ancorado no contêiner (canto superior esquerdo do desenho), fora da planta.
      .pin(MARCADOR_QUADRADO, 18)
        .setAnchor('container')
        .setPosition(16, 16)
        .setColor('#2a9d8f')
        .addScope('salas')
        .feature
      // Pino de outro escopo: fica oculto enquanto `manutencao` não estiver entre os escopos ativos.
      .pin(PINO_COR, 30)
        .setPosition(84, 210)
        .setColor('#e76f51')
        .useTooltip('Ar-condicionado em manutenção')
        .addScope('manutencao')
        .feature
      .svg
    .build();
}

/**
 * Galeria: `smz-svg` com os recursos estáticos do `SmzSvgBuilder` — desenho raiz, pinos posicionados em
 * relação à raiz e ao contêiner, cor por classe e por `setColor`, contorno, largura e escopos (um pino oculto).
 * Zoom, pan e destaque dependem de interação e não aparecem aqui. Cena `tooltip`: dica do primeiro pino aberta.
 *
 * O componente usa ids fixos no DOM (`smz-svg-container`, `smz-svg-map`): só cabe uma instância por página.
 */
@Component({
  selector: 'smz-gallery-smz-svg-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzSvgModule, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Planta com pinos" [columns]="1">
      <smz-gallery-case label="raiz 480 × 280 em contêiner 560 × 320 · três pinos com cor do tema · pino com cor fixa e contorno · pino ancorado no contêiner · um pino oculto por escopo">
        <div class="w-full text-ui-fg">
          <smz-svg [state]="planta"></smz-svg>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>

    @if (scene() === 'tooltip') {
      <button #gatilho type="button" class="sr-only" data-smz-auto-click (click)="apontarPino(gatilho)">Mostrar a dica do primeiro pino</button>
    }
  `,
})
export class SmzSvgGalleryEntryComponent {
  protected readonly planta = planta();
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Cena `tooltip`: a dica abre por evento de ponteiro no elemento do desenho, que é montado depois da renderização. */
  protected apontarPino(gatilho: HTMLElement): void {
    const pino = this.element.nativeElement.querySelector<SVGElement>('#smz-svg-map .cursor-pointer');
    if (pino == null) {
      // Desenho ainda não montado: devolve o gatilho à fila de cliques da galeria, que tenta de novo na próxima volta.
      gatilho.removeAttribute('data-smz-auto-clicked');

      return;
    }

    const caixa = pino.getBoundingClientRect();
    pino.dispatchEvent(new MouseEvent('mouseover', { bubbles: true, clientX: caixa.left + (caixa.width / 2), clientY: caixa.top + (caixa.height / 2) }));
  }
}
