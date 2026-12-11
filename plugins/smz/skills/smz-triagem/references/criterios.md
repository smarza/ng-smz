# Critérios de responsabilidade

## Conteúdo

- Pergunta central
- Tabela de vereditos
- Perguntas de desempate
- Casos que enganam
- Zona cinzenta
- Contorno temporário
- Confiança

## Pergunta central

A lib é responsável pelo que ela renderiza, calcula e promete na API pública e na documentação. O projeto é responsável pela configuração, pelos dados, pelas regras de negócio e pelo que ele mesmo escreve em volta da lib.

Pergunta que decide a maioria dos casos: **outro app, usando a lib do jeito documentado, encontraria o mesmo problema?** Se sim, é da lib. Se o problema depende de algo que só este app tem, é do projeto.

## Tabela de vereditos

| Veredito | Quando se aplica | Exemplos |
|---|---|---|
| `lib-bug` | O uso segue a documentação e o resultado contradiz a documentação, os tipos ou o comportamento da versão anterior. A causa está em código da lib. | Exceção lançada dentro da lib com entrada válida. Estilo inline da lib que vence o token que deveria controlá-lo (confirme antes que o tema do app está aplicado: o valor computado da variável `--smz-*` no elemento reflete o tema). Regressão depois de atualizar, sem nota de breaking change no CHANGELOG. Evento que não dispara, foco que se perde, valor que não chega ao form. |
| `lib-lacuna` | A lib funciona como documentada, mas falta a ela algo que um app comum precisa e que não dá para obter pela API pública. | Aparência com valor fixo, sem token. Falta de input, output, opção de builder ou template de extensão. Tipagem que obriga `as any`. Acessibilidade ausente (rótulo, foco, teclado). Componente que não respeita modo escuro ou densidade. |
| `lib-docs` | A lib funciona, mas `AI.md`, README, JSDoc ou tipos estão errados, omissos ou contraditórios e levaram ao uso errado. | Opção existente e não documentada. Exemplo da documentação que não compila. Passo de configuração que falta no guia. |
| `projeto` | A causa está no app. | Ver lista abaixo. |
| `atualizar` | Já corrigido em versão publicada mais nova que a instalada. | Issue fechado citando a versão; entrada no CHANGELOG. |
| `inconclusivo` | As evidências não sustentam nenhum dos anteriores, mesmo depois de tentar localizar a causa e isolar o problema. Se esses dois passos não foram tentados, a triagem não terminou. | Não foi possível reproduzir; causa não localizada; versões não conferidas. |

Causas típicas do veredito `projeto`:

- **Configuração.** Tailwind sem o preset ou sem os globs de `content` da lib; `themes/default.css` fora dos estilos; `provideSmzTheme` ou `SmzUiBuilder` ausente ou incompleto; componente auxiliar que a documentação manda montar e o app não montou.
- **Instalação.** Peer dependency fora da faixa (Angular, Tailwind 4, RxJS); dois exemplares do mesmo pacote; `node_modules` velho em relação ao `package.json`; versões diferentes entre kit, core e layout.
- **Estilo global do app.** Reset de CSS, restos de PrimeNG ou PrimeFlex, regra genérica (`button { … }`, `* { … }`, `table td { … }`) que alcança o DOM da lib.
- **Uso fora do documentado.** Chamada na ordem errada, opção inexistente, item listado em "Do not" do `AI.md`. Se o uso errado veio de um exemplo da própria documentação, o veredito é `lib-docs`, e o app corrige o uso também.
- **Aparência que o tema já resolve.** Existe token para o que a pessoa quer mudar; a mudança vai no arquivo de tema (`defineSmzTheme`), não em CSS.
- **Dados e regra de negócio.** Resposta do backend, estado do app, permissão, validação específica do domínio.
- **Legado congelado.** Layouts `athena` e `hephaestus`, `new-athena`, arquivos `smz-theme-<cor>.scss` e `extras/colors.scss`. Estão fora do contrato e saem na 22.0: o próximo passo é migrar para `@ngx-smz/layout` e para o arquivo de tema (seção de migração do `AI.md` do layout), e a lib não recebe correção para eles.

## Perguntas de desempate

Responda nesta ordem quando a tabela não bastar:

1. O app faz algo que a documentação proíbe ou não prevê? Sim → `projeto` (ou `lib-docs`, se a documentação induziu ao erro).
2. O problema some no uso mínimo, sem os estilos e wrappers do app? Sim → `projeto`.
3. A lib faz o que promete, e o que falta é uma capacidade (valor fixo, opção ou ponto de extensão ausente)? Sim → `lib-lacuna`, desde que passe no teste "outro app pediria o mesmo?".
4. A lib contradiz a documentação, os tipos ou a versão anterior, e a causa está localizada em um arquivo da lib? Sim → `lib-bug`.
5. A correção no app só é possível com um sinal de contorno? Sim → é da lib: `lib-bug` se contradiz algo documentado ou a versão anterior, `lib-lacuna` se a lib nunca ofereceu como mudar.

