import { afterEveryRender, ChangeDetectionStrategy, Component, inject, viewChild } from '@angular/core';
import { Validators } from '@angular/forms';
import { of } from 'rxjs';
import { SMZ_COMPONENT_DEFAULTS, SmzComponentDefaults } from '@ngx-smz/ui-kit';
import { SmzFormBuilder } from '../../../../../builders/smz-forms/form-builder';
import { SimpleEntity } from '../../../../../common/models/simple-named-entity';
import { FormGroupComponent } from '../../../../smz-forms/features/form-group/form-group.component';
import { SmzForm } from '../../../../smz-forms/models/smz-forms';
import { NgxSmzFormsModule } from '../../../../smz-forms/smz-forms.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';
import { SMZ_GALLERY_SCENE } from '../../gallery.models';

type Resposta = Record<string, unknown>;

const SETORES: SimpleEntity<string>[] = [
  { id: 'contabilidade', name: 'Contabilidade' },
  { id: 'compras', name: 'Compras' },
  { id: 'juridico', name: 'Jurídico' },
  { id: 'rh', name: 'Recursos Humanos' },
];

const TURNOS: SimpleEntity<string>[] = [
  { id: 'manha', name: 'Manhã' },
  { id: 'tarde', name: 'Tarde' },
  { id: 'noite', name: 'Noite' },
];

const BENEFICIOS: SimpleEntity<string>[] = [
  { id: 'vale-refeicao', name: 'Vale-refeição' },
  { id: 'plano-saude', name: 'Plano de saúde' },
  { id: 'auxilio-creche', name: 'Auxílio-creche' },
];

/** A galeria mostra vários formulários na mesma página: nenhum deles deve roubar o foco ao carregar. */
function semFoco(form: SmzForm<Resposta>): SmzForm<Resposta> {
  form.behaviors.avoidFocusOnLoad = true;
  return form;
}

function texto(): SmzForm<Resposta> {
  return semFoco(new SmzFormBuilder<Resposta>()
    .group('Texto')
      .setLayout('EXTRA_SMALL', 12)
      .text('nome', 'Nome', 'Maria Souza')
        .group
      .text('apelido', 'Apelido (vazio)')
        .group
      .mask('cpf', 'CPF (máscara)', '123.456.789-09')
        .mask('999.999.999-99')
        .group
      .password('senha', 'Senha', 'Contabil2026')
        .enableToggleMask()
        .group
      .textArea('observacoes', 'Observações', 'Contratação aprovada na reunião de 10/03/2026.')
        .setRows(3)
        .group
      .form
    .build());
}

function numeros(): SmzForm<Resposta> {
  return semFoco(new SmzFormBuilder<Resposta>()
    .group('Números')
      .setLayout('EXTRA_SMALL', 12)
      .number('dependentes', 'Dependentes (inteiro)', 2)
        .group
      .number('horas', 'Horas mensais (fração, agrupamento, pt-BR)', 1760.5)
        .setFraction(1, 2)
        .useGrouping()
        .setLocale('pt-BR')
        .group
      .number('vazio', 'Número (vazio)')
        .group
      .currency('salario', 'Salário (moeda)', '6200.50')
        .group
      .form
    .build());
}

function selecao(): SmzForm<Resposta> {
  return semFoco(new SmzFormBuilder<Resposta>()
    .group('Seleção')
      .setLayout('EXTRA_SMALL', 12)
      .dropdown('setor', 'Setor (dropdown com limpar)', SETORES, 'contabilidade')
        .showClear()
        .group
      .dropdown('setorVazio', 'Setor (sem seleção)', SETORES)
        .group
      .multiselect('beneficios', 'Benefícios (multiselect)', BENEFICIOS, ['vale-refeicao', 'plano-saude'])
        .group
      .multiselect('beneficiosVazio', 'Benefícios (sem seleção)', BENEFICIOS)
        .group
      .form
    .build());
}

