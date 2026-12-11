# Agente smz para apps consumidores

Guia para quem desenvolve um app que usa `@ngx-smz/ui-kit`, `@ngx-smz/core` ou `@ngx-smz/layout` com a ajuda de uma IA (Claude Code, Cursor ou GitHub Copilot).

## Conteúdo

- [Para que serve](#para-que-serve)
- [Pré-requisitos](#pré-requisitos)
- [Instalar](#instalar)
- [Ligar no projeto](#ligar-no-projeto)
- [Quando usar](#quando-usar)
- [Como usar](#como-usar)
- [O que esperar](#o-que-esperar)
- [Os vereditos](#os-vereditos)
- [O que vai para o issue](#o-que-vai-para-o-issue)
- [Depois do issue](#depois-do-issue)
- [Problemas comuns](#problemas-comuns)

## Para que serve

Quando algo da lib se comporta mal em um app, a IA costuma resolver no próprio app: um `::ng-deep`, um `!important`, um `setTimeout`. O app passa a funcionar, a lib continua com o defeito, e o próximo app repete o contorno.

O plugin `smz` coloca no seu assistente um agente que conhece a lib e responde a uma pergunta antes de qualquer correção: **isso é da lib ou do projeto?** Se for da lib, ele escreve o relatório e abre o issue em [smarza/ng-smz](https://github.com/smarza/ng-smz/issues), com o projeto, o desenvolvedor, as versões, o caso de uso e a reprodução. Se for do projeto, ele diz o que corrigir e qual trecho da documentação sustenta a correção.

## Pré-requisitos

| Precisa | Para quê |
|---|---|
| Node 18 ou mais novo | Rodar os scripts do plugin (não instalam nada) |
| Git | Identificar o projeto e o desenvolvedor |
| [GitHub CLI](https://cli.github.com) autenticado | Procurar issues parecidos e abrir o issue. Opcional |

Para autenticar o GitHub CLI, uma vez:

```bash
gh auth login
```

Qualquer conta do GitHub serve; o repositório da lib é público. Sem o GitHub CLI o agente faz a triagem e o relatório do mesmo jeito, e entrega o texto para você colar em <https://github.com/smarza/ng-smz/issues/new/choose>.

## Instalar

O marketplace é o próprio repositório da lib: `smarza/ng-smz`. O plugin se chama `smz`.

### Claude Code

No terminal:

```bash
claude plugin marketplace add smarza/ng-smz
```

```bash
claude plugin install smz@ng-smz
```

Dentro de uma sessão, os mesmos comandos começam com `/plugin` (`/plugin marketplace add smarza/ng-smz`). No app desktop, o plugin também aparece em Personalizar, Plugins, depois de adicionado o marketplace.

Para conferir: abra uma sessão no app e digite `/smz`. As skills `smz:smz-triagem`, `smz:smz-relatorio` e `smz:smz-abrir-issue` devem aparecer na lista.

Para atualizar:

```bash
claude plugin marketplace update ng-smz
```

```bash
claude plugin update smz@ng-smz
```

### GitHub Copilot

No Copilot CLI:

```bash
copilot plugin marketplace add smarza/ng-smz
```

```bash
copilot plugin install smz@ng-smz
```

O VS Code enxerga os plugins instalados pelo Copilot CLI. Para instalar pelo próprio VS Code, habilite os plugins e registre o marketplace nas configurações (`settings.json`):

```json
{
  "chat.plugins.enabled": true,
  "chat.plugins.marketplaces": ["smarza/ng-smz"]
}
```

Depois, abra o editor de Agent Customizations e instale `smz` a partir do marketplace `ng-smz`.

Para atualizar:

```bash
copilot plugin marketplace update ng-smz
```

```bash
copilot plugin update smz
```

### Cursor

Para o time (plano Teams ou Enterprise), um admin:

1. Abre o Dashboard do Cursor, em Plugins e MCPs.
2. Em Team Marketplaces, escolhe Add Marketplace e Import from Repo.
3. Informa `https://github.com/smarza/ng-smz`.

Cada pessoa então abre o marketplace `ng-smz` em Customize, Plugins, e instala `smz`.

Para uma máquina só, sem marketplace de time, copie a pasta do plugin para a área local do Cursor e reinicie o editor:

```bash
git clone --depth 1 https://github.com/smarza/ng-smz.git
```

```text
ng-smz/plugins/smz  →  ~/.cursor/plugins/local/smz
```

No Windows, o destino é `%USERPROFILE%\.cursor\plugins\local\smz`. Para atualizar, repita a cópia.

## Ligar no projeto

O agente só ajuda quando é chamado. Para que a IA do seu projeto pare sozinha antes de escrever um contorno, cole o trecho abaixo no arquivo de instruções do app: `AGENTS.md` (Cursor, Copilot e outros), `CLAUDE.md` (Claude Code) ou `.github/copilot-instructions.md`.

```markdown
## @ngx-smz

Antes de contornar `@ngx-smz/*` por fora, faça a triagem com a skill `smz-triagem` (plugin `smz`):
CSS contra classes ou tags internas da lib (`.p-*`, `.smz-*`, `ui-*`, `[data-smz-part]`), `::ng-deep`,
`!important`, `--smz-*` escrito à mão, `as any` em API da lib, `setTimeout` ou `detectChanges()` para
acertar o tempo de um componente da lib, `patch-package`.

- Defeito ou lacuna da lib: escreva o relatório (`smz-relatorio`) e abra o issue (`smz-abrir-issue`).
- Contorno só com a entrega bloqueada, no menor escopo, marcado com
  `// TODO(lib): smarza/ng-smz#<issue> — remover quando <condição>`.
- Aparência se muda no arquivo de tema (`defineSmzTheme`), nunca em CSS contra o DOM da lib.
```

Mesmo sem esse trecho, a partir da versão que traz a seção "Workarounds and reporting" os arquivos `AI.md` dos três pacotes (em `node_modules/@ngx-smz/<pacote>/`) dão a mesma orientação a qualquer agente que os leia.

## Quando usar

Chame o agente quando:

- um componente, builder ou serviço da lib faz algo diferente do que a documentação diz;
- a IA (ou você) está prestes a escrever `::ng-deep`, `!important`, `setTimeout`, `as any` ou um seletor de classe interna em cima de algo da lib;
- você quer mudar uma aparência e não acha o token, ou falta uma opção no builder;
- algo quebrou ou mudou de cara depois de atualizar um pacote `@ngx-smz/*`;
- aparece um erro com arquivos de `@ngx-smz` na pilha;
- você não sabe se o problema é de configuração do seu app (Tailwind, tema, versões);
- você herdou um projeto e quer saber quantos contornos contra a lib ele carrega.

Não precisa do agente quando:

- a dúvida é como usar a lib: o `AI.md` do pacote responde, e o seu assistente pode lê-lo direto;
- o problema é regra de negócio, dado do backend ou estado do seu app;
- a tela usa o legado congelado (layouts `athena` e `hephaestus`, `smz-theme-<cor>.scss`): ele sai na 22.0 e não recebe correção. O caminho é migrar, conforme `docs/design-system/` deste repositório.

## Como usar

Descreva o problema em linguagem natural, com o que acontece e o que você esperava. Exemplos:

```text
O título do diálogo fica colado na borda de baixo do cabeçalho. Isso é bug da smz ou do meu projeto?
```

```text
Use o agente smz-especialista: a tabela mostra cursor de mão em toda linha, mesmo sem clique configurado.
```

```text
Varra o projeto atrás de contornos contra a lib smz e me diga quais deveriam virar issue.
```

```text
A triagem deu lib-lacuna. Gere o relatório e abra o issue.
```

Como chamar em cada cliente:

| Cliente | Agente | Uma skill só |
|---|---|---|
| Claude Code | peça pelo nome (`smz-especialista`) ou descreva o problema; ele é escolhido pela descrição | `/smz:smz-triagem`, `/smz:smz-relatorio`, `/smz:smz-abrir-issue` |
| GitHub Copilot | no VS Code, selecione `smz-especialista` no seletor de agents do chat; no CLI, peça pelo nome | no VS Code, `/smz-triagem`, `/smz-relatorio`, `/smz-abrir-issue`; no CLI, peça a skill pelo nome |
| Cursor | peça pelo nome no chat do Agent | `/smz-triagem`, `/smz-relatorio`, `/smz-abrir-issue` |

As três skills funcionam separadas. A ordem natural é triagem, relatório, issue, e o agente `smz-especialista` percorre as três.

## O que esperar

Uma sessão típica, do começo ao fim. O exemplo é o caso real do issue [smarza/ng-smz#160](https://github.com/smarza/ng-smz/issues/160).

1. **Você descreve o problema.** "Pintei o cabeçalho dos diálogos pelo tema e o título ficou colado na base da faixa."

2. **O agente coleta o ambiente.** Lê as versões instaladas em `node_modules`, compara com as publicadas e avisa se há peer dependency fora da faixa ou pacote desatualizado. Se faltar o caso de uso ou o comportamento esperado, ele pergunta.

3. **O agente investiga.** Lê o `AI.md` do pacote, procura issues parecidos, abre o código da lib em `node_modules` e tenta reproduzir com o uso mínimo.

4. **Você recebe o veredito, com as evidências:**

   ```markdown
   ## Triagem smz

   - **Veredito:** lib-bug
   - **Pacote:** @ngx-smz/core@21.11.0
   - **Confiança:** alta
   - **Sintoma:** o padding inferior do cabeçalho do diálogo fica em 0 mesmo com `dynamicDialog.header.padding` no tema
   - **Evidências:**
     1. `padding` computado de `.p-dialog-header`: esperado `10.5px 14px`, medido `14px 14px 0px`
     2. `smz-dialogs.service.ts` escreve `'padding-bottom': '0em'` no estilo inline do cabeçalho, que vence a regra do token
     3. Nenhum issue aberto com o mesmo sintoma
   - **Próximo passo:** relatório e issue; contorno temporário se a entrega estiver bloqueada
   ```

5. **O agente escreve o relatório.** Antes, pergunta o que só você sabe: o caso de uso, o impacto e se o nome do projeto pode aparecer em público. O arquivo fica em `docs/smz-reports/<data>-<resumo>.md`, no seu app.

6. **Você lê a prévia e confirma.** O agente valida o relatório (seções, metadados, busca por e-mail, segredo e endereço interno), mostra o título e o corpo completos e pergunta se pode enviar. Nada sai sem o seu sim.

7. **O issue é aberto.** Você recebe o endereço. O relatório ganha a linha `Issue: <endereço>`, e o contorno no código, se existir, passa a citar o número:

   ```scss
   // TODO(lib): smarza/ng-smz#160 — remover quando @ngx-smz/core corrigir o padding do cabeçalho do diálogo
   ```

Quando o veredito é `projeto`, a sessão termina no passo 4, com a correção a fazer no app.

## Os vereditos

| Veredito | Significa | O que fazer |
|---|---|---|
| `lib-bug` | A lib, usada como documentado, faz algo diferente do que promete | Relatório e issue |
| `lib-lacuna` | Falta à lib um token, uma opção ou um ponto de extensão que outros apps também usariam | Relatório e issue |
| `lib-docs` | A lib funciona, e a documentação está errada ou omissa | Relatório e issue |
| `projeto` | A causa está no app: configuração, versões, CSS global, dados, regra de negócio | Corrigir no app |
| `atualizar` | Já corrigido em versão publicada | Atualizar o pacote |
| `inconclusivo` | Falta evidência | Coletar o que o agente listar e repetir a triagem |

O veredito vem com um grau de confiança. Com confiança baixa, o agente diz o que não conseguiu verificar; você pode reportar assim mesmo, e o relatório registra a ressalva.

## O que vai para o issue

O repositório da lib é público. O relatório leva:

- nome do projeto (ou um apelido, se você preferir) e endereço do repositório, se puder ser público;
- seu nome do git e seu login do GitHub;
- versões instaladas dos pacotes `@ngx-smz/*`, do Angular e do Tailwind; navegador e sistema;
- caso de uso, esperado e obtido, reprodução mínima, causa provável, sugestão, contorno atual e impacto;
- o veredito da triagem e as evidências.

Nunca leva: e-mail, senha, token, conteúdo de `.env` ou de `environment*.ts`, endereço interno, dado real de cliente ou de usuário, nem código do seu app além do trecho mínimo de reprodução, com nomes genéricos. O script de envio bloqueia o relatório quando encontra e-mail, token ou IP de rede interna, e avisa sobre endereços que não reconhece. A revisão final é sua: leia a prévia antes de dizer sim.

## Depois do issue

- Acompanhe pelo endereço recebido. Quem mantém a lib pode pedir mais informação no próprio issue.
- A correção sai em uma versão nova do pacote, citada no fechamento do issue e no CHANGELOG.
- Atualize o pacote, confira que o problema sumiu e remova o contorno. Para achar os contornos marcados:

  ```bash
  git grep -n "TODO(lib)"
  ```

- Os relatórios em `docs/smz-reports/` são o histórico do que o projeto já pediu à lib. Vale versioná-los.

## Problemas comuns

| Sintoma | Causa e saída |
|---|---|
| O plugin não aparece depois de instalar | Reinicie a sessão ou o editor. No Claude Code, confira com `claude plugin list`; no VS Code, confira `chat.plugins.enabled` |
| `coletar-contexto: não há package.json nesta pasta` | O assistente está fora da raiz do app. Abra a sessão na pasta que tem o `package.json` do app |
| Aviso de pacote em `package.json` e fora de `node_modules` | Rode a instalação de dependências antes da triagem |
| `o GitHub CLI não está instalado ou não está autenticado` | Rode `gh auth login`, ou cole o relatório em <https://github.com/smarza/ng-smz/issues/new/choose> |
| O agente achou um issue igual e aberto | Ele propõe comentar no issue existente com o contexto do seu projeto, em vez de abrir outro |
| `abrir-issue` acusa e-mail, token ou IP | Remova o dado do relatório. Se for um falso positivo dentro de um trecho de código, troque o valor por um genérico |
| Veredito `inconclusivo` | Faça o que o agente listou (normalmente reproduzir em uso mínimo ou medir um valor) e peça a triagem de novo |
| A varredura de contornos traz centenas de linhas | Comece pelos achados de força "forte" e agrupe por componente; os de força "fraca" só aparecem com `--todos` |
