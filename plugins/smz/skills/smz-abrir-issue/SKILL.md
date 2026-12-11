---
name: smz-abrir-issue
description: Envia para o GitHub, como issue em smarza/ng-smz, um relatório de defeito, lacuna ou erro de documentação de @ngx-smz/* escrito pela skill smz-relatorio. Confere duplicatas, valida o relatório, mostra a prévia, espera a confirmação da pessoa e devolve o endereço do issue. Use quando pedirem "abra o issue na smz", "reporte para a lib", "envie o relatório", ou logo depois de gravar um relatório em docs/smz-reports/. Para escrever o relatório use smz-relatorio; para decidir se o problema é da lib use smz-triagem.
---

# Abrir o issue na lib

O issue é público e não pode ser desfeito por completo: depois de criado, o texto pode ficar em cópias mesmo que o issue seja apagado. Por isso o envio só acontece depois de a pessoa ler a versão final e dizer sim.

## Dependências

- Node 18 ou mais novo.
- GitHub CLI (`gh`) instalado e autenticado: `gh auth login`. A conta precisa apenas existir; o repositório é público. Sem o `gh`, a skill termina entregando o relatório e o endereço para abrir o issue pelo navegador.

## Passos

1. **Localize o relatório.** É um arquivo em `docs/smz-reports/` escrito pela skill `smz-relatorio`. Se não existir, siga aquela skill antes.

2. **Procure duplicata.** Com duas ou três palavras do título:

   ```text
   gh issue list --repo smarza/ng-smz --state all --search "<palavras>" --limit 20
   ```

   Leia os candidatos (`gh issue view <número> --repo smarza/ng-smz`).
   - Aberto e sobre o mesmo problema: o destino passa a ser um comentário nesse issue (passo 5, com `--comentar <número>`). O comentário leva o relatório inteiro, porque o contexto de outro projeto ajuda a priorizar.
   - Fechado e corrigido em versão mais nova que a instalada: não envie. Diga à pessoa para atualizar o pacote.
   - Fechado e o problema continua na versão que trazia a correção: abra um issue novo que cita o antigo.

3. **Valide.** Rode [abrir-issue.mjs](scripts/abrir-issue.mjs) na raiz do app, sem `--enviar`:

   ```text
   node <caminho>/abrir-issue.mjs docs/smz-reports/<arquivo>.md
   ```

   Ele confere título, seções, bloco de metadados e procura e-mail, segredo e endereço interno. Com erro, corrija o relatório e valide de novo, até três voltas. Cada `aviso:` de URL é mostrado à pessoa no passo seguinte.

4. **Mostre e confirme.** Mostre à pessoa o destino, o título e o corpo completo, mais os avisos. Pergunte se pode enviar. Você NÃO DEVE enviar sem um sim explícito dado depois dessa prévia; um pedido anterior de "abra o issue" não vale como confirmação do texto final. Se a pessoa pedir ajuste, altere o arquivo e volte ao passo 3.

5. **Envie.** O mesmo comando com `--enviar` (e `--comentar <número>` no caso de duplicata aberta). O script imprime o endereço do issue. Se ele informar que o `gh` não está disponível, entregue à pessoa o caminho do relatório e o endereço <https://github.com/smarza/ng-smz/issues/new>, e pare aqui.

6. **Registre no app.**
   - Acrescente ao fim do relatório a linha `Issue: <endereço>`.
   - Se existe contorno no código, atualize o comentário para `// TODO(lib): smarza/ng-smz#<número> — remover quando <condição>`.
   - Diga à pessoa o endereço do issue e o que fazer quando ele fechar: atualizar o pacote e remover o contorno.

Um relatório por envio. Não aplique labels nem atribua responsáveis: o repositório da lib faz isso a partir do bloco de metadados.

## Critério de conclusão

O endereço do issue ou do comentário foi entregue à pessoa e gravado no relatório, ou a pessoa recebeu o relatório pronto para colar no navegador. Nos dois casos, todo contorno ligado ao problema cita o número do issue, quando ele existe.