/**
 * Cena `checkbox-label`: o nome do checkbox aparece uma vez. Sem opção, fica ao lado da caixa (ou em cima, com o tema
 * `defaults.form.checkbox.labelPosition: 'above'`); `setLabelPosition` decide por campo; `hideLabel` o leva para o lado
 * da caixa e `useLabel` põe um texto próprio ao lado, com o nome em cima. O campo obrigatório mostra `*`, ajuda e erro.
 */
function rotuloCheckbox(): SmzForm<Resposta> {
  return semFoco(new SmzFormBuilder<Resposta>()
    .group('Rótulo do checkbox')
      .setLayout('EXTRA_SMALL', 12)
      .checkbox('aceite', 'Termo de uso (sem opção)', true)
        .group
      .checkbox('windows', 'Usar autenticação do windows')
        .validators().required().custom(Validators.requiredTrue).input
        .withHelp('Entra com o usuário do domínio, sem pedir senha.').input
        .group
      .checkbox('newsletter', 'Informativos (useLabel: texto ao lado da caixa)', false)
        .useLabel('Quero receber por e-mail')
        .group
      .checkbox('remoto', 'Trabalho remoto (hideLabel: nome ao lado da caixa)', false)
        .hideLabel()
        .group
      .checkbox('ferias', 'Férias coletivas (setLabelPosition: above)', false)
        .setLabelPosition('above')
        .group
      .form
    .build());
}

/** Monta um formulário da cena `checkbox-label` e marca (uma vez) os controles como tocados, para o erro aparecer. */
@Component({
  selector: 'smz-gallery-forms-checkbox-label-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgxSmzFormsModule],
  host: { class: 'flex w-full' },
  template: '<smz-form-group #grupo class="w-full" [config]="config" />',
})
export class SmzFormsCheckboxLabelFormComponent {
  protected readonly config: SmzForm<Resposta> = rotuloCheckbox();
  private readonly grupo = viewChild<FormGroupComponent>('grupo');
  private tocado = false;

  constructor() {
    afterEveryRender(() => {
      const form = this.grupo()?.viewdata?.form;

      if (this.tocado || form == null) return;

      this.tocado = true;

      for (const control of Object.values(form.controls)) {
        control.markAsTouched();
        control.updateValueAndValidity();
      }
    });
  }
}

/** O mesmo formulário com o padrão de tema `defaults.form.checkbox.labelPosition: 'above'`, só neste trecho da árvore. */
@Component({
  selector: 'smz-gallery-forms-checkbox-label-above',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzFormsCheckboxLabelFormComponent],
  host: { class: 'flex w-full' },
  providers: [
    {
      provide: SMZ_COMPONENT_DEFAULTS,
      useFactory: (): SmzComponentDefaults => {
        const parent = inject(SMZ_COMPONENT_DEFAULTS, { optional: true, skipSelf: true }) ?? {};
        const form = parent['form'] ?? {};
        const checkbox = (form['checkbox'] ?? {}) as Record<string, unknown>;

        return { ...parent, form: { ...form, checkbox: { ...checkbox, labelPosition: 'above' } } };
      },
    },
  ],
  template: '<smz-gallery-forms-checkbox-label-form />',
})
export class SmzFormsCheckboxLabelAboveComponent {}

function marcacao(): SmzForm<Resposta> {
  return semFoco(new SmzFormBuilder<Resposta>()
    .group('Marcação')
      .setLayout('EXTRA_SMALL', 12)
      .checkbox('aceite', 'Termo de uso (checkbox marcado)', true)
        .group
      .checkbox('newsletter', 'Receber informativos (checkbox desmarcado)', false)
        .group
      .switch('ativo', 'Ativo (switch ligado)', true)
        .group
      .switch('remoto', 'Trabalho remoto (switch desligado)', false)
        .group
      .radioGroup('turno', 'Turno (radio)', TURNOS, 'tarde')
        .group
      .checkboxGroup('grupo', 'Benefícios (grupo de checkbox)', BENEFICIOS, ['plano-saude'])
        .group
      .form
    .build());
}

