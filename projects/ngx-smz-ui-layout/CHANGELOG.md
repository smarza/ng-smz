# Changelog — @ngx-smz/layout

Pacote **@ngx-smz/layout** (código-fonte em `projects/ngx-smz-ui-layout`). Formato: [Keep a Changelog](https://keepachangelog.com), [SemVer](https://semver.org).

**Histórico antigo** (monólito do repositório): [`docs/CHANGELOG-legacy-unified.md`](../../docs/CHANGELOG-legacy-unified.md) — pesquisar por **`@ngx-smz/layout`** / **layout**.

[Unreleased]

### 21.10.0-next.28

- Versão alinhada aos outros pacotes. Sem mudança funcional; a migração da casca para tokens `layout.*` vem na próxima versão (smarza/ng-smz#99).

### Adicionado

- **Design System / galeria da casca (smarza/ng-smz#97)**: `SMZ_LAYOUT_GALLERY_ENTRIES` registra na galeria de referência do `@ngx-smz/core` as peças da casca (shell nos modos de menu, topbar, menu lateral, rodapé e páginas de erro): `{ provide: SMZ_GALLERY_ENTRIES, multi: true, useValue: SMZ_LAYOUT_GALLERY_ENTRIES }`. App que mostra a galeria sem usar `<app-layout>` como casca importa `resources/layout/gallery-stage.scss`, que aplica os estilos da casca só dentro do palco da galeria.

### Alterado

- **Tipagens (sem mudança de comportamento, ng-smz#61)**: `LoggingService`/`ScopedLogger` recebem `message?: unknown, ...optionalParams: unknown[]` em vez de `any`; `provideSmzUILayout` passa a ter uma única assinatura com `resolveHasClaim` opcional (mesmas chamadas); `LayoutService.overlayOpen$` é `Observable<null>`; `AppLayout.menuOutsideClickListener` é `(() => void) | null`. Membros sem modificador ganham `public`.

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
