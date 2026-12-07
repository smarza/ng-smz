import { SmzTokenGroup, token } from '../token.models';
import { color, dimension, duration, fontWeight, number, shadow } from './helpers';

/** Tamanho de fonte de um nível de título (`h1` a `h6`) do conteúdo da casca. */
const heading = (level: number, value: string): SmzTokenGroup => ({
  fontSize: dimension(value, `Tamanho de fonte do título de nível ${level} (h${level}) no conteúdo da casca.`),
});

/**
 * Tokens da casca do `@ngx-smz/layout` (`resources/layout/layout.scss`, `app-topbar`, `app-sidebar`, `app-menu` e
 * `app-footer`): topbar, sidebar, menu lateral, rodapé, máscara, pré-carregamento e a tipografia global do conteúdo.
 *
 * O que só existe abaixo do ponto de quebra do menu (991px), como o menu móvel da topbar, lê semânticos direto: a
 * galeria não tem como mostrar uma regra que depende da largura da viewport. O ponto de quebra em si é literal,
 * porque uma media query não lê variável CSS. As páginas de erro têm grupo próprio (`layoutErrors`).
 */
export const LAYOUT_TOKENS = {
  root: {
    fontSize: token(
      'dimension',
      '{text.md}',
      'Tamanho de fonte da raiz do documento (`html`), a base de todo `rem` do app. Segue `text.md` por padrão; um app ' +
        'com raiz própria (por exemplo `14px`) a fixa aqui sem mexer em `text.md`. O valor do tema não passa pela ' +
        'conversão de `base.rootFontSize` e `base.scale` (sai como está); o padrão acompanha `text.md`, que passa.',
      { $unscaled: true },
    ),
  },
  fontFamily: token('fontFamily', '\'Lato\', sans-serif', 'Família de fonte da casca, aplicada em `body`.'),
  lineHeight: number('1.2', 'Altura de linha base da casca, aplicada em `body`; as peças com altura de linha própria não a herdam.'),
  duration: duration('0.2s', 'Duração do deslize da sidebar, da área principal e da topbar ao abrir e fechar o menu.'),
  focus: {
    outlineColor: color('{color.focus}', 'Cor do contorno de foco do logotipo e das ações da topbar.'),
    ringWidth: dimension('2px', 'Espessura do contorno de foco do logotipo e das ações da topbar.'),
    shadow: shadow('none', 'Sombra de foco do logotipo e das ações da topbar e, por dentro, dos itens do menu lateral.'),
  },
  floating: {
    shadow: shadow(
      '0px 3px 5px rgba(0, 0, 0, 0.02), 0px 0px 2px rgba(0, 0, 0, 0.05), 0px 1px 4px rgba(0, 0, 0, 0.08)',
      'Sombra das partes flutuantes da casca: sidebar em modo overlay e menu móvel da topbar.',
    ),
  },
  mask: {
    background: color('rgb(0 0 0 / 0.4)', 'Fundo da máscara que cobre o conteúdo com o menu móvel aberto.'),
  },
  topbar: {
    height: dimension('4rem', 'Altura da topbar; a área principal e a sidebar começam abaixo dela.'),
    background: color('{color.surface.1}', 'Fundo da topbar.'),
    brand: {
      fontSize: dimension('1.5rem', 'Tamanho de fonte do logotipo e do nome do app na topbar.'),
      fontWeight: fontWeight('500', 'Peso de fonte do logotipo e do nome do app na topbar.'),
      color: color('{color.fg.default}', 'Texto do logotipo e do nome do app na topbar.'),
      radius: dimension('{radius.card}', 'Raio do link do logotipo na topbar (aparece no contorno de foco).'),
      logo: {
        maxHeight: dimension('2.25rem', 'Altura máxima da imagem do logotipo (`logoPath`) na topbar.'),
        minHeight: dimension('2rem', 'Altura mínima da imagem do logotipo (`logoPath`) na topbar.'),
      },
    },
    title: {
      fontSize: dimension('1.25rem', 'Tamanho de fonte do título da página na topbar.'),
      fontWeight: fontWeight('500', 'Peso de fonte do título da página na topbar.'),
      color: color('{color.fg.default}', 'Texto do título da página na topbar.'),
    },
    separator: {
      borderColor: color('{color.line.default}', 'Cor do separador vertical entre a marca e a navegação da topbar.'),
    },
    action: {
      size: dimension('2.5rem', 'Largura e altura de uma ação da topbar.'),
      radius: dimension('50%', 'Raio de uma ação da topbar.'),
      color: color('{color.fg.default}', 'Ícone de uma ação da topbar.'),
      duration: duration('{duration.default}', 'Duração da transição de fundo de uma ação da topbar.'),
      hover: {
        background: color('{color.surface.3}', 'Fundo de uma ação da topbar sob o ponteiro.'),
      },
      icon: {
        fontSize: dimension('1.25rem', 'Tamanho do ícone de uma ação da topbar.'),
      },
      label: {
        fontSize: dimension('1rem', 'Tamanho de fonte do rótulo de uma ação da topbar (visível só no menu móvel, onde o ícone usa o mesmo tamanho).'),
      },
    },
    avatar: {
      radius: dimension('{radius.pill}', 'Raio do avatar de perfil na topbar.'),
      size: dimension('2rem', 'Largura e altura do avatar de perfil na topbar.'),
    },
    profile: {
      fontSize: dimension('{text.md}', 'Tamanho de fonte da mensagem e do nome do usuário ao lado do perfil na topbar.'),
      fontWeight: fontWeight('500', 'Peso de fonte da mensagem e do nome do usuário ao lado do perfil na topbar.'),
      color: color('{color.fg.default}', 'Texto da mensagem e do nome do usuário ao lado do perfil na topbar, e a seta do perfil (`showCaret`).'),
      icon: {
        fontSize: dimension(
          '{layout.topbar.action.icon.fontSize}',
          'Tamanho do ícone de perfil na topbar. Segue o ícone das ações por padrão (o alternador de menu e as outras ações não mudam com ele).',
        ),
      },
    },
  },
  sidebar: {
    width: dimension('20rem', 'Largura da sidebar; no menu estático, a área principal recua essa largura mais a margem.'),
    background: color('{color.surface.2}', 'Fundo da sidebar.'),
    radius: dimension('{radius.card}', 'Raio da sidebar.'),
    overlay: {
      borderColor: color('{color.line.default}', 'Cor da borda direita da sidebar em modo overlay.'),
      duration: duration('0.4s', 'Duração do deslize da sidebar em modo overlay e no menu móvel.'),
    },
    slim: {
      width: dimension('6rem', 'Largura da sidebar no menu slim (só ícones); a área principal recua essa largura mais a margem.'),
    },
    horizontal: {
      height: dimension('4rem', 'Altura da barra do menu horizontal, abaixo da topbar; a área principal começa abaixo dela.'),
      paddingX: dimension('2rem', 'Espaçamento horizontal interno da barra do menu horizontal, antes do primeiro e depois do último grupo.'),
      shadow: shadow('none', 'Sombra da barra do menu horizontal.'),
    },
  },
  menu: {
    group: {
      fontSize: dimension('0.857rem', 'Tamanho de fonte do título de um grupo do menu lateral.'),
      fontWeight: fontWeight('700', 'Peso de fonte do título de um grupo do menu lateral.'),
      color: color('{color.fg.default}', 'Texto do título de um grupo do menu lateral.'),
    },
    item: {
      color: color('{color.fg.default}', 'Texto e ícone de um item do menu lateral.'),
      radius: dimension('{radius.card}', 'Raio de um item do menu lateral.'),
      duration: duration('{duration.default}', 'Duração das transições de um item do menu lateral (fundo, sombra e giro da seta).'),
      hover: {
        background: color('{color.surface.3}', 'Fundo de um item do menu lateral sob o ponteiro.'),
      },
      active: {
        color: color('{color.primary.default}', 'Texto e ícone do item do menu lateral da rota ativa.'),
        fontWeight: fontWeight('700', 'Peso de fonte do item do menu lateral da rota ativa.'),
      },
      toggler: {
        fontSize: dimension('75%', 'Tamanho da seta de um item do menu lateral com submenu.'),
      },
    },
    submenu: {
      radius: dimension('{radius.card}', 'Raio da lista de um submenu do menu lateral.'),
    },
    horizontal: {
      gap: dimension('0.5rem', 'Espaço entre os grupos da raiz na barra do menu horizontal.'),
      item: {
        paddingX: dimension('1rem', 'Espaçamento horizontal interno de um grupo da raiz na barra do menu horizontal.'),
        paddingY: dimension('0.75rem', 'Espaçamento vertical interno de um grupo da raiz na barra do menu horizontal.'),
        open: {
          color: color(
            '{layout.menu.item.color}',
            'Texto e ícone de um grupo da raiz com o painel aberto no menu horizontal. Segue a cor dos itens por padrão; ' +
              'o `new-athena` usava a cor da rota ativa (`{layout.menu.item.active.color}`). O grupo da rota ativa mantém a cor ativa.',
          ),
        },
        active: {
          background: color(
            'transparent',
            'Fundo do item ativo da raiz (grupo da rota ativa) na barra do menu horizontal. Sob o ponteiro vale o fundo de hover.',
          ),
          indicator: {
            borderWidth: dimension(
              '0',
              'Espessura do indicador do item ativo da raiz no menu horizontal: traço na largura do item, encostado na base da barra. ' +
                'Sem indicador por padrão; o `new-athena` usava `2px`.',
            ),
            borderColor: color('{layout.menu.item.active.color}', 'Cor do indicador do item ativo da raiz no menu horizontal.'),
          },
        },
      },
      submenu: {
        minWidth: dimension('15rem', 'Largura mínima do painel de um grupo da raiz no menu horizontal.'),
      },
    },
  },
  content: {
    maxWidth: dimension(
      'none',
      'Largura máxima do conteúdo das páginas (`.layout-main`), centralizado quando a área é mais larga. Padrão `none`: ' +
        'largura inteira em qualquer resolução. Com um valor (por exemplo `1504px`), vale em qualquer largura de tela, em ' +
        'todos os modos de menu e com o `contentPadding` por rota. Até a 21.11.0 o conteúdo tinha `1504px` fixos a partir de 1960px.',
    ),
  },
  footer: {
    background: color('transparent', 'Fundo do rodapé. Transparente por padrão: o rodapé mostra o fundo da área principal.'),
    paddingX: dimension('0', 'Espaçamento horizontal interno do rodapé (entre a borda e o logotipo da esquerda e as imagens da direita).'),
    paddingY: dimension('1rem', 'Espaçamento vertical interno do rodapé.'),
    image: {
      minWidth: dimension('auto', 'Largura mínima de cada imagem de `rightSideImages`. Com `0`, as imagens encolhem em vez de passar da borda do rodapé quando falta espaço.'),
    },
    borderColor: color('{color.line.default}', 'Cor da linha superior do rodapé.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte da versão e do copyright no rodapé.'),
    fontWeight: fontWeight('500', 'Peso de fonte da versão e do copyright no rodapé.'),
  },
  paragraph: {
    lineHeight: number('{text.leading}', 'Altura de linha dos parágrafos (`p`) no conteúdo da casca.'),
  },
  heading: {
    fontWeight: fontWeight('700', 'Peso de fonte dos títulos (h1 a h6) no conteúdo da casca.'),
    lineHeight: number('{text.leading}', 'Altura de linha dos títulos (h1 a h6) no conteúdo da casca.'),
    color: color('{color.fg.default}', 'Texto dos títulos (h1 a h6) no conteúdo da casca.'),
    h1: heading(1, '2.5rem'),
    h2: heading(2, '2rem'),
    h3: heading(3, '1.75rem'),
    h4: heading(4, '1.5rem'),
    h5: heading(5, '1.25rem'),
    h6: heading(6, '1rem'),
  },
  mark: {
    background: color('#fff8e1', 'Fundo de texto marcado (`mark`) no conteúdo da casca.'),
  },
  blockquote: {
    borderColor: color('#90a4ae', 'Cor da barra lateral de uma citação (`blockquote`) no conteúdo da casca.'),
  },
  card: {
    background: color('{color.surface.1}', 'Fundo do cartão de conteúdo (`.card`) da casca.'),
    radius: dimension('{radius.card}', 'Raio do cartão de conteúdo (`.card`) da casca.'),
  },
  preloader: {
    background: color('#edf1f5', 'Fundo da tela de pré-carregamento do app.'),
    color: color('{color.primary.default}', 'Cor dos anéis da tela de pré-carregamento.'),
    radius: dimension('50%', 'Raio dos anéis da tela de pré-carregamento.'),
    borderWidth: dimension('1em', 'Espessura dos anéis da tela de pré-carregamento.'),
    overlay: {
      background: color(
        'rgb(0 0 0 / 0.5)',
        'Fundo do loader da casca (`app-loader`) depois da carga inicial (carregamento global do core ou `show()`): ' +
          'camada translúcida sobre a página, que segue bloqueando cliques. Na carga inicial vale `layout.preloader.background`.',
      ),
    },
    box: {
      background: color('{color.surface.1}', 'Fundo da caixa do loader da casca (`app-loader`).'),
      borderColor: color('{color.line.default}', 'Cor da borda da caixa do loader da casca.'),
      radius: dimension('{radius.pill}', 'Raio da caixa do loader da casca.'),
      shadow: shadow('{shadow.overlay}', 'Sombra da caixa do loader da casca.'),
    },
    spinner: {
      background: color('{color.primary.default}', 'Fundo do círculo do indicador (`cube` ou `square`) do loader da casca.'),
      color: color('{color.primary.contrast}', 'Cor dos cubos e do quadrado do indicador do loader da casca.'),
      radius: dimension('{radius.pill}', 'Raio do círculo do indicador do loader da casca.'),
    },
    title: {
      fontSize: dimension('{text.xl}', 'Tamanho de fonte do título do loader da casca.'),
      fontWeight: fontWeight('700', 'Peso de fonte do título do loader da casca.'),
      color: color('{color.fg.default}', 'Texto do título do loader da casca.'),
    },
    message: {
      fontSize: dimension('{text.md}', 'Tamanho de fonte da mensagem do loader da casca.'),
      color: color('{color.fg.muted}', 'Texto da mensagem do loader da casca.'),
    },
  },
  assistance: {
    button: {
      size: dimension('3.5rem', 'Largura e altura do botão flutuante da assistência.'),
      background: color('{color.primary.default}', 'Fundo do botão flutuante da assistência.'),
      color: color('{color.primary.contrast}', 'Ícone do botão flutuante da assistência.'),
      radius: dimension('{radius.pill}', 'Raio do botão flutuante da assistência.'),
      shadow: shadow('{shadow.overlay}', 'Sombra do botão flutuante da assistência.'),
      icon: {
        fontSize: dimension('1.5rem', 'Tamanho do ícone do botão flutuante da assistência.'),
      },
    },
  },
} satisfies SmzTokenGroup;
