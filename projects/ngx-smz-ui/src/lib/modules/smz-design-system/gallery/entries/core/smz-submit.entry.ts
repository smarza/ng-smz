import { afterNextRender, ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, inject, viewChildren } from '@angular/core';
import { SmzFormsResponse } from '../../../../smz-forms/models/smz-forms';
import { SmzSubmitState } from '../../../../smz-submit/smz-submit';
import { SmzSubmitComponent } from '../../../../smz-submit/smz-submit.component';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface Cadastro {
  nome: string;
  setor: string;
}

interface Caso {
  rotulo: string;
  force: string;
  salvar: string;
  descartar: string;
  iconeSalvar: string;
  iconeDescartar: string;
  resposta: SmzFormsResponse<Cadastro>;
}

const DADOS: Cadastro = { nome: 'Maria Souza', setor: 'Contabilidade' };

const VALIDO_COM_ALTERACOES: SmzFormsResponse<Cadastro> = { data: DADOS, isValid: true, hasUnsavedChanges: true };
const INVALIDO_COM_ALTERACOES: SmzFormsResponse<Cadastro> = { data: { nome: '', setor: 'Contabilidade' }, isValid: false, hasUnsavedChanges: true };
const SEM_ALTERACOES: SmzFormsResponse<Cadastro> = { data: DADOS, isValid: true, hasUnsavedChanges: false };

function caso(rotulo: string, resposta: SmzFormsResponse<Cadastro>, parcial: Partial<Caso> = {}): Caso {
  return {
    rotulo,
    resposta,
    force: '',
    salvar: 'Salvar',
    descartar: 'Descartar',
    iconeSalvar: 'fa-solid fa-check',
    iconeDescartar: 'fa-solid fa-xmark',
    ...parcial,
  };
}

function noop(): void {
  // O "desfazer" da galeria não altera nada.
}

/**
 * Galeria: `smz-ui-submit` (par salvar / descartar ligado ao estado de um formulário).
 *
 * O componente só mostra os botões depois de receber uma resposta do formulário (`response`), e o estado dos
 * botões vem dela: salvar exige formulário válido e com alterações; descartar exige alterações. A entrada
 * grava em cada instância uma resposta fixa, sem formulário e sem temporizador, e desliga o bloqueio de
 * interface (`useBlockUi`), que travaria o resto do app enquanto houvesse alterações.
 */
@Component({
  selector: 'smz-gallery-smz-submit-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzSubmitComponent, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Estado do formulário" [columns]="3">
      @for (item of estados; track item.rotulo) {
        <smz-gallery-case [label]="item.rotulo" [force]="item.force" target="button">
          <smz-ui-submit
            [state]="estado"
            [useBlockUi]="false"
            [saveLabel]="item.salvar"
            [resetLabel]="item.descartar"
            [saveIcon]="item.iconeSalvar"
            [resetIcon]="item.iconeDescartar"
          ></smz-ui-submit>
        </smz-gallery-case>
      }
    </smz-gallery-section>

    <smz-gallery-section label="Rótulos e ícones" [columns]="3">
      @for (item of rotulos; track item.rotulo) {
        <smz-gallery-case [label]="item.rotulo">
          <smz-ui-submit
            [state]="estado"
            [useBlockUi]="false"
            [saveLabel]="item.salvar"
            [resetLabel]="item.descartar"
            [saveIcon]="item.iconeSalvar"
            [resetIcon]="item.iconeDescartar"
          ></smz-ui-submit>
        </smz-gallery-case>
      }
    </smz-gallery-section>
  `,
})
export class SmzSubmitGalleryEntryComponent {
  protected readonly estado: SmzSubmitState = {
    statusChanges: new EventEmitter<SmzFormsResponse<Cadastro>>(),
    undoChanges: noop,
  };

  protected readonly estados: Caso[] = [
    caso('válido com alterações · salvar e descartar habilitados', VALIDO_COM_ALTERACOES),
    caso('inválido com alterações · salvar desabilitado', INVALIDO_COM_ALTERACOES),
    caso('sem alterações · os dois desabilitados', SEM_ALTERACOES),
    caso('hover no salvar', VALIDO_COM_ALTERACOES, { force: 'hover' }),
    caso('foco no salvar', VALIDO_COM_ALTERACOES, { force: 'focus-visible' }),
  ];

  protected readonly rotulos: Caso[] = [
    caso('só ícones (sem rótulo)', VALIDO_COM_ALTERACOES, { salvar: '', descartar: '' }),
    caso('rótulos customizados', VALIDO_COM_ALTERACOES, { salvar: 'Gravar cadastro', descartar: 'Desfazer alterações' }),
    caso('ícones customizados', VALIDO_COM_ALTERACOES, { iconeSalvar: 'fa-solid fa-floppy-disk', iconeDescartar: 'fa-solid fa-rotate-left' }),
  ];

  private readonly botoes = viewChildren(SmzSubmitComponent);
  private readonly cdr = inject(ChangeDetectorRef);

  constructor() {
    // As instâncias seguem a ordem do template: primeiro os casos de estado, depois os de rótulo.
    afterNextRender(() => {
      const casos = [...this.estados, ...this.rotulos];

      this.botoes().forEach((botao, indice) => {
        botao.response = casos[indice].resposta;
      });

      this.cdr.markForCheck();
    });
  }
}