function dataCorArquivo(): SmzForm<Resposta> {
  return semFoco(new SmzFormBuilder<Resposta>()
    .group('Data, cor e arquivo')
      .setLayout('EXTRA_SMALL', 12)
      .calendar('admissao', 'Admissão (data)', new Date(2026, 2, 15))
        .group
      .calendar('reuniao', 'Reunião (data e hora)', new Date(2026, 2, 16, 14, 30))
        .useDateAndTime()
        .group
      .calendar('entrada', 'Entrada (só hora)', new Date(2026, 2, 16, 8, 0))
        .useTimeOnly()
        .group
      .colorPicker('cor', 'Cor do setor', '#1E88E5')
        .group
      .file('contrato', 'Contrato (PDF)')
        .acceptPdf()
        .group
      .form
    .build());
}

function invalido(): SmzForm<Resposta> {
  return semFoco(new SmzFormBuilder<Resposta>()
    .group('Obrigatório e inválido')
      .setLayout('EXTRA_SMALL', 12)
      .text('nome', 'Nome')
        .validators().required().input
        .group
      .text('email', 'E-mail', 'maria.souza@')
        .validators().required().email().input
        .group
      .text('codigo', 'Código (3 a 6 caracteres)', 'AB')
        .validators().length(3, 6).input
        .group
      .number('idade', 'Idade (18 a 70)', 12)
        .validators().range(18, 70).input
        .group
      .dropdown('setor', 'Setor', SETORES)
        .validators().required().input
        .group
      .calendar('admissao', 'Admissão')
        .validators().required().input
        .group
      .textArea('justificativa', 'Justificativa')
        .validators().required().input
        .group
      .form
    .build());
}

function obrigatorioIntocado(): SmzForm<Resposta> {
  return semFoco(new SmzFormBuilder<Resposta>()
    .group('Obrigatório (ainda não tocado)')
      .setLayout('EXTRA_SMALL', 12)
      .text('nome', 'Nome')
        .validators().required().input
        .group
      .dropdown('setor', 'Setor', SETORES)
        .validators().required().input
        .group
      .checkbox('aceite', 'Termo de uso', false)
        .validators().required().input
        .group
      .form
    .build());
}

function desabilitado(): SmzForm<Resposta> {
  return semFoco(new SmzFormBuilder<Resposta>()
    .group('Desabilitado')
      .setLayout('EXTRA_SMALL', 12)
      .text('nome', 'Nome', 'Maria Souza')
        .disable()
        .group
      .number('dependentes', 'Dependentes', 2)
        .disable()
        .group
      .dropdown('setor', 'Setor', SETORES, 'compras')
        .disable()
        .group
      .multiselect('beneficios', 'Benefícios', BENEFICIOS, ['plano-saude'])
        .disable()
        .group
      .calendar('admissao', 'Admissão', new Date(2026, 2, 15))
        .disable()
        .group
      .checkbox('aceite', 'Termo de uso', true)
        .disable()
        .group
      .switch('ativo', 'Ativo', true)
        .disable()
        .group
      .radioGroup('turno', 'Turno', TURNOS, 'manha')
        .disable()
        .group
      .textArea('observacoes', 'Observações', 'Cadastro bloqueado para edição.')
        .disable()
        .group
      .form
    .build());
}

function colunas(): SmzForm<Resposta> {
  return semFoco(new SmzFormBuilder<Resposta>()
    .group('Identificação')
      .setLayout('EXTRA_SMALL', 12)
      .text('nome', 'Nome', 'Maria Souza')
        .setLayout('EXTRA_SMALL', 6)
        .group
      .text('email', 'E-mail', 'maria.souza@empresa.com.br')
        .setLayout('EXTRA_SMALL', 6)
        .group
      .mask('cpf', 'CPF', '123.456.789-09')
        .mask('999.999.999-99')
        .setLayout('EXTRA_SMALL', 4)
        .group
      .calendar('nascimento', 'Nascimento', new Date(1990, 6, 21))
        .setLayout('EXTRA_SMALL', 4)
        .group
      .number('dependentes', 'Dependentes', 2)
        .setLayout('EXTRA_SMALL', 4)
        .group
      .form
    .group('Contrato')
      .setLayout('EXTRA_SMALL', 6)
      .dropdown('setor', 'Setor', SETORES, 'juridico')
        .setLayout('EXTRA_SMALL', 12)
        .group
      .currency('salario', 'Salário', '7450.75')
        .setLayout('EXTRA_SMALL', 12)
        .group
      .form
    .group('Preferências')
      .setLayout('EXTRA_SMALL', 6)
      .radioGroup('turno', 'Turno', TURNOS, 'noite')
        .setLayout('EXTRA_SMALL', 12)
        .group
      .switch('remoto', 'Trabalho remoto', true)
        .setLayout('EXTRA_SMALL', 12)
        .group
      .form
    .group()
      .setLayout('EXTRA_SMALL', 12)
      .textArea('observacoes', 'Observações (grupo sem nome, largura total)', 'Contratação aprovada na reunião de 10/03/2026.')
        .setRows(2)
        .group
      .form
    .build());
}

