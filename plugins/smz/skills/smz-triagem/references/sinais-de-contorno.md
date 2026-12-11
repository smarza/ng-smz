# Sinais de contorno

Um sinal de contorno é código do app que mexe na lib por fora da API pública. Quando a correção proposta, ou o código já existente, contém um destes sinais em cima de algo de `@ngx-smz/*`, o defeito ou a lacuna provavelmente é da lib. Faça a triagem antes de escrever ou manter o trecho.

O script `varrer-contornos.mjs` procura os sinais marcados com um identificador na primeira coluna.

| Id | Sinal no app | O que costuma indicar |
|---|---|---|
| `css-interno` | CSS ou SCSS com seletor de classe, tag ou atributo interno da lib: `.p-*`, `.smz-*`, `smz-*`, `ui-*`, `[data-smz-part]` | Falta token (`lib-lacuna`) ou a lib ignora o token que tem (`lib-bug`) |
| `important` | `!important` na mesma regra de um seletor da lib | A lib escreve estilo inline ou com especificidade que o tema não vence (`lib-bug`) |
| `ng-deep` | `::ng-deep` ou `ViewEncapsulation.None` para alcançar o DOM da lib | Falta token ou ponto de extensão |
| `var-smz` | `--smz-*` atribuído à mão em CSS do app | Se o token existe, é `projeto` (vai no arquivo de tema). Se a variável não é token de ninguém, é `lib-lacuna` |
| `privado` | `as any`, `['_campo']`, `// @ts-ignore` ou `@ts-expect-error` em volta de API da lib | Tipagem errada ou API pública incompleta |
| `import-profundo` | Import de `@ngx-smz/<pacote>/` além das entradas públicas (`/lib/`, `/src/`, `/fesm2022/`) | Símbolo que deveria ser exportado |
| `timing` | `setTimeout`, `requestAnimationFrame`, `detectChanges()` ou `MutationObserver` ao lado de componente, builder ou serviço da lib | A lib renderiza ou emite fora de hora (`lib-bug`) |
| `patch` | `patch-package`, `pnpm patch`, pasta `patches/` com `@ngx-smz` | Defeito conhecido e não reportado |
| `todo-lib` | Comentário `TODO(lib)` | Contorno já assumido. Com número de issue, está rastreado; sem número, falta reportar |

Sinais que o script não encontra e que você deve reconhecer ao ler o código:

- Cópia de um componente, diretiva ou serviço da lib para dentro do app, para alterar uma linha.
- Wrapper que reimplementa o que o componente da lib deveria fazer (ordenar, paginar, validar, formatar), em vez de configurá-lo.
- Monkey-patch de protótipo ou sobrescrita de método de uma classe da lib.
- Manipulação direta do DOM renderizado pela lib (`querySelector` em classe interna, `Renderer2` em elemento que o app não criou).
- Provider que substitui um serviço interno da lib.
- Dado deformado antes de chegar à lib só para escapar de uma exceção (lista com item fantasma, string no lugar de `null`).
- Condição por versão da lib ou por navegador em volta de um componente da lib.

Nenhum sinal é veredito sozinho. O `!important` sobre um botão da lib pode existir porque o reset global do próprio app pintou o botão: nesse caso a causa é do projeto e a correção é tirar o reset. Se o estilo global não puder sair, limite-o ao escopo do app com uma classe própria, em vez de excluir seletores da lib.
