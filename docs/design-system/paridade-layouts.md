# Design System SMZ — paridade entre os layouts do core e `@ngx-smz/layout` (M0)

Complemento do [`inventario.md`](./inventario.md), pedido pelo consumidor no [comentário do issue #89](https://github.com/smarza/ng-smz/issues/89#issuecomment-7201013641). A decisão 9 do [ADR 0001](./adr-0001-contrato-de-tema.md) deprecia `athena`, `new-athena` e `hephaestus`; este documento lista o que `@ngx-smz/layout` precisa ter antes disso.

Levantado por leitura do código em `origin/staging` (2026-11-26), sem execução.

## As duas cascas hoje

| | Layouts do core (`smz-layouts`) | `@ngx-smz/layout` |
|---|---|---|
| Componente | `<smz-ui-new-athena-layout>`, `<smz-ui-athena-layout>`, `<smz-ui-hephaestus-layout>` em volta do conteúdo | `<app-layout>` com `router-outlet` próprio |
| Entradas | `[menu]`, `[profile]`, `[notifications]`; slots `smzTemplate` | nenhuma; tudo vem da configuração |
| Configuração | `NewAthenaProviderModule.forRoot(config)` + `SmzLayoutsConfig`; estado em NGXS | `configureSmzUILayout().withSidebar().withTopbar().withFooter().withLayout().withLayoutState().build()`; estado em signals |
| Peças globais | `<smz-ui-outlet>` monta loader, gerenciador de tema, assistência e `<ui-toast>` | nenhuma: a casca não monta loader nem toast |
| Estilo | SCSS próprio por layout | `resources/layout/layout.scss` |

Os apps de vitrine `athena` e `hephaestus` deste repositório usam os layouts do core (`NewAthenaProviderModule`, `HephaestusLayoutModule`) e já importam a configuração de `@ngx-smz/layout`. O app `demos` tem uma casca própria e não usa nenhuma das duas.

## Paridade, item por item

Itens do comentário do consumidor primeiro, depois o que mais os layouts do core oferecem.

| Recurso no core | Onde | `@ngx-smz/layout` | Situação |
|---|---|---|---|
| Menu horizontal no topo | `MenuType.HORIZONTAL`, `smz-ui-new-athena-horizontal-menu` | `menuMode` só trata `static` e `overlay`, sempre em sidebar | **Falta** |
| Menu `slim` | `MenuType.SLIM`, `sidebarSlimWidth` | não há | **Falta** |
| Largura da sidebar pela configuração | `sidebarWidth` | fixa no SCSS | **Falta** (vira token no M5) |
| Slot de conteúdo extra na topbar | `smzTemplate="headerExtras"`, com variantes `headerExtrasLandscape` e `headerExtrasPortrait` no `new-athena` | `topbar.menuItems[].component` injeta um componente; não aceita template nem distingue retrato/paisagem | **Parcial** |
| Troca de tenant/unidade | `smz-tenant-switch` (componente standalone do core) dentro do slot da topbar | cabe em `topbar.menuItems[].component` | **Existe**, por composição; falta exemplo |
| Perfil e menu do usuário | `[profile]`, `usernameProperty`, `useAvatar`, `avatarProperty`, `profileMessage` | `topbar.features[]` com `avatar`, `icon`, `menuItems`; sem nome do usuário nem mensagem | **Parcial** |
| Notificações na topbar | `[notifications]` | não há | **Falta** |
| Rodapé com texto | `footer.leftSideText`, `rightSideText`, `showLogo`, `showAppName` | `footer.version`, `copyright`, logos esquerdo e direito por modo | **Parcial**: texto livre à esquerda não tem campo |
| Rodapé com imagens de marca | `footer.rightSideImages: string[]`, `rightSideImageStyleClass` | um único `rightLogoPath` (claro/escuro) | **Parcial**: só uma imagem |
| Slot extra no rodapé | `smzTemplate="footerExtras"` | não há | **Falta** |
| Logo | `appLogo` com quatro formatos (`horizontal`, `vertical`, `typo`, `icon`) por tom; `enlargeTopbarLogo` | `topbar.logoPath` claro/escuro e `appName` | **Parcial** |
| Loader inicial | `loader` (`cube`/`square`, título, mensagem, timeout), montado pelo `smz-ui-outlet` | só o CSS de `_preloading.scss`; nenhum componente | **Falta** |
| Páginas de erro | `pages` (título, mensagem e imagem do "não encontrado") | `ErrorPagesConfigService` com `notfound`, `access` e `error`, rotas prontas | **Existe**, mais completo; a configuração muda de lugar |
| Posição do toast | `toast.position` na configuração | a casca não monta toast; os padrões vêm de `setToastDefaults` no builder do core | **A decidir**: quem monta o `<ui-toast>` e com que posição. Hoje o `smz-ui-outlet` fixa `bottom-right` no template |
| Gaveta de menu em telas pequenas | abaixo de 1024px no `new-athena`; `mobileSidebarState`, `hideResponsiveMenuButton` | abaixo de 992px, com máscara e bloqueio de rolagem; `topbar.showMenuToggle` | **Existe**; o ponto de quebra é fixo e diferente |
| Layout por rota | `data.layout.mode` (`full`, `menu-only`, `topbar-only`, `none`, `custom`), `hideFooter`, `contentPadding`, `contentStyleClass` | só `layout.showSidebar`, global | **Falta** |
| Assistência | `assistance` (botão flutuante e painel lateral) | não há | **Falta** |
| Tema de conteúdo | `themes.content` (`SmzContentTheme.*`), `schema`, `custom`, `system` | `layout.primary`, `surface`, `darkTheme`, `app-configurator` | **Substituído** pelo arquivo de tema (M2/M6); precisa de tabela de equivalência |
| Título da página e botão voltar | `topbarTitle` no estado | `PageTitleService`, `NavigationService`, `topbar.showBackButton` | **Existe**, mais completo |
| Menu por permissão | regra no app | `.withMenuAuthorization()` | **Existe**, mais completo |
| Dock | `useDock` | não há | **Falta**; confirmar se ainda tem uso |

## O que entra no escopo

Recursos que faltam e precisam existir em `@ngx-smz/layout` antes do aviso de depreciação (M5):

1. Menu horizontal no topo, com gaveta em telas pequenas, e menu `slim`.
2. Slots por template na topbar (com variante por orientação) e no rodapé, ao lado da injeção de componente que já existe.
3. Rodapé com texto livre dos dois lados e lista de imagens de marca.
4. Nome do usuário e mensagem no menu de perfil; notificações na topbar.
5. Loader inicial e toast montados pela casca, com tipo e posição pela configuração.
6. Layout por rota (`mode`, `hideFooter`, padding e classe do conteúdo).
7. Assistência.
8. Ponto de quebra do menu e larguras da sidebar como tokens do contrato.
9. Exemplo de troca de tenant na topbar.

A confirmar com os consumidores antes de implementar: dock e os quatro formatos de logo.

## Guia de migração (entrega do M5, repetida no M9 para agentes)

`docs/design-system/migracao-layout.md`, com:

- tabela `SmzLayoutsConfig` + `NewAthenaLayout`/`AthenaLayout`/`HephaestusLayout` → `configureSmzUILayout()`, campo a campo, a partir da tabela acima;
- inputs e slots de `<smz-ui-*-layout>` → configuração e slots de `<app-layout>`;
- arquivos de estilo: o que substitui `legacy-layout.scss` e os `styles.scss` de cada layout;
- `themes.content` e `schema` → preset do arquivo de tema;
- o que muda de propósito, se algo mudar;
- conferência por comparação de telas: capturas da casca do app antes e depois, nas mesmas rotas e larguras.

## Ordem

1. **M5**: paridade (lista acima), casca no contrato de tema, guia de migração, apps `athena` e `hephaestus` migrados como prova.
2. Só então o aviso de depreciação em desenvolvimento nos três layouts do core.
3. **M10**: a troca de layout do app consumidor faz parte da validação, porque sem ela a casca fica fora do contrato.
4. **22.0**: remoção.
