import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';
import { SmzFormBuilder } from '../../../../../builders/smz-forms/form-builder';
import { SmzLoginBuilder } from '../../../../../builders/smz-login/state-builder';
import { SimpleEntity } from '../../../../../common/models/simple-named-entity';
import { SmzLoginState } from '../../../../smz-layouts/features/login/login-state';
import { SmzLoginModule } from '../../../../smz-layouts/features/login/login.module';
import { SmzGalleryCaseComponent } from '../../gallery-case.component';
import { SmzGallerySectionComponent } from '../../gallery-section.component';

interface Credenciais {
  tenant?: SimpleEntity<string>;
  username: string;
  password: string;
}

type Estado = SmzLoginState<Credenciais, Credenciais>;

const UNIDADES: SimpleEntity<string>[] = [
  { id: 'matriz', name: 'Matriz · São Paulo' },
  { id: 'filial-rj', name: 'Filial · Rio de Janeiro' },
  { id: 'filial-mg', name: 'Filial · Belo Horizonte' },
];

/** Logo fixo embutido: a entrada não depende dos arquivos de imagem do app hospedeiro. */
const LOGO = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 80">'
  + '<rect x="2" y="2" width="76" height="76" rx="12" fill="none" stroke="#64748b" stroke-width="4"/>'
  + '<path d="M22 54V26l18 18 18-18v28" fill="none" stroke="#64748b" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>'
  + '<text x="96" y="52" font-family="sans-serif" font-size="34" font-weight="700" fill="#64748b">Contábil</text>'
  + '</svg>'
);

function noop(): void {
  // Os botões extras do login da galeria não executam nada.
}

/**
 * A galeria nunca autentica: a ação de login é desligada no builder, e o seletor de "autenticado" passa a
 * responder sempre `false`, para o componente não disparar o logout do app hospedeiro ao iniciar.
 * Vários formulários na mesma página: nenhum deles rouba o foco ao carregar.
 */
function semAutenticacao(state: Estado): Estado {
  state.isAuthenticatedSelector = (): boolean => false;
  state.actions.login = null;
  state.form.behaviors.avoidFocusOnLoad = true;
  return state;
}

function builder(): SmzLoginBuilder<Credenciais, Credenciais> {
  return new SmzLoginBuilder<Credenciais, Credenciais>()
    .useCustomLogo(LOGO)
    .disableLoginActionCall()
    .setPayloadCallback((resposta) => resposta);
}

function padrao(): Estado {
  return semAutenticacao(builder().build());
}

function preenchido(): Estado {
  return semAutenticacao(builder()
    .setMessage('Entre com suas credenciais')
    .setLoginButtonLabel('ACESSAR')
    .setExtraInfo('<em>Esqueceu a senha? Procure o administrador do seu setor.</em>')
    .setLogoSize('large')
    .setForm(
      new SmzFormBuilder<Credenciais>()
        .enableSubmitOnEnter()
        .disableFlattenResponse()
        .group()
          .setLayout('EXTRA_SMALL', 12)
          .text('username', 'Usuário', 'maria.souza')
            .validators().required().input
            .group
          .password('password', 'Senha', 'Contabil2026')
            .validators().required().input
            .group
          .form
        .build()
    )
    .addButtons()
      .item('Entrar com certificado digital', 'fa-solid fa-id-card')
        .setCallback(noop)
        .menu
      .item('Solicitar acesso', 'fa-solid fa-user-plus')
        .setCallback(noop)
        .disable()
        .menu
      .back
    .build());
}

/** Mesmo formulário que `pages/login` monta quando o app usa seletor de unidade (tenant). */
function comUnidade(): Estado {
  return semAutenticacao(builder()
    .setMessage('Entre com suas credenciais')
    .setLogoSize('small')
    .setForm(
      new SmzFormBuilder<Credenciais>()
        .enableSubmitOnEnter()
        .disableFlattenResponse()
        .group()
          .setLayout('EXTRA_SMALL', 12)
          .dropdown('tenant', 'Unidade', UNIDADES, 'matriz')
            .validators().required().input
            .group
          .text('username', 'Usuário')
            .validators().required().input
            .group
          .password('password', 'Senha')
            .validators().required().input
            .group
          .form
        .build()
    )
    .build());
}

function semFormulario(): Estado {
  const state = semAutenticacao(builder()
    .setLogoSize('hero')
    .build());

  state.isFormVisible = false;

  return state;
}

/**
 * Galeria: `smz-ui-login` (cartão de login montado pelo `SmzLoginBuilder`, o mesmo que `pages/login` usa).
 *
 * O componente ocupa a tela inteira (`fixed inset-0`); cada caso o prende em um bloco com `transform` e altura
 * definidos por estilo (como a grade de `smz-gallery-section`), que vira o bloco de contenção do `fixed`. O logo é sempre o `useCustomLogo`: os tipos de logo do app
 * (`setLogoType`) dependem das imagens configuradas no layout do app hospedeiro.
 */
@Component({
  selector: 'smz-gallery-login-entry',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzLoginModule, SmzTemplateDirective, SmzGalleryCaseComponent, SmzGallerySectionComponent],
  host: { class: 'flex flex-col gap-8' },
  template: `
    <smz-gallery-section label="Formulário padrão do builder" [columns]="2">
      <smz-gallery-case label="vazio · botão desabilitado · logo médio">
        <div class="relative w-full overflow-hidden" [style.height.rem]="altura" [style.transform]="contencao">
          <smz-ui-login [state]="padrao"></smz-ui-login>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="preenchido · mensagem, rótulo do botão, botões extras (um desabilitado), informação extra · logo grande">
        <div class="relative w-full overflow-hidden" [style.height.rem]="altura" [style.transform]="contencao">
          <smz-ui-login [state]="preenchido"></smz-ui-login>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>

    <smz-gallery-section label="Formulário customizado e sem formulário" [columns]="2">
      <smz-gallery-case label="página de login com seletor de unidade · campos obrigatórios vazios · logo pequeno">
        <div class="relative w-full overflow-hidden" [style.height.rem]="altura" [style.transform]="contencao">
          <smz-ui-login [state]="comUnidade"></smz-ui-login>
        </div>
      </smz-gallery-case>
      <smz-gallery-case label="formulário oculto · template extra · logo hero">
        <div class="relative w-full overflow-hidden" [style.height.rem]="altura" [style.transform]="contencao">
          <smz-ui-login [state]="semFormulario">
            <ng-template smzTemplate="extra">
              <div class="flex flex-col items-center gap-2 p-6">
                <span class="text-ui-md text-ui-fg">Acesso pelo provedor de identidade da empresa.</span>
                <span class="text-ui-sm text-ui-fg-muted">Você será redirecionado para concluir a entrada.</span>
              </div>
            </ng-template>
          </smz-ui-login>
        </div>
      </smz-gallery-case>
    </smz-gallery-section>
  `,
})
export class LoginGalleryEntryComponent {
  /** Altura (rem) do bloco que contém cada tela de login. */
  protected readonly altura = 38;
  /** `transform` neutro: faz do bloco o contêiner do `fixed inset-0` do componente. */
  protected readonly contencao = 'translateX(0)';

  protected readonly padrao = padrao();
  protected readonly preenchido = preenchido();
  protected readonly comUnidade = comUnidade();
  protected readonly semFormulario = semFormulario();
}