## Casos que enganam

- **"O erro aparece em um arquivo da lib."** Não basta. A lib pode estar recebendo `undefined` do app. Confira a entrada.
- **"Funcionava antes de atualizar."** Leia o CHANGELOG entre as duas versões. Mudança anunciada como breaking, com instrução de migração, é `projeto`. Mudança visível não anunciada é `lib-bug`. Mudança registrada em "Corrigido" ou "Alterado", sem marca de breaking: `projeto` se o app dependia do comportamento antigo fora do uso documentado; `lib-bug` se o app usava a lib do jeito documentado e o resultado visível mudou.
- **"Preciso que fique diferente só nesta tela."** Normalmente é `projeto`, resolvido com token em escopo, variante ou template. Vira `lib-lacuna` quando não há ponto de extensão algum.
- **"O design do cliente pede X."** A exigência é do projeto; a impossibilidade de atendê-la pelo tema é da lib. Antes de decidir, procure em `tokens/tokens.json`, nos tipos do tema, nas opções de configuração do pacote e nos métodos do builder. Só sem nenhum deles é `lib-lacuna`.
- **"A IA sugeriu um `::ng-deep` e funcionou."** Funcionar não decide nada. O fato de precisar de `::ng-deep` é o indício de `lib-bug` ou `lib-lacuna`.
- **"Só acontece com os nossos dados."** Dado válido segundo os tipos públicos que quebra a lib é `lib-bug` (lista vazia, texto longo, `null` em campo opcional).
- **"O layout encolhe ou estoura em uma resolução."** Sem configuração do app envolvida, é da lib, mesmo que só este cliente use aquela resolução: `lib-bug` se contradiz algo documentado, `lib-lacuna` se a lib nunca ofereceu como mudar.

## Zona cinzenta

- **Lib e projeto ao mesmo tempo.** Corrija a parte do app e reporte a parte da lib. O relatório diz o que já foi corrigido no app.
- **Necessidade só deste app.** Resolva no app pelos pontos de extensão públicos. Só reporte como `lib-lacuna` se a resposta a "outro app pediria o mesmo?" for sim.
- **Configuração ausente que a lib não avisa.** O app deixou de montar ou configurar algo que a documentação pede, e nada acusa o erro. Corrija no app (`projeto`). Reporte o aviso que falta como `lib-lacuna` só se outro app cairia no mesmo engano.
- **Preferência, não defeito.** Discordar de um padrão visual ou de comportamento da lib é `lib-lacuna` apenas quando não existe token ou opção para mudar. Havendo, é `projeto`.

## Contorno temporário

Vale só para `lib-bug` e `lib-lacuna` que bloqueiam uma entrega, e depois de o issue existir.

- O menor escopo possível: uma regra, um componente, um arquivo.
- Marcado no código, na linha acima:

  ```ts
  // TODO(lib): smarza/ng-smz#<número> — remover quando @ngx-smz/<pacote> >= <versão> corrigir <o quê>
  ```

- Descrito no relatório, na seção "Contorno atual".
- Removido quando o issue fechar e o app atualizar.

Contorno que já existe no código, sem issue: com veredito `lib-*`, abra o issue e marque a linha com o número. Com `projeto`, troque o contorno pela correção certa. Com `inconclusivo`, mantenha-o marcado com `// TODO(lib): triagem pendente` e inclua-o na lista do que falta coletar.

Contorno sem issue é o problema que esta skill existe para evitar.

## Confiança

| Confiança | Condição |
|---|---|
| alta | Causa localizada em arquivo e trecho, e reprodução em uso mínimo |
| média | Uma das duas |
| baixa | Nenhuma das duas; o veredito se apoia em documentação e sintoma |

A tabela vale para `lib-bug` e `lib-lacuna`. Para aparência, a galeria publicada da mesma versão conta como uso mínimo. Nos demais:

- `projeto`: alta quando a causa está em arquivo do app e corrigi-la elimina o sintoma, ou quando o caso cai em uma categoria explícita (legado congelado, ponto de extensão existente, passo de configuração documentado e ausente).
- `atualizar`: alta quando o issue fechado ou o CHANGELOG cita a versão e o sintoma é o mesmo.
- `lib-docs`: alta quando o trecho da documentação e os tipos publicados se contradizem.
- `inconclusivo` não leva confiança.

Veredito `lib-*` com confiança baixa pode ser reportado, desde que o relatório diga o que não foi verificado.
