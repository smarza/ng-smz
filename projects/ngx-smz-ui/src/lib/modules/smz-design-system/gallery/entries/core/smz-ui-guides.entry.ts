import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';
import { SmzUiGuidesBuilder } from '../../../../../builders/smz-ui-guides/ui-guides-builder';
import { SmzUiGuidesState } from '../../../../../standalones/smz-ui-guides/models/smz-ui-guides-state';
import { SmzUiGuidesService } from '../../../../../standalones/smz-ui-guides/services/smz-ui-guides.service';
import { SmzDialogsService } from '../../../../smz-dialogs/services/smz-dialogs.service';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

const ALVO_NOVO = 'smz-gallery-guia-novo';
const ALVO_FILTROS = 'smz-gallery-guia-filtros';
const ALVO_EXPORTAR = 'smz-gallery-guia-exportar';

function guia(): SmzUiGuidesState {
  return new SmzUiGuidesBuilder()
    .allowBackNavigation()
    .showSummaryCount()
    .defaults()
      .setWidth('24rem')
      .setHeight('14rem')
      .setHighlightMargin(8)
      .offsetY(140)
      .defaults
    .step(ALVO_NOVO)
      .setTitle('Novo cadastro')
      .setContent('Use **Novo cadastro** para incluir um colaborador. Os campos obrigatórios aparecem marcados.')
      .step
    .step(ALVO_FILTROS)
      .setTitle('Filtros')
      .setContent('Os filtros valem para a lista inteira:\n\n- setor\n- situação\n- período de admissão')
      .step
    .step(ALVO_EXPORTAR)
      .setTitle('Exportação')
      .setContent('Por fim, **Exportar** gera o documento com as linhas filtradas.')
      .disableHighlight()
      .step
    .build();
}

/**
 * Galeria: guias de interface (`SmzUiGuidesBuilder` + `SmzUiGuidesService`). Cada passo abre um painel
 * ancorado no elemento de `elementId`, com o alvo destacado sobre a página escurecida.
 *
 * Cenas: `default` (alvos e gatilhos, guia fechado), `open` (primeiro passo, com destaque do alvo) e
 * `last-step` (último passo, sem destaque, com voltar e concluir).
 */
@Component({
  selector: 'smz-gallery-smz-ui-guides-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzButtonComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Alvos do guia" [columns]="1">
      <smz-gallery-case label="três elementos com id, um por passo">
        <button smzButton type="button" label="Novo cadastro" icon="fa-solid fa-plus" [id]="alvoNovo"></button>
        <button smzButton type="button" label="Filtros" icon="fa-solid fa-filter" variant="outlined" severity="secondary" [id]="alvoFiltros"></button>
        <button smzButton type="button" label="Exportar" icon="fa-solid fa-file-export" variant="outlined" severity="secondary" [id]="alvoExportar"></button>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Gatilhos" [columns]="2">
      <smz-gallery-case label="inicia o guia no primeiro passo (start)">
        <button
          smzButton
          type="button"
          label="Iniciar guia"
          variant="text"
          [attr.data-smz-auto-click]="scene() === 'open' ? '' : null"
          (click)="iniciar()"
        ></button>
      </smz-gallery-case>
      <smz-gallery-case label="abre direto o último passo (showCurrentStep)">
        <button
          smzButton
          type="button"
          label="Ir para o último passo"
          variant="text"
          [attr.data-smz-auto-click]="scene() === 'last-step' ? '' : null"
          (click)="irParaUltimoPasso()"
        ></button>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class SmzUiGuidesGalleryEntryComponent {
  protected readonly scene = inject(SMZ_GALLERY_SCENE);
  protected readonly alvoNovo = ALVO_NOVO;
  protected readonly alvoFiltros = ALVO_FILTROS;
  protected readonly alvoExportar = ALVO_EXPORTAR;

  private readonly guides = inject(SmzUiGuidesService);
  private readonly dialogs = inject(SmzDialogsService);
  private readonly estado = guia();

  constructor() {
    inject(DestroyRef).onDestroy(() => this.dialogs.closeAll());
  }

  protected iniciar(): void {
    this.guides.start(this.estado);
  }

  protected irParaUltimoPasso(): void {
    this.estado.context.step = this.estado.steps.length;
    this.guides.showCurrentStep(this.estado);
  }
}
