# Modelo do relatório

Copie a estrutura abaixo. A primeira linha é o título do issue; o restante é o corpo. Os títulos de seção e o bloco final são lidos por `abrir-issue.mjs` e pelo workflow de labels da lib: mantenha-os como estão.

````markdown
# [core] Diálogo: título colado na base do cabeçalho quando o tema pinta o fundo

## Solicitante

| | |
|---|---|
| Projeto | `<nome do package.json ou apelido autorizado>` |
| Repositório | `<URL do remoto, se puder ser pública; senão "privado">` |
| Desenvolvedor | <nome do git> (@<login do GitHub>) |
| Data | <AAAA-MM-DD> |
| Relatado com | plugin `smz` (triagem assistida por IA, revisada pelo desenvolvedor) |

## Ambiente

| Pacote | Instalada |
|---|---|
| `@ngx-smz/ui-kit` | <versão> |
| `@ngx-smz/core` | <versão> |
| `@ngx-smz/layout` | <versão> |
| `@angular/core` | <versão> |
| `tailwindcss` | <versão> |

Navegador e sistema: <ex.: Chrome 141, Windows 11>. Tema: <preset ou arquivo de tema próprio; modo claro/escuro; densidade; `base.rootFontSize` se diferente de 16>.

## Caso de uso

<O que o app precisa fazer e para quem. Duas a quatro frases. É o que permite à lib julgar se a correção serve a outros apps.>

## Problema

**Esperado:** <comportamento ou valor esperado, e de onde vem a expectativa: documentação, token, versão anterior>

**Obtido:** <o que acontece>

<Medição, quando houver: tabela esperado × medido, mensagem de erro e pilha em bloco de código.>

## Reprodução

1. <passo>
2. <passo>

```ts
// trecho mínimo, só com API pública da lib e dados genéricos
```

Reproduz na galeria ou no demos publicado? <sim, com o endereço | não | não verificado>

## Causa provável

<Arquivo e trecho da lib, com o grau de certeza: "verificado no código" ou "hipótese". Se não localizada, diga o que foi lido.>

## Sugestão

<Correção proposta, ou a API/token que resolveria. Para `lib-lacuna`, o caminho do token ou a assinatura da opção.>

## Contorno atual

<O que o app faz hoje para conviver com o problema, em qual arquivo, marcado com `TODO(lib)`. Ou "Nenhum: a entrega está parada" / "Nenhum: não bloqueia".>

## Impacto

<Bloqueia entrega? Quantas telas ou fluxos? Há prazo? Há contorno aceitável?>

## Triagem

- **Veredito:** <lib-bug | lib-lacuna | lib-docs> (confiança <alta | média | baixa>)
- **Evidências:**
  1. <evidência>
- **Não verificado:** <o que ficou de fora, ou "nada">

<!-- smz-report:v1 {"tipo":"lib-bug","pacote":"core","versao":"21.12.0","projeto":"<nome ou apelido>","severidade":"bloqueia"} -->
````

## Bloco de metadados

Última linha do arquivo, em uma linha só, JSON válido:

| Campo | Valores |
|---|---|
| `tipo` | `lib-bug`, `lib-lacuna`, `lib-docs` |
| `pacote` | `ui-kit`, `core`, `layout` (o pacote dono do componente; o mesmo do título) |
| `versao` | versão instalada desse pacote |
| `projeto` | o mesmo texto da linha "Projeto" |
| `severidade` | `bloqueia` (entrega parada), `atrapalha` (há contorno), `cosmetico` |

## Ajustes por tipo

- **`lib-bug`**: todas as seções. Em regressão, inclua em "Problema" a última versão em que funcionava.
- **`lib-lacuna`**: "Problema" descreve o que não dá para fazer pela API pública e o que foi tentado (tokens procurados em `tokens/tokens.json`, opções lidas nos tipos). "Reprodução" mostra o uso que a pessoa gostaria de escrever. "Causa provável" aponta o valor fixo ou a ausência do ponto de extensão.
- **`lib-docs`**: "Problema" cita o trecho da documentação (arquivo e título da seção) e o que o código faz de fato. "Sugestão" traz o texto corrigido.
