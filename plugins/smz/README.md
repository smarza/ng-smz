# smz

Plugin para quem desenvolve um app que consome `@ngx-smz/ui-kit`, `@ngx-smz/core` ou `@ngx-smz/layout`. Ele ajuda a decidir se um problema deve ser corrigido na lib ou no projeto e, quando é da lib, escreve o relatório e abre o issue em [smarza/ng-smz](https://github.com/smarza/ng-smz/issues).

Funciona no Claude Code, no Cursor e no GitHub Copilot.

Como instalar, quando usar e o que esperar: [guia para o desenvolvedor do app consumidor](https://github.com/smarza/ng-smz/blob/main/docs/agente-smz-para-consumidores.md).

## Instalação rápida (Claude Code)

```text
claude plugin marketplace add smarza/ng-smz
claude plugin install smz@ng-smz
```

## O que vem no plugin

| Tipo | Nome | Para que serve |
|---|---|---|
| agent | `smz-especialista` | Conduz o fluxo inteiro: triagem, relatório e issue |
| skill | `smz-triagem` | Decide o veredito (`lib-bug`, `lib-lacuna`, `lib-docs`, `projeto`, `atualizar`, `inconclusivo`) e varre o projeto atrás de contornos |
| skill | `smz-relatorio` | Escreve o relatório em `docs/smz-reports/` |
| skill | `smz-abrir-issue` | Valida o relatório, mostra a prévia, espera a confirmação e abre o issue |

## Requisitos

- Node 18 ou mais novo e `git`.
- GitHub CLI (`gh`) autenticado, para procurar duplicatas e abrir o issue. Sem ele, o plugin entrega o relatório pronto para colar no navegador.

Os scripts não instalam dependências e não alteram arquivos do app. O único arquivo que as skills gravam é o relatório em `docs/smz-reports/`; o comentário `TODO(lib)` em um contorno é escrito com a sua concordância.

## Versões

A versão do plugin é independente da versão dos pacotes `@ngx-smz/*`. As skills leem a documentação da lib instalada no app (`node_modules/@ngx-smz/<pacote>/AI.md`), então acompanham a versão que o app usa.
