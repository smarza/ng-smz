---
name: smz-relatorio
description: Escreve o relatório em markdown de um defeito, de uma lacuna ou de um erro de documentação de @ngx-smz/ui-kit, @ngx-smz/core ou @ngx-smz/layout encontrado em um app consumidor, com tudo de que a lib precisa para resolver (projeto e desenvolvedor solicitantes, versões, caso de uso, esperado e obtido, reprodução, causa provável, contorno atual e impacto). Use depois que a triagem deu lib-bug, lib-lacuna ou lib-docs, ou quando pedirem "gere o relatório para a smz" ou "documente esse bug da lib". Para decidir se o problema é da lib use smz-triagem; para enviar o relatório ao GitHub use smz-abrir-issue.
---

# Relatório para a lib

O relatório vira um issue público em `smarza/ng-smz`. Quem lê é quem mantém a lib e não viu o app nem a conversa: o texto precisa bastar sozinho.

## Antes de escrever

O relatório parte de uma triagem com veredito `lib-bug`, `lib-lacuna` ou `lib-docs`. Sem ela, siga primeiro a skill `smz-triagem`. Com veredito `projeto`, `atualizar` ou `inconclusivo` não há relatório.

## Passos

1. **Contexto.** Use o JSON de `coletar-contexto.mjs` da triagem. Se não estiver na conversa, rode de novo, na raiz do app: [coletar-contexto.mjs](../smz-triagem/scripts/coletar-contexto.mjs).

2. **Pergunte o que só a pessoa sabe.** Caso de uso (o que a tela ou o fluxo precisa fazer e para quem), impacto (bloqueia entrega? quantas telas? há prazo?) e se o nome do projeto pode aparecer em um issue público. Faça as perguntas de uma vez. Se o nome não puder aparecer, use o apelido que a pessoa indicar.

3. **Meça.** Troque adjetivo por número ou texto exato: valor computado do estilo, dimensões, mensagem de erro e pilha, sequência de eventos. "O cabeçalho fica colado" vira "`padding` do `.p-dialog-header`: esperado `10.5px 14px`, medido `14px 14px 0px`".

4. **Reduza a reprodução.** O menor trecho que mostra o problema usando só a API pública da lib. Troque nomes, textos e dados do domínio por genéricos (`items`, `Título`, `cliente A`).

5. **Escreva** seguindo o [modelo do relatório](references/modelo-relatorio.md), sem pular seção. Seção sem conteúdo recebe "Não se aplica" ou "Não verificado", com o motivo.

6. **Revise contra o [checklist do issue público](references/checklist-publico.md).** Corrija e revise de novo, até duas voltas. Se algo ainda ficar em dúvida, pergunte à pessoa.

7. **Grave** em `docs/smz-reports/<AAAA-MM-DD>-<resumo-em-kebab-case>.md` no app e mostre o caminho à pessoa.

## Regras do texto

- Título: `[<pacote>] <sintoma observável>`, com `<pacote>` em `ui-kit`, `core` ou `layout`. O sintoma descreve o que se vê, não a solução ("Diálogo: título colado na base do cabeçalho", e não "Remover padding-bottom").
- Um problema por relatório. Dois problemas, dois relatórios.
- Português, frases diretas. Nomes de API, tokens, classes e arquivos entre crases.
- Separe o que foi verificado do que é hipótese. "Causa provável" diz o grau de certeza.
- A sugestão é uma proposta. Para lacuna de aparência, proponha o caminho do token no formato `<componente>.<parte>.<estado>.<propriedade>`.

## Critério de conclusão

O arquivo existe em `docs/smz-reports/`, tem todas as seções do modelo e o bloco de metadados na última linha, e passou no checklist. O próximo passo é a skill `smz-abrir-issue`.
