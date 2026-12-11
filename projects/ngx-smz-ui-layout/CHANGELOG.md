# Changelog — @ngx-smz/layout

Pacote **@ngx-smz/layout** (código-fonte em `projects/ngx-smz-ui-layout`). Formato: [Keep a Changelog](https://keepachangelog.com), [SemVer](https://semver.org).

**Histórico antigo** (monólito do repositório): [`docs/CHANGELOG-legacy-unified.md`](../../docs/CHANGELOG-legacy-unified.md) — pesquisar por **`@ngx-smz/layout`** / **layout**.

[Unreleased]

### Documentação

- **`AI.md`: seção "Workarounds and reporting"** e uma linha no `llms.txt`. Diz ao agente de um app consumidor para não contornar o `@ngx-smz/layout` por fora (CSS contra o DOM interno, `::ng-deep`, `!important`, `as any`, `setTimeout`, patch) antes de decidir se a correção é da lib ou do app, o que um relato precisa trazer e como instalar o plugin `smz`, que faz a triagem e abre o issue. Sem mudança de código.

[21.12.0] - 2026-12-07

Sai junto com `@ngx-smz/ui-kit` `21.12.0` e `@ngx-smz/core` `21.12.0`. Os peers `@ngx-smz/ui-kit` e `@ngx-smz/core` passam a `>=21.12.0 <22.0.0` (o token `layout.content.maxWidth` está no catálogo do kit `21.12.0`). Mudança visível: a largura do conteúdo em telas a partir de 1960px (smarza/ng-smz#159).

### Adicionado

- **Largura máxima do conteúdo pelo tema**: token `layout.content.maxWidth` (`--smz-layout-content-max-width`, padrão `none`), aplicado como `max-width` de `.layout-main`, com o conteúdo centralizado na área principal, em qualquer largura de tela. Vale em todos os modos de menu e com o `contentPadding` por rota, que continua em `.layout-main`, dentro do limite. No tema: `components: { layout: { content: { maxWidth: '1504px' } } }`; em CSS: `--smz-layout-content-max-width: 1504px`. Para desligar o limite: `none` (smarza/ng-smz#159).
- Galeria: cena `content-max-width` na entrada `layout-shell` (smarza/ng-smz#159).

### Alterado (mudança visível)

- **Conteúdo com a largura inteira em qualquer resolução.** Até a 21.11.0, `resources/layout/_responsive.scss` fixava `.layout-main` em `width: 1504px` com margens automáticas a partir de 1960px de viewport (abaixo disso, largura inteira), com valores literais: ao passar de 1959px para 1960px o conteúdo encolhia cerca de 450px, e num monitor de 2560px sobravam perto de 1000px vazios. A regra sai: sem configuração o conteúdo ocupa a área principal inteira em qualquer largura. Para recuperar um resultado parecido com o antigo, defina `layout.content.maxWidth: '1504px'` no tema; o limite agora vale em qualquer largura de tela, não só a partir de 1960px (abaixo de 1960px, com o menu estático, a área já é quase do tamanho do limite). `.layout-main` passa a ter `width: 100%` e margens laterais automáticas: uma classe de margem horizontal em `contentStyleClass` (`mx-4`, `m-2`) passa a conflitar com elas (o conteúdo transborda ou perde a margem, conforme a ordem das folhas); use padding (`contentPadding` ou `px-*`) em vez de margem (smarza/ng-smz#159).

### Corrigido

- **Indicador do item ativo no menu horizontal não aparecia.** O traço de `layout.menu.horizontal.item.active.indicator.borderWidth` / `.borderColor` (21.11.0, smarza/ng-smz#149) era um `::after` do `a` do item, posicionado abaixo dele até a base da barra; o `a` tem `overflow: hidden` por causa do `smzRipple`, e como a barra (`layout.sidebar.horizontal.height`, `4rem` por padrão) é mais alta que o item, o traço ficava fora da caixa e era recortado. Agora o grupo da raiz (`li`) ocupa a altura da barra, com o `a` centrado nela como antes, e o traço é uma sombra interna na base do `li`: aparece encostado na base da barra, na largura do item. O painel do grupo passa a começar na base da barra (`top: 100%`), e não logo abaixo do `a`, onde cobria o traço do grupo aberto: desce alguns pixels, a metade da diferença entre a altura da barra e a do item. O ripple e os modos estático, overlay e slim não mudam; com `borderWidth` `0` (padrão) nada é desenhado (smarza/ng-smz#158).
- **`gallery-stage.scss`**: a caixa do palco da galeria lê `--smz-fg` e `--smz-surface-0` em vez dos aliases legados `--text-color` e `--surface-ground` (mesmos valores, definidos pela própria folha), que o verificador de tema acusava (smarza/ng-smz#161).
- Galeria: a cena `layout-menu/horizontal-active-indicator` saía vazia. O `div` que troca os tokens ficava numa linha flex sem largura, e a barra (fixa no palco) não lhe dava largura, então o palco media zero; a captura de referência da 21.11.0 não mostrava nem a barra. O `div` passa a ter largura total e a cena mostra a barra padrão de `4rem`, mais alta que o item, com o traço na base; referência visual regravada (smarza/ng-smz#158).

[21.11.0] - 2026-12-07

Sai junto com `@ngx-smz/ui-kit` `21.11.0` e `@ngx-smz/core` `21.11.0`. Os peers `@ngx-smz/ui-kit` e `@ngx-smz/core` passam a `>=21.11.0 <22.0.0`.

### Adicionado

- **Indicador e fundo do item ativo no menu horizontal** do `<app-layout>`: o item ativo da raiz (grupo da rota ativa, ou item da raiz que é a rota) ganha um traço na largura do item, encostado na base da barra, com `layout.menu.horizontal.item.active.indicator.borderWidth` (padrão `0`, sem indicador) e `layout.menu.horizontal.item.active.indicator.borderColor` (padrão `{layout.menu.item.active.color}`), e fundo com `layout.menu.horizontal.item.active.background` (padrão `transparent`; sob o ponteiro vale `layout.menu.item.hover.background`). Para o visual do `new-athena`: `indicator.borderWidth: '2px'`. Sem mudança visível com o padrão (smarza/ng-smz#149).
- Galeria: cena `horizontal-active-indicator` na entrada `layout-menu` (smarza/ng-smz#149).

[21.10.1] - 2026-12-01

Documentação para agentes de IA, sem mudança em runtime. Sai junto com `@ngx-smz/core` `21.10.3` e `@ngx-smz/ui-kit` `21.10.1` (smarza/ng-smz#125).

### Adicionado

- **`AI.md` e `llms.txt` no pacote**, no formato do ui-kit: estilos no `angular.json`, `content` do Tailwind, métodos de `configureSmzUILayout()`, app mínimo completo, campos da topbar, slots, menu lateral e claims, modos de menu, rodapé, `data.layout` por rota, loader, toast, assistência, páginas de erro, ponteiro para os tokens `layout.*` e o que nunca fazer.


[21.10.0] - 2026-11-29

Versão estável da linha `21.10.0-next.*` (épica smarza/ng-smz#89, "Design System SMZ", validada em dois apps consumidores), para quem vem da `21.2.1`. O layout passa a seguir a versão dos outros dois pacotes e sai junto com `@ngx-smz/ui-kit` `21.10.0` e `@ngx-smz/core` `21.10.0`. O resumo do kit está no [CHANGELOG da raiz](../../CHANGELOG.md) e o do core no [CHANGELOG do core](../ngx-smz-ui/CHANGELOG.md); o detalhe de cada pré-release continua abaixo, em "Histórico das pré-releases".

### Adicionado

- **Casca no contrato de tema**: tokens `layout.*` e `layoutErrors.*` (topbar, sidebar, menu lateral, horizontal e slim, rodapé, máscara, tipografia do conteúdo, raiz do documento, loader e páginas de erro). O padrão de cada token reproduz o valor que estava fixo.
- **Modos de menu** `horizontal` e `slim` e largura da sidebar pela configuração: `.withMenu({ menuMode, sidebarWidth, sidebarSlimWidth })`. Os painéis do menu horizontal e do slim ficam dentro da viewport, e a barra horizontal rola quando os grupos não cabem.
- **Slots** `headerExtras` (e as variantes `headerExtrasLandscape`/`headerExtrasPortrait`) e `footerExtras` por `ng-template smzTemplate`.
- **Topbar**: nome do usuário e mensagem no perfil (`username`, `profileMessage`), sino de notificações do core (`showNotifications`), `showPageTitle`, `showSeparator`, `showCaret` no perfil e `showThemeEditor` (botão do editor de tema do core).
- **Rodapé**: texto livre dos dois lados (`leftSideText`, `rightSideText`) e imagens de marca (`rightSideImages`, `rightSideImageStyleClass`).
- **Loader, toast e assistência montados pela casca**, só quando pedidos: `.withLoader()`, `.withToast()`, `.withAssistance()`. Com `.withLoader()` o loader acompanha o carregamento global do core; `LayoutLoaderService` soma as fontes (`initial`, `explicit`, `global`).
- **Layout por rota**: `data.layout` com `mode` (`full`, `menu-only`, `topbar-only`, `none`), `hideFooter`, `contentPadding` e `contentStyleClass`.
- **Galeria**: `SMZ_LAYOUT_GALLERY_ENTRIES` registra as peças da casca na galeria de referência do core; `resources/layout/gallery-stage.scss` para mostrar a galeria fora de `<app-layout>`.

### Alterado (pode exigir ajuste no app)

- **`peerDependencies`**: entram `@ngx-smz/ui-kit` e `@ngx-smz/core` (`>=21.10.0-0 <22.0.0`) e `@ngxs/store` (`>=21.0.0 <22.0.0`, a casca importa a `Store`). A `21.2.1` não declarava peers.
- **PrimeNG removido**: a casca usa os componentes do `@ngx-smz/ui-kit`.
- **`.layout-main`** usa `flex: 1 1 0` (antes `1 1 auto`): um filho com `height: 100%` passa a ocupar a área de conteúdo inteira.
- **Vocabulário antigo** (`--surface-a`…`--surface-f`, `--surface-ground`, `--surface-section` em `legacy-layout.scss`) segue o tema e o modo escuro; no claro, `--surface-ground` passa de `#f1f5f9` para a superfície 0 do tema (`#f8fafc` no preset padrão). A casca não lê mais variáveis legadas.
- **Menu**: folha com `items: []` é tratada como link, não como grupo; `queryParams` de item viram parâmetros de matriz, como nos layouts do core; o grupo ativo do menu horizontal é calculado a partir do destino completo do `routerLink`.
- **Gaveta do menu horizontal** abaixo de 992px começa abaixo da topbar; o popup do perfil abre abaixo da topbar; o botão "⋮" só aparece com itens.
- **Antes da primeira navegação** a casca respeita `data.layout` da rota inicial (antes caía em `mode: 'full'`).
- `provideSmzLayoutLogging()` é opcional (sem ele o log fica desligado).
- Com o editor de tema acoplado, topbar, sidebar, barra horizontal e assistência recuam a largura do painel.

### Corrigido

- **[varejo-101-dark-inicial] `darkTheme: true` no valor inicial de `withLayout` era ignorado** (smarza/ng-smz#101). O `LayoutService` só aplicava o modo nas mudanças seguintes do signal, então um app que restaura `darkTheme: true` do storage abria claro, com o alternador da topbar no estado "escuro". Agora o primeiro valor com `darkTheme: true` aplica o modo escuro sem transição (a classe `app-dark` no `<html>`, a mesma do alternador); as mudanças seguintes mantêm a transição. Sem `darkTheme`, o primeiro valor não mexe no documento (o modo claro pode vir do `SmzThemeService` ou do `index.html`). Cena nova `layout-shell` › `dark-initial` na galeria e `e2e/layout/shell-dark-initial.spec.ts`.

### Depreciado

- `<app-configurator>`, `<app-floating-configurator>` e `Topbar.showConfigurator`: use `SmzUiBuilder.enableThemeEditor()` com `Topbar.showThemeEditor`, e `SmzUiBuilder.enableEndUserTheme()` com `<smz-end-user-theme-panel />`.
- Os layouts `athena`, `new-athena` e `hephaestus` do core, `legacy-layout.scss` e as variáveis legadas saem na 22.0; a substituição é `<app-layout>`.

### Como atualizar

1. Atualize os três pacotes juntos para `21.10.0` e instale `@ngxs/store` se o app ainda não tiver (passos do kit no [CHANGELOG da raiz](../../CHANGELOG.md), "Como atualizar").
2. Siga `docs/design-system/migracao-layout.md` para trocar os layouts do core por `<app-layout>`: configuração campo a campo, slots, dados de rota, estilos e o que muda de propósito.
3. Converta o tema com `npx smz-theme migrate <theme.css>`; as sobrescritas da casca viram tokens `layout.*` (`npx smz-theme migrate --overrides <folha.scss>`).
4. Referência para agentes: `node_modules/@ngx-smz/ui-kit/AI.md`.

### Histórico das pré-releases

As entradas abaixo são as pré-releases que compõem a `21.10.0`, da mais nova para a mais antiga.

### 21.10.0-next.38 — painéis do menu horizontal e do slim dentro da viewport (smarza/ng-smz#101)

Os ids entre colchetes são os do relato do consumidor.

### Corrigido

- **[varejo-101-submenu-borda] Painel de um grupo do menu horizontal passava da borda direita da viewport.** O painel abria sempre alinhado à borda esquerda do grupo: com oito grupos a 992px, o último começava em x=833 e o painel (`layout.menu.horizontal.submenu.minWidth` em `18rem`, 252px com a raiz em 14px) ia até x=1085, com 93px fora da tela, inclusive as setas dos itens com subnível; com o padrão `15rem` também passava. Agora `AppMenuitem.positionFlyout()` mede o painel aberto: alinhado à esquerda do grupo quando cabe (a posição de antes, sem mudança); senão, alinhado à borda direita do grupo; se ainda não couber, empurrado para dentro da viewport com uma folga de 8px. O cálculo roda ao abrir, na criação (`expanded`), a cada rolagem da barra e, novo, a cada redimensionamento da janela (`(window:resize)` do `app-menu`) e a cada mudança de tamanho do painel (`ResizeObserver`, que cobre a abertura por clique e os subníveis que expandem). Os subníveis de um painel (item com filhos dentro dele) abrem em acordeão dentro do próprio painel, então ficam na mesma caixa contida; um painel mais alto que o espaço abaixo da barra passa a rolar na vertical (`max-height` e `overflow-y: auto` em `_menu.scss`) em vez de passar da borda de baixo.
- **[varejo-101-submenu-borda] Menu slim: mesma contenção.** O painel de um item (`left: 100%`, `top: 100%`, aberto por clique, `:hover` ou `:focus-within`) abre para cima, terminando no topo do item, quando não cabe abaixo do rótulo; passando da borda direita, ou sem espaço em nenhum dos lados, é empurrado para dentro da viewport. Mais alto que a viewport, rola. Cabendo, a posição do CSS fica como está.

Sem token novo; nenhuma captura existente da galeria muda (o palco da galeria não chega à borda da viewport, então não há cena nova). Testes novos em `e2e/layout/shell-horizontal-overflow.spec.ts`, a 992px: o painel do último de oito grupos fica dentro da viewport e alinhado à borda direita do grupo, também depois de redimensionar a janela; o painel do menu slim perto da borda de baixo abre para cima, dentro da viewport.

### 21.10.0-next.37 — alinhamento de versão (smarza/ng-smz#101)

Sem mudança no layout: sobe junto com `@ngx-smz/ui-kit` e `@ngx-smz/core` (`varejo-101-pares-e-login`, o fundo da página de login pronta do core segue `login.page.background`; detalhes no CHANGELOG do core).

### 21.10.0-next.36 — menu horizontal, raiz do documento e topbar do app vindo do `new-athena` (smarza/ng-smz#101)

Relato do segundo app consumidor (layout `new-athena` com menu horizontal, oito grupos na raiz, `html` em 14px) migrado na `next.34`. Os ids entre colchetes são os do relato. O padrão de cada token novo reproduz o visual de hoje; nenhuma captura existente da galeria muda.

### Corrigido

- **[varejo-101-menu-horizontal] Grupos que não cabem na barra.** A partir de 992px, com grupos demais, o último era cortado na borda direita, sem rolagem nem quebra. A barra (`.layout-menu` dentro do painel horizontal) passa a rolar na horizontal: nenhum grupo é cortado nem quebra de linha, e o foco pelo teclado rola o grupo para a vista (`scroll-padding-inline` igual ao espaçamento da barra). Os grupos da raiz deixam de ser posicionados: o painel de cada grupo tem como referência a barra (`.layout-sidebar`), fora da área que rola, e por isso abre inteiro, sem ser cortado pela rolagem. `AppMenuitem.positionFlyout()` alinha o `left` do painel à borda do grupo descontada a rolagem, ao abrir, na criação (`expanded`) e a cada rolagem da barra (`MenuFlyoutController.repositionAll()`, chamado pelo `(scroll)` do `app-menu`); o painel continua logo abaixo do grupo, como antes. O espaçamento horizontal da barra sai do `.layout-sidebar` e entra no `.layout-menu` (mesma posição dos grupos).
- **[varejo-101-altura-conteudo] Altura da área de conteúdo.** `.layout-main` usava `flex: 1 1 auto`: esticado pelo `.layout-main-container`, mas com base indefinida, um filho com `height: 100%` ficava da altura do próprio conteúdo (no app consumidor, a 1500x950, área de 789px e filho de 501px: conteúdo centralizado na vertical ia para o topo e áreas de rolagem internas não enchiam a tela). Agora `flex: 1 1 0`, como o `.layout-content-container` do `new-athena`: o filho ocupa a área toda. O mínimo automático do item mantém o conteúdo mais alto que a tela crescendo a página, com o rodapé depois dele. Nenhuma captura existente muda (todos os modos de menu e de layout por rota). Teste novo `e2e/layout/shell-content-height.spec.ts` (filho com `height: 100%` em `static`, `overlay`, `horizontal`, `slim`, `full`, `menu-only` e `topbar-only`, e conteúdo alto com o rodapé depois).

### Adicionado

- [varejo-101-menu-horizontal] Tokens da barra do menu horizontal, antes literais em `_menu.scss`: **`layout.sidebar.horizontal.paddingX`** (`2rem`), **`layout.menu.horizontal.gap`** (`0.5rem`), **`layout.menu.horizontal.item.paddingX`** (`1rem`) e **`layout.menu.horizontal.item.paddingY`** (`0.75rem`); **`layout.sidebar.horizontal.shadow`** (`none`); **`layout.menu.horizontal.submenu.minWidth`** (`15rem`, largura mínima do painel de um grupo).
- [varejo-101-menu-horizontal] **`layout.menu.horizontal.item.open.color`** (padrão `{layout.menu.item.color}`): cor de um grupo da raiz com o painel aberto. No `new-athena` o grupo aberto ficava na cor ativa; para reproduzir, `'{layout.menu.item.active.color}'`. O grupo da rota ativa mantém a cor ativa.
- [varejo-101-raiz-14px] **`layout.root.fontSize`** (padrão `{text.md}`): `html` lê o token em vez de `text.md` direto, então nada muda para quem não o define. Um app com raiz de 14px e escala própria (`text.md: '1rem'`) fixa `components.layout.root.fontSize: '14px'` e a tela deixa de crescer 14%. O valor do tema não passa pela conversão de `base.rootFontSize` e `base.scale` (campo novo `$unscaled` no catálogo, ver CHANGELOG da raiz). O nome pedido no relato (`layout.rootFontSize`) não segue a regra de que o último segmento é a propriedade; a variável CSS é a mesma, `--smz-layout-root-font-size`.
- [varejo-101-topbar] **`layout.topbar.brand.logo.maxHeight`** (`2.25rem`) e **`layout.topbar.brand.logo.minHeight`** (`2rem`): altura da imagem do logotipo, antes `max-h-9 min-h-8` (agora `max-h-ui-layout-topbar-brand-logo-max` e `min-h-ui-layout-topbar-brand-logo-min`).
- [varejo-101-topbar] **`layout.topbar.profile.icon.fontSize`** (padrão `{layout.topbar.action.icon.fontSize}`): tamanho do ícone de perfil, separado do alternador de menu e das outras ações (o botão do ícone ganha a classe `layout-topbar-profile-icon`). **`layout.topbar.avatar.size`** (`2rem`): largura e altura do avatar, antes `w-8 h-8`.
- [varejo-101-topbar] **`showCaret`** no recurso de perfil (`Topbar.features[]`), padrão `false`: com `true`, uma seta `fa-angle-down` depois do avatar ou do ícone (`.layout-topbar-profile-caret`, `data-smz-part="profile-caret"`), na cor de `layout.topbar.profile.color`, que também abre o menu, como no `new-athena`.

- [varejo-101-tipografia] **`layout.paragraph.lineHeight`** e **`layout.heading.lineHeight`** (padrão `{text.leading}` nos dois, o valor de hoje): altura de linha de `p` e de `h1`…`h6` no conteúdo da casca, antes `var(--smz-leading)` direto. `layout.heading.lineHeight` atende também o pedido `m10-f15b`. Têm efeito na cena `content` de `layout-shell`, sem mudar a captura.

Cenas novas: `horizontal-overflow` (oito grupos em uma barra estreita, com e sem painel aberto) e `horizontal-open-root` (grupo aberto fora da rota ativa) na entrada `layout-menu`; `content-root` (caixa marcada com `data-smz-gallery-layout-root`, que lê `layout.root.fontSize` como `html`) na entrada `layout-shell`; `profile-caret` na entrada `layout-topbar`. Os demais tokens novos têm efeito nas cenas que já existiam.

### Documentação

- [varejo-101-raiz-14px] `docs/design-system/migracao-layout.md`: seção nova "Raiz do documento em 14px com escala própria".
- [varejo-101-menu-horizontal] [varejo-101-topbar] "O que muda de propósito": linhas novas para o grupo aberto do menu horizontal, a barra que rola e a seta do perfil (opcional, `showCaret`); a linha de logotipo cita os tokens de altura.
- [varejo-101-tipografia] Seção nova "Regras de elemento que o layout antigo impunha": `html`/`body` em 14px, peso e altura de linha dos títulos, parágrafos, cor de link (sem token: documentado), `.card` global da casca e a posição do nome do checkbox para quem vinha da `next.32`/`next.33`.
- [varejo-101-doc-sidebar] Seções 3 e 5 do guia: o que `MenuHelperService.bindNavigationMenuToSidebar` faz em cada caminho (correção no CHANGELOG do core).
- Passo 1 do guia (e "Verify with the gallery" do `AI.md` do kit): depois do `npm install` de uma versão nova das bibliotecas, reiniciar o `ng serve` que estiver rodando, que continua servindo o JavaScript anterior da biblioteca (o CSS atualiza).

### 21.10.0-next.35 — loader da casca segue o carregamento global do core (smarza/ng-smz#101)

Os ids entre colchetes são os do relato do consumidor. Nenhuma captura existente da galeria muda.

### Corrigido

- **[m10-f16] Loader da casca durante as requisições.** O loader de `.withLoader()` só aparecia até a primeira navegação: ninguém na casca lia `ApplicationSelectors.globalIsLoading` do `@ngx-smz/core`, que o interceptor de requisições pendentes liga (`StartGlobalLoading`) para as requisições com `loadingBehavior: 'global'` e desliga (`StopGlobalLoading`) depois da última, e que o `smz-ui-global-loader` dos layouts legados seguia. Agora o `<app-loader>` se inscreve nesse estado (só existe com `.withLoader()`; sem ele nada muda e a store não é lida). Sem a store do NGXS ou sem o estado `application` registrado, a casca não falha e o loader segue com as outras fontes.
- **Fontes do loader somadas.** `LayoutLoaderService` passa a guardar quem pede o loader (`LayoutLoaderSource`: `initial`, `explicit`, `global`) e `visible` vale `true` enquanto qualquer fonte pede. `hide()` desfaz só o `show()` do app: não esconde mais o loader inicial nem o do carregamento global, e o fim do carregamento global não esconde um `show()`. O `timeout` de `show(timeout)` e o de `withLoader({ timeout })` valem cada um só para a sua fonte. O contorno do app (inscrever-se em `globalIsLoading` e chamar `show()`/`hide()`, com `skip(1)` para não esconder o loader de entrada) deixa de ser necessário. Método novo `setGlobal(active)`, usado pelo `<app-loader>`.
- **[m10-f16] Fundo translúcido depois da carga inicial.** Com o fundo opaco de `layout.preloader.background` (o natural na carga inicial), a página sumia durante o carregamento global. Quando o loader está visível só por carregamento global ou `show()` (a carga inicial já terminou), ele usa o token novo **`layout.preloader.overlay.background`** (padrão `rgb(0 0 0 / 0.5)`): camada escura translúcida sobre a página, com a caixa animada no centro, que continua bloqueando cliques, como no layout legado. Enquanto a carga inicial está ativa vale `layout.preloader.background`, sem mudança. O `[data-smz-part="loader"]` recebe `data-state="initial"` ou `data-state="overlay"`; `LayoutLoaderService.overlay` (signal novo) diz qual vale.
- `@ngxs/store` (`>=21.0.0 <22.0.0`, o mesmo intervalo do core) entra nas `peerDependencies`, porque a casca passa a importar a `Store`.

Cenas novas na entrada `layout-shell`: `loader-sources` (casca com roteador próprio ainda sem navegar e botões que despacham `StartGlobalLoading`/`StopGlobalLoading`, chamam `show()`/`hide()` e encerram a primeira navegação) e `loader-overlay` (loader de um `show()` depois da carga inicial, com `layout.preloader.overlay.background`). Nas cenas `loader`, `loader-square` e `pending-navigation` o palco da galeria passa a prender o loader na carga inicial (antes era um `show()`), para que continuem com o fundo de sempre. Teste em `e2e/layout/shell-loader-sources.spec.ts` (fontes somadas e troca entre os dois fundos).

### Documentação

- `docs/design-system/migracao-layout.md`: a linha "Loader durante requisições" diz que a casca segue o carregamento global do core com `.withLoader()`; `loader.globalLoaderPendingTimeout` continua no `SmzUiBuilder` (lido pelo interceptor) e não é o `timeout` de `.withLoader()`.

### 21.10.0-next.34 — alinhamento de versão (smarza/ng-smz#101)

Sem mudança no layout: sobe junto com `@ngx-smz/ui-kit` e `@ngx-smz/core` (f13, checkbox do formulário com o nome ao lado da caixa e `defaults.form.checkbox.labelPosition`; f14, tokens `dataInfo.*` e `button.<tamanho>.iconOnly.rounded.height`). O token novo `dataInfo.title.fontSize` tem como padrão `{layout.heading.h3.fontSize}`, o tamanho de `h3` da casca. As capturas `forms-6-*` e a geometria `page-forms-*` de `e2e/layout` foram regravadas de propósito pelo novo padrão do checkbox.

### 21.10.0-next.33 — casca comparada com as telas do `new-athena` no app consumidor (smarza/ng-smz#101)

Diferenças vistas na comparação de capturas do app migrado do `new-athena` (menu horizontal). Nenhuma captura existente da galeria muda; as regras novas valem abaixo de 992px ou com um popup aberto, estados que as capturas não tinham.

### Corrigido

- **Menu horizontal: grupo da rota ativa.** Com `routerLink` em texto (`'/templates'`), `AppMenuitem` lia `routerLink[0]` (`'/'`) para saber se a rota era a do item: na home todos esses itens contavam como ativos e o último grupo ficava destacado; na própria rota, nenhum. O item agora monta o destino a partir dos mesmos comandos do link (texto ou lista, com os `queryParams` como parâmetros de matriz) e usa as opções do `routerLinkActive` (`routerLinkActiveOptions` do item, também na forma `{ exact }`). Cena nova `horizontal-string-links` na entrada `layout-menu`; teste em `e2e/layout/shell-consumer-regressions.spec.ts`.
- **Gaveta do menu horizontal abaixo de 992px.** A gaveta e a máscara cobriam a topbar, alternador incluído. No menu `horizontal`, como no `new-athena`, elas começam abaixo da topbar (`layout.topbar.height`), que continua à vista e clicável; rota sem topbar mantém a gaveta na altura toda. Os outros modos não mudam. Linha nova em "O que muda de propósito" do guia de migração.
- **Botão "⋮" da topbar.** O botão do menu móvel das ações aparecia abaixo de 992px mesmo sem `menuItems`; agora só existe quando há itens para mostrar.
- **Popup do perfil.** O menu de perfil abria logo abaixo do gatilho, que fica centralizado na topbar, e cobria a parte de baixo da barra. Ele passa a abrir abaixo da topbar, alinhado com o gatilho (`ui-menu.showBelow()`, novo no kit). Um novo clique no gatilho continua fechando o popup.

### Documentação

- `docs/design-system/migracao-layout.md`: o texto do rodapé usa peso `500` e `{text.md}` (padrões de `layout.footer.fontWeight` e `layout.footer.fontSize`, que reproduzem a casca nova anterior aos tokens), mais forte que o `.copyright` do `new-athena` (peso normal, `0.875rem`). O padrão não muda, porque mudaria as capturas do rodapé; o app que quer o visual antigo informa `layout.footer.fontWeight: '400'` e `layout.footer.fontSize: '0.875rem'` no tema.

### 21.10.0-next.32 — o que o app consumidor ainda precisava de CSS próprio (smarza/ng-smz#101)

Os ids entre colchetes são os do relato do consumidor. O padrão de cada token e opção nova reproduz o de hoje; nenhuma captura existente muda.

### Adicionado

- [f5] **`layout.lineHeight`** (`1.2`): altura de linha de `body`, que era fixa em `_core.scss` (a exceção do gate em `scripts/design-system-inventory.mjs` saiu). O palco da galeria aplica o token só na caixa marcada com `data-smz-gallery-layout-body`; cena nova `content-body` na entrada `layout-shell`.
- [f8] **`Topbar.showPageTitle`** (padrão `true`) esconde o título da página (`data.title`) na topbar, como o `new-athena`, e **`Topbar.showSeparator`** (padrão `true`) esconde o separador depois da marca. O separador continua aparecendo só quando há algo depois dele (botão voltar ou título visível): com `showPageTitle: false` e sem `showBackButton`, ele some junto. Cena nova `page-title` na entrada `layout-topbar`; linha nova em "O que muda de propósito" do guia de migração.
- [f9] **Rodapé**: `layout.footer.background` (`transparent`), `layout.footer.paddingX` (`0`) e `layout.footer.paddingY` (`1rem`). Com o `paddingX` do tema, o logotipo da esquerda e as imagens da direita deixam de encostar na borda. Cena nova `background-padding` na entrada `layout-footer`.
- [f9] **`layout.footer.image.minWidth`** (`auto`): largura mínima de cada imagem de `rightSideImages`. Com `0` no tema, as imagens encolhem em vez de passar da borda do rodapé quando falta espaço. Não virou o padrão porque encolher muda duas capturas existentes do rodapé (`layout-footer-texts-and-images` e `layout-footer-slot`, cujo palco é estreito); a cena `background-padding` mostra o rodapé estreito com o token em `0`.

### Documentação

- [f7] `docs/design-system/migracao-layout.md`: as três condições para remover `legacy-layout.scss` (core 21.10.0-next.32 ou mais novo, nenhum layout legado do core em uso e nenhuma leitura do vocabulário antigo no app), com a busca sugerida.

### 21.10.0-next.31 — correções da validação no app consumidor (smarza/ng-smz#101)

### Corrigido

Relatos da validação no app consumidor (smarza/ng-smz#101):

- **Casca antes da primeira navegação**: o `RouteLayoutService` lia a rota antes de haver rota ativa e a casca caía em `mode: 'full'`; até o primeiro `NavigationEnd` (cerca de 1 s com um guard assíncrono) topbar, sidebar, rodapé e os slots `headerExtras*`/`footerExtras` eram criados, mesmo com a rota inicial em `data.layout.mode: 'none'` (login), e um componente de slot fazia requisição autenticada na tela de login. Agora, enquanto nenhuma navegação terminou (`RouteLayoutService.pending`), a casca monta só o `router-outlet`, o loader e o toast. A espera acaba em `NavigationEnd`, `NavigationSkipped`, `NavigationError` ou em um `NavigationCancel` que não é seguido de outra navegação (redirecionamento e navegação substituída continuam esperando). `RouteLayoutService.set(...)` encerra a espera e continua tendo prioridade. Com `withEnabledBlockingInitialNavigation()` nada muda. Cena nova `pending-navigation` na entrada `layout-shell` da galeria e `e2e/layout/shell-pending-navigation.spec.ts`; nenhuma captura existente mudou.
- **Folha de menu com `items: []`** (forma dos menus que vêm de uma API e do `MenuHelperService.setMenu` do core) era desenhada como grupo: `<a>` sem `routerLink`, seta de submenu e `<ul>` vazio, e o clique não navegava. O `app-menuitem` só trata como grupo um item com `items.length > 0`, no template e no clique (vale para os menus `static`, `overlay`, `horizontal` e `slim`).
- **`queryParams` de item de menu como parâmetros de matriz**, como nos layouts do core (`new Navigate([link, item.queryParams])` do `menuItemAction` do `new-athena`): `/query;queryType=Query;group=Piping` em vez de `/query?queryType=Query&group=Piping`, que abria vazias as páginas que leem parâmetros de matriz. A rota ativa desses itens compara os parâmetros de matriz exatamente (`matrixParams: 'exact'`), e itens da mesma rota com parâmetros diferentes deixam de ficar `active-route` juntos; um `routerLinkActiveOptions` do item continua valendo. `routerLink` em texto ou lista. Itens sem `queryParams` não mudam. Cena nova `menu-from-api` na entrada `layout-menu` e `e2e/layout/menu-items-from-api.spec.ts`.
- **`provideSmzLayoutLogging()` opcional**: sem ele o `<app-layout>` lançava NG0201 (`No provider found for SMZ_LAYOUT_LOGGING_CONFIG`, via `NavigationService` -> `LoggingService`) e a topbar não aparecia. O token `SMZ_LAYOUT_LOGGING_CONFIG` passa a ter um padrão com o log desligado; `provideSmzLayoutLogging()` continua valendo.

### 21.10.0-next.30 — botão do editor de tema na topbar (smarza/ng-smz#100)

### Adicionado

- **`Topbar.showThemeEditor`**: botão na topbar que abre o editor de tema do `@ngx-smz/core`. Só aparece quando o app ligou o editor com `SmzUiBuilder.enableThemeEditor()`.

### Alterado

- Com o painel do editor acoplado à lateral, a topbar, a sidebar, a barra do menu horizontal e a assistência recuam a largura do painel, em vez de ficarem por baixo dele. Sem o editor aberto nada muda.

### Depreciado

- **`<app-configurator>`, `AppFloatingConfigurator` (`<app-floating-configurator>`) e `Topbar.showConfigurator`**: passam a ser um atalho depreciado do editor de tema. Use `SmzUiBuilder.enableThemeEditor()` com `Topbar.showThemeEditor`, e `SmzUiBuilder.enableEndUserTheme()` com `<smz-end-user-theme-panel />` para o usuário final. Na primeira vez em que o configurador é criado em modo de desenvolvimento, o console avisa. Comportamento e visual não mudaram.

### 21.10.0-next.29 — casca no contrato de tema e paridade com os layouts do core (smarza/ng-smz#99)

### Adicionado

- **Tokens `layout.*` e `layoutErrors.*`**: topbar (altura, fundo, marca, título, ações, perfil, separador), sidebar (largura, fundo, sombra), menu lateral, rodapé, máscara, tipografia do conteúdo, pré-carregamento e páginas de erro. O padrão de cada token reproduz o valor que estava fixo.
- **Modos de menu** `horizontal` (barra abaixo da topbar; vira a gaveta abaixo de 992px) e `slim` (só ícones, com rótulo e submenu ao lado), e **largura da sidebar pela configuração**: `.withMenu({ menuMode, sidebarWidth, sidebarSlimWidth })`.
- **Slots por template** em `<app-layout>`: `headerExtras` (com as variantes `headerExtrasLandscape` e `headerExtrasPortrait`) e `footerExtras`, por `ng-template smzTemplate`.
- **Rodapé** com texto livre dos dois lados (`leftSideText`, `rightSideText`) e lista de imagens de marca (`rightSideImages`, `rightSideImageStyleClass`).
- **Perfil** com nome do usuário e mensagem (`features[].username`, `profileMessage`: valor fixo, Signal ou Observable) e **sino de notificações** do core na topbar (`showNotifications`).
- **Loader inicial, toast e assistência montados pela casca**, só quando pedidos: `.withLoader()`, `.withToast()`, `.withAssistance()`. `LayoutLoaderService` mostra e esconde o loader por código.
- **Layout por rota**: `data.layout` com `mode` (`full`, `menu-only`, `topbar-only`, `none`), `hideFooter`, `contentPadding` e `contentStyleClass`.
- Páginas da casca na galeria de referência para tudo isso.

### Alterado

- **Sem mudança visual para quem não mexe na configuração**: todo recurso novo nasce desligado e as capturas existentes da galeria não mudaram.
- **Configurador** (`app-configurator`): as paletas vêm dos primitivos do tema e a escolha é aplicada pelo motor de tema. Ele deixa de apagar as variáveis `--smz-*` que outra parte do app tenha definido. O fundo do painel passa a seguir o modo do app, e não a preferência do sistema.
- **Variáveis do vocabulário antigo** (`--surface-a`…`--surface-f`, `--surface-ground`, `--surface-section`, em `legacy-layout.scss`) seguem o tema e o modo escuro, em vez de um hexadecimal fixo. No modo claro, `--surface-ground` passa de `#f1f5f9` para a superfície 0 do tema (`#f8fafc` no preset padrão).
- A casca não lê mais as variáveis legadas; `html` usa o tamanho de texto do tema (continua 14px no preset padrão).

### Removido

- Classes de transição do Vue em `_menu.scss`, as variáveis `--code-background` e `--code-color` (ninguém as lia) e a regra `.landing-wrapper`, que era do app de origem do template.
- Constante interna `PRIMARY_PALETTES` (não fazia parte da API pública).

### Diferente dos layouts antigos, de propósito

- O menu `slim` mostra só o ícone, com rótulo e submenu ao lado; o `hephaestus` mostrava o rótulo embaixo do ícone.
- O painel de assistência é mais simples (modo do menu, tema escuro e um componente do app).
- O texto do perfil some abaixo de 992px.
- Ficam sem equivalente por enquanto: o dock (pendente de confirmação de uso), o ícone configurável do botão de menu, o título da página em maiúsculas e o loader automático durante requisições. O guia de migração lista cada caso e o que fazer.

### 21.10.0-next.28

- Versão alinhada aos outros pacotes. Sem mudança funcional; a migração da casca para tokens `layout.*` vem na próxima versão (smarza/ng-smz#99).

### Adicionado

- **Design System / galeria da casca (smarza/ng-smz#97)**: `SMZ_LAYOUT_GALLERY_ENTRIES` registra na galeria de referência do `@ngx-smz/core` as peças da casca (shell nos modos de menu, topbar, menu lateral, rodapé e páginas de erro): `{ provide: SMZ_GALLERY_ENTRIES, multi: true, useValue: SMZ_LAYOUT_GALLERY_ENTRIES }`. App que mostra a galeria sem usar `<app-layout>` como casca importa `resources/layout/gallery-stage.scss`, que aplica os estilos da casca só dentro do palco da galeria.

### Alterado

- **Tipagens (sem mudança de comportamento, ng-smz#61)**: `LoggingService`/`ScopedLogger` recebem `message?: unknown, ...optionalParams: unknown[]` em vez de `any`; `provideSmzUILayout` passa a ter uma única assinatura com `resolveHasClaim` opcional (mesmas chamadas); `LayoutService.overlayOpen$` é `Observable<null>`; `AppLayout.menuOutsideClickListener` é `(() => void) | null`. Membros sem modificador ganham `public`.
[21.2.1] - 2026-10-23

### Alterado

- Versão publicada junto com `@ngx-smz/core` `21.8.1`. Sem mudanças funcionais no layout.

[21.2.0] - 2026-09-09

### Adicionado

- **`LayoutConfig.showSidebar`** — quando `false`, o `AppLayout` não renderiza a sidebar e aplica a classe `layout-sidebar-hidden`, zerando o `margin-left: 22rem` do modo `static` em desktop. Omitido ou `true` mantém o comportamento anterior (sem breaking change).
- **`Topbar.showProfileMenu`** — quando `false`, oculta os menus de profile/features à direita da topbar (`features`). Omitido ou `true` mantém o comportamento anterior.

[21.1.21] - 2026-05-14

### Corrigido

- **`cloneMenuItemsWithClaimVisibility`** (`sidebar-claims-visibility.ts`) — nós com **`items`** ficam com **`visible: false`** quando, após aplicar **`hasClaim`**, **nenhum** filho permanece visível (evita grupo de menu vazio na sidebar: cabeçalho raiz e âncora sem entradas).

[21.1.20] - 2026-05-14

Este release melhora o pacote de layout para quem monta aplicações com menu lateral e permissões: o projeto continua a definir **quem pode ver o quê** através de um callback (`hasClaim`), mas o shell Hephaestus só precisa respeitar **`visible`** nos itens — o pacote prepara o menu por ti. Em paralelo, o registo do layout no `app.config` ganha uma API mais legível (métodos por zona: sidebar, footer, topbar, etc.) e podes ligar a autorização sem um `provideAppInitializer` extra só para isso. A versão do **`@ngx-smz/core`** sobe em conjunto para manter o mesmo número de release; as mudanças descritas abaixo são sobretudo no **`@ngx-smz/layout`**.

### Adicionado

- **`configureSmzUILayout()`** e **`SmzUILayoutProvisionBuilder`** — API fluente para registar o layout: **`withSidebar`**, **`withFooter`**, **`withTopbar`**, **`withLayout`**, **`withLayoutState`**, **`withMenuAuthorization`** (opcional); mantém **`withFeatures`** para objetos já montados ou vários features.
- Segundo argumento opcional em **`provideSmzUILayout(initializers, resolveHasClaim?)`** — factory com contexto de injeção para definir **`SMZ_UI_LAYOUT_CONFIG.hasClaim`** sem um **`provideAppInitializer`** separado no host.
- Helper **`cloneMenuItemsWithClaimVisibility`** (`sidebar-claims-visibility.ts`) — clona a árvore de menu e marca entradas sem acesso com **`visible: false`** segundo **`hasClaim`**.

### Alterado

- **`SmzUILayout`** expõe o grafo editável como **`sidebarWritable`** (`WritableSignal`) e o menu preparado para shells (ex.: Hephaestus) como **`sidebar`** — **`computed`** que aplica a visibilidade por claims; **`hasClaim`** é lido no objeto de feature (**`layoutFeature`**) para refletir atribuições tardias no mesmo **`SMZ_UI_LAYOUT_CONFIG`**.
- **`AppMenu`** passa a usar **`inject(SmzUILayout).sidebar`**; **`AppMenuitem`** filtra sub-itens por **`visible !== false`** em vez de **`hasClaim`** no template (autorização concentrada no **`computed`** / callback injectado).

### Alterado (breaking)

- **`SmzUILayout.sidebar`** deixa de ser **`WritableSignal`** — mutações devem ir para **`sidebarWritable`** ou para o signal injectado em **`SMZ_UI_LAYOUT_CONFIG.sidebar`** (referência partilhada). Leitura para UI: **`sidebar()`** (menu já filtrado por claims quando **`hasClaim`** está definido).

[21.1.4] - 2026-04-08

### Adicionado

- Ajustes no layout para melhorar a experiência de usuário.
- As páginas de erro e not found do @smz-ui/core agora estão disponíveis no @smz-ui/layout e usam o layout moderno.
- Inclusão automática do módulo de Toast @smz-ui/core Outlet.
- Ajustes no url-checker para melhorar a performance.

### Breaking Changes

- Agora é necessário a inclusão das rotas de erro e not found no app.routes.ts.

```ts
import { ErrorsRoutes } from '@ngx-smz/layout';

export const routes: Routes = [
  ...ErrorsRoutes, // Error Page, Access Page, Not Found Page
];
```

[19.6.0] - 2026-02-05

### Atualizado

- @ngx-smz/layout e @ngx-smz/core agora possuem a mesma versão.
- Foi adicionado um scss para o layout legacy do primeng no pacote @ngx-smz/layout:
  - Aplique o scss no seu arquivo de styles.scss:
  - Para usar o layout legacy:
    - no seu arquivo de styles.scss:
      ```scss
        @use '@ngx-smz/layout/resources/layout/legacy-layout.scss';
      ```
  - Para usar o layout moderno:
    - no seu arquivo de styles.scss:
      ```scss
        @use '@ngx-smz/layout/resources/layout/layout.scss';
      ```

*Releases intermediários e notas mais antigas: ver [`docs/CHANGELOG-legacy-unified.md`](../../docs/CHANGELOG-legacy-unified.md).*