/** Cena `extras`: ícones de ajuda e de aviso no rótulo (o aviso é calculado depois de o formulário ler os valores). */
function rotulos(): SmzForm<Resposta> {
  return semFoco(new SmzFormBuilder<Resposta>()
    .group('Rótulo com ajuda e aviso')
      .setLayout('EXTRA_SMALL', 12)
      .text('centroCusto', 'Centro de custo', 'CC-2041')
        .withHelp('Código do centro de custo informado pela Contabilidade.').input
        .group
      .text('ramal', 'Ramal', '12')
        .withConditionalTooltip(() => 'O ramal informado tem menos de 4 dígitos.').input
        .group
      .form
    .build());
}

/** Cena `text-button`: campo de texto com botão na mesma linha, na severidade padrão (primária) e em outra. */
function textoComBotao(): SmzForm<Resposta> {
  return semFoco(new SmzFormBuilder<Resposta>()
    .group('Campo de texto com botão')
      .setLayout('EXTRA_SMALL', 12)
      .textButton('cep', 'CEP', '20040-020', () => of({ isValid: true }))
        .useLabel('Buscar')
        .setPlaceholder('00000-000')
        .group
      .textButton('cupom', 'Cupom (severidade danger, só ícone)', 'PROMO10', () => of({ isValid: true }))
        .useIcon('fa-solid fa-magnifying-glass')
        .setSeverity('danger')
        .group
      .form
    .build());
}

/** Cena `extras`: conteúdo com variáveis e campo de arquivo desabilitado. */
function extras(): SmzForm<Resposta> {
  return semFoco(new SmzFormBuilder<Resposta>()
    .group('Conteúdo com variáveis e arquivo desabilitado')
      .setLayout('EXTRA_SMALL', 12)
      .contentMask('saudacao', 'Saudação (conteúdo com variáveis)', 'Olá, {{nome}}. Seu cadastro no setor {{setor}} foi aprovado.')
        .group
      .contentMask('assinatura', 'Assinatura (desabilitado)', 'Atenciosamente, {{responsavel}}.')
        .disable()
        .group
      .file('contrato', 'Contrato (arquivo desabilitado)')
        .acceptPdf()
        .disable()
        .group
      .form
    .build());
}

/**
 * Galeria: `smz-form-group` montado pelo `SmzFormBuilder`, um formulário por família de controle.
 *
 * As mensagens de erro só aparecem em controle tocado (`showErrorsMethod: 'touched'`) e o formulário não tem
 * input para isso: a entrada marca os controles do formulário inválido como tocados depois de renderizar.
 */
