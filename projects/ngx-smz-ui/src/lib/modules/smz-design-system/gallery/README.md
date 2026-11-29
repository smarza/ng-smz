# Galeria de referência do Design System

Uma página por componente, com todas as variantes e estados lado a lado. É a base da regressão visual (`e2e/design-system`), do teste de efeito por token e do preview do editor de tema. Roda no demos em `/design-system/gallery` e pode ser montada em qualquer app (`SMZ_DESIGN_SYSTEM_GALLERY_ROUTES`).

## Como escrever uma entrada

Modelo: [`entries/kit/button.entry.ts`](./entries/kit/button.entry.ts).

1. **Arquivo**: `entries/<grupo>/<id>.entry.ts`, com um componente standalone `OnPush` chamado `<IdEmPascal>GalleryEntryComponent` e seletor `smz-gallery-<id>-entry`. `host: { class: 'flex flex-col gap-8' }`.
2. **Estrutura**: `<smz-gallery-section label [columns]>` agrupa; cada `<smz-gallery-case label>` mostra o componente em **um** estado.
3. **O que cobrir**: toda variante, severidade e tamanho que o componente expõe, e todo estado visual que ele trata: padrão, hover, foco, ativo/pressionado, selecionado/marcado, desabilitado, inválido, somente leitura, carregando, vazio, aberto/expandido. Leia o fonte do componente em `projects/ngx-smz-ui-kit/src/lib/<id>/` para achar os estados; não invente inputs.
4. **Pseudo-estados**: `<smz-gallery-case label="hover" force="hover">`. `force` aceita `hover`, `focus`, `focus-visible`, `active` (separados por espaço). O estado é aplicado ao primeiro elemento focável do caso, ou ao seletor de `target` (relativo ao caso), por exemplo `target="li:nth-child(2)"`. Na captura automática o teste força o pseudo-estado e dispara `mouseenter`/`mouseover` no alvo.
5. **Estados por dado**: selecionado, marcado, inválido, desabilitado etc. são obtidos pelos inputs e valores do componente (`[(ngModel)]`, `[disabled]`, `invalid`), nunca por classe CSS escrita na entrada.
6. **Cenas**: o que abre sobre a página (painel de select, menu popup, diálogo, gaveta, tooltip) vai em uma cena própria, declarada no manifesto (`scenes: ['open']`). A entrada lê a cena com `inject(SMZ_GALLERY_SCENE)` e renderiza o bloco com `@if (scene() === 'open')`. Para abrir o overlay, marque o gatilho com `data-smz-auto-click`: a galeria clica nele depois de renderizar. Uma cena abre **um** overlay. A cena `default` mostra o componente fechado em todos os estados.
7. **Dados**: fixos e determinísticos, em português, declarados na própria classe. Nada de data atual, aleatório, rede ou animação infinita que mude a captura (para spinner e skeleton isso é aceitável: a captura congela animações).
8. **Estilo da entrada**: só utilitários de layout do Tailwind (`flex`, `grid`, `gap-*`, `w-*`) e os utilitários semânticos `ui-*`. Nada de cor, raio, sombra ou fonte fixos.
9. **Lint**: `public`/`protected`/`private` explícitos, tipo de retorno em toda função, sem `any`. Rode `npx eslint <arquivo>`.

## Registro

Cada lote de entradas tem dois arquivos próprios, no molde de `manifest/kit-base.manifest.ts` e `registry/kit-base.loaders.ts`:

- `manifest/<lote>.manifest.ts`: dado puro (`{ id, label, group, scenes? }`), sem import de Angular, porque os testes também o leem.
- `registry/<lote>.loaders.ts`: `id → () => import('../entries/<grupo>/<id>.entry').then((m) => m.<Classe>)`.

`manifest/gallery-manifest.ts` e `gallery.registry.ts` juntam os lotes.
