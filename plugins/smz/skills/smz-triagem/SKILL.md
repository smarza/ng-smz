---
name: smz-triagem
description: Decide, com evidência, se um problema em um app que usa @ngx-smz/ui-kit, @ngx-smz/core ou @ngx-smz/layout deve ser corrigido na lib ou no próprio projeto, e varre o projeto atrás de contornos (gambiarras) já escritos contra a lib. Use quando algo da smz se comporta de modo estranho, quando a correção proposta mexe por fora em um componente da lib (::ng-deep, !important, setTimeout, as any, patch), quando falta um token ou uma opção, quando algo quebrou depois de atualizar a lib, ou quando perguntarem "isso é bug da smz ou do meu projeto?". Para escrever o relatório do problema use smz-relatorio; para enviar o issue use smz-abrir-issue.
---

# Triagem: lib ou projeto?

Você está em um app que consome `@ngx-smz/*`. O trabalho desta skill é chegar a um veredito sobre de quem é a correção e dizer o próximo passo. Um defeito da lib corrigido por fora no app fica escondido da lib e volta em todo app que a usa.

Regra da triagem: NÃO escreva nem mantenha um contorno contra a lib antes de fechar o veredito. O veredito se apoia em algo que você leu ou executou, citado por arquivo, comando ou medição. Hipótese sem evidência fica como `inconclusivo`.

## Dependências

- Node 18 ou mais novo (os scripts não instalam nada).
- `git`, para identificar o projeto.
- `gh` autenticado (`gh auth login`), opcional: usado para procurar issues já abertos. Sem ele, procure em <https://github.com/smarza/ng-smz/issues>.

## Passos

Acompanhe os passos como checklist. Pare no primeiro passo que fechar o veredito.

1. **Sintoma, esperado e caso de uso.** Escreva uma frase para cada um: o que acontece, o que deveria acontecer, o que a pessoa está construindo. Se faltar algum, pergunte à pessoa. Concluído quando as três frases existem.

2. **Ambiente.** A partir da raiz do app, rode o script [coletar-contexto.mjs](scripts/coletar-contexto.mjs) com `node`, passando o caminho dele. Ele imprime um JSON com projeto, desenvolvedor, versões instaladas e publicadas de `@ngx-smz/*`, Angular e Tailwind, e avisos. Trate cada item de `avisos` antes de seguir: versão instalada fora da faixa de peer dependencies, pacote duplicado ou `node_modules` diferente do `package.json` são causas do projeto. Concluído quando o JSON foi lido e os avisos, resolvidos ou descartados com motivo.

3. **O que a lib promete.** Leia, no pacote envolvido, `node_modules/@ngx-smz/<pacote>/llms.txt` e a seção pertinente do `AI.md` (o `llms.txt` diz qual). Confira os tipos públicos em `types/` e o CHANGELOG em <https://github.com/smarza/ng-smz/blob/main/CHANGELOG.md>. Anote: o uso do app segue o documentado? o comportamento está descrito, inclusive em "Known limits" ou "Do not"? Concluído quando você consegue citar o trecho da documentação que cobre o caso, ou afirmar que ela não cobre.

4. **Já é conhecido?** Procure com duas ou três palavras do sintoma:

   ```text
   gh issue list --repo smarza/ng-smz --state all --search "<palavras>" --limit 20
   ```

   Issue fechado e corrigido em versão mais nova que a instalada fecha o veredito em `atualizar`. Issue aberto igual: o veredito segue o do issue e o próximo passo é comentar nele, sem abrir outro.

5. **Onde está a causa.** Leia o código que roda: `node_modules/@ngx-smz/<pacote>/fesm2022/*.mjs`, ou o fonte em <https://github.com/smarza/ng-smz> na tag da versão instalada. Aponte arquivo e trecho. Uma pilha de erro cujo primeiro quadro está na lib é indício; só vira prova depois de conferir que a entrada vinda do app era válida. Concluído quando a causa está localizada em um arquivo da lib ou do app, ou quando você registra o que impede localizar.

6. **Isolamento.** Reproduza com o uso mínimo da API pública, sem os estilos globais e sem os wrappers do app. Para aparência, compare com a galeria publicada em <https://smarza.github.io/ng-smz/> (`/design-system/gallery/<id>`). O defeito que some no uso mínimo é do projeto; o que continua é da lib.

7. **Teste do contorno.** Descreva como seria a correção feita só no app. Se ela precisa de algum dos [sinais de contorno](references/sinais-de-contorno.md), a correção pertence à lib.

8. **Veredito.** Aplique a tabela de [critérios](references/criterios.md) (leia o arquivo inteiro antes de decidir) e entregue a saída abaixo.

## Varredura de contornos existentes

Quando pedirem para auditar o projeto, ou antes de mexer em um arquivo que já contorna a lib, rode [varrer-contornos.mjs](scripts/varrer-contornos.mjs) a partir da raiz do app (`node <caminho>/varrer-contornos.mjs [pasta]`, padrão `src`). Ele lista arquivo, linha e sinal. Cada achado é um candidato, não um veredito: agrupe os achados pela causa e faça a triagem de cada grupo. Achado já marcado com `TODO(lib): smarza/ng-smz#N` está rastreado; confira se o issue foi fechado e, se foi, o próximo passo é atualizar a lib e remover o contorno.

## Saída

```markdown
## Triagem smz

- **Veredito:** lib-bug | lib-lacuna | lib-docs | projeto | atualizar | inconclusivo
- **Pacote:** @ngx-smz/<pacote>@<versão instalada>
- **Confiança:** alta | média | baixa (omitir em `inconclusivo`)
- **Sintoma:** <uma frase>
- **Evidências:**
  1. <o que foi lido ou executado, com arquivo, comando ou medição>
- **Próximo passo:** <ação>
```

Próximo passo por veredito:

| Veredito | Próximo passo |
|---|---|
| `lib-bug`, `lib-lacuna`, `lib-docs` | Seguir a skill `smz-relatorio` e depois a `smz-abrir-issue`. Se a entrega está bloqueada, aplicar o menor contorno possível conforme a seção "Contorno temporário" dos critérios |
| `projeto` | Corrigir no app, dizendo qual documentação da lib sustenta a correção. Para legado congelado, o passo é migrar |
| `atualizar` | Atualizar o pacote para a versão corrigida e conferir que o sintoma sumiu |
| `inconclusivo` | Listar o que falta coletar e quem pode coletar. Não abrir issue nem escrever contorno |

## Critério de conclusão

A saída traz um dos seis vereditos, ao menos uma evidência citável e um próximo passo. Com confiança baixa, diga à pessoa o que elevaria a confiança.