@Component({
  selector: 'smz-gallery-smz-forms-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgxSmzFormsModule, SmzGalleryCaseComponent, SmzGallerySectionComponent, SmzFormsCheckboxLabelFormComponent, SmzFormsCheckboxLabelAboveComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    @if (scene() === 'checkbox-label') {
      <smz-gallery-section label="Rótulo do checkbox" [columns]="2">
        <smz-gallery-case label="padrão do componente (inline): sem opção, obrigatório, useLabel, hideLabel, setLabelPosition">
          <smz-gallery-forms-checkbox-label-form />
        </smz-gallery-case>
        <smz-gallery-case label="tema: defaults.form.checkbox.labelPosition 'above'">
          <smz-gallery-forms-checkbox-label-above />
        </smz-gallery-case>
      </smz-gallery-section>
    } @else if (scene() === 'text-button') {
      <smz-gallery-section label="Campo de texto com botão" [columns]="2">
        <smz-gallery-case label="botão na linha do campo, mesma altura · primária (padrão) e danger">
          <smz-form-group class="w-full" [config]="textoComBotao" />
        </smz-gallery-case>
      </smz-gallery-section>
    } @else if (scene() === 'extras') {
      <smz-gallery-section label="Rótulo com ícones, conteúdo com variáveis e arquivo desabilitado" [columns]="1">
        <smz-gallery-case label="ajuda e aviso no rótulo · content mask habilitado e desabilitado · arquivo desabilitado">
          <smz-form-group class="w-full" [config]="rotulos" />
          <smz-form-group class="w-full" [config]="extras" />
        </smz-gallery-case>
      </smz-gallery-section>
    } @else {
    <smz-gallery-section label="Famílias de controle" [columns]="2">
      <smz-gallery-case label="texto, máscara, senha e área de texto">
        <smz-form-group class="w-full" [config]="texto" />
      </smz-gallery-case>
      <smz-gallery-case label="número e moeda">
        <smz-form-group class="w-full" [config]="numeros" />
      </smz-gallery-case>
      <smz-gallery-case label="dropdown e multiselect">
        <smz-form-group class="w-full" [config]="selecao" />
      </smz-gallery-case>
      <smz-gallery-case label="checkbox, switch, radio e grupo de checkbox">
        <smz-form-group class="w-full" [config]="marcacao" />
      </smz-gallery-case>
      <smz-gallery-case label="calendário, cor e arquivo">
        <smz-form-group class="w-full" [config]="dataCorArquivo" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Validação e desabilitado" [columns]="3">
      <smz-gallery-case label="obrigatório · não tocado (sem mensagem)">
        <smz-form-group class="w-full" [config]="obrigatorioIntocado" />
      </smz-gallery-case>
      <smz-gallery-case label="inválido · tocado (mensagens de erro)">
        <smz-form-group #formInvalido class="w-full" [config]="invalido" />
      </smz-gallery-case>
      <smz-gallery-case label="desabilitado">
        <smz-form-group class="w-full" [config]="desabilitado" />
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Layout em colunas" [columns]="1">
      <smz-gallery-case label="grupos nomeados lado a lado e campos em 2 e 3 colunas">
        <smz-form-group class="w-full" [config]="colunas" />
      </smz-gallery-case>
    </smz-gallery-section>
    }
  `,
})
export class SmzFormsGalleryEntryComponent {
  protected readonly texto: SmzForm<Resposta> = texto();
  protected readonly numeros: SmzForm<Resposta> = numeros();
  protected readonly selecao: SmzForm<Resposta> = selecao();
  protected readonly marcacao: SmzForm<Resposta> = marcacao();
  protected readonly dataCorArquivo: SmzForm<Resposta> = dataCorArquivo();
  protected readonly obrigatorioIntocado: SmzForm<Resposta> = obrigatorioIntocado();
  protected readonly invalido: SmzForm<Resposta> = invalido();
  protected readonly desabilitado: SmzForm<Resposta> = desabilitado();
  protected readonly colunas: SmzForm<Resposta> = colunas();
  protected readonly rotulos: SmzForm<Resposta> = rotulos();
  protected readonly extras: SmzForm<Resposta> = extras();
  protected readonly textoComBotao: SmzForm<Resposta> = textoComBotao();
  protected readonly scene = inject(SMZ_GALLERY_SCENE);

  private readonly formularioInvalido = viewChild<FormGroupComponent>('formInvalido');
  private tocado = false;

  constructor() {
    afterEveryRender(() => this.tocarInvalidos());
  }

  /** Marca (uma vez) os controles do formulário inválido como tocados, para as mensagens de erro aparecerem. */
  private tocarInvalidos(): void {
    const form = this.formularioInvalido()?.viewdata?.form;

    if (this.tocado || form == null) {
      return;
    }

    this.tocado = true;

    for (const control of Object.values(form.controls)) {
      control.markAsTouched();
      control.updateValueAndValidity();
    }
  }
}
