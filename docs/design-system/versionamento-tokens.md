# Versionamento de tokens

Os tokens são API pública das três bibliotecas. Esta página diz o que conta como mudança incompatível, como um token é depreciado, onde cada mudança é registrada e como um app mede o impacto de uma atualização.

As três libs usam a mesma versão e acompanham a major do Angular (linha 21.x hoje; a próxima major é a 22.0). A regra de base vem do [ADR 0001](./adr-0001-contrato-de-tema.md), decisão 10: token renomeado ou removido segue semver, com depreciação antes e remoção só em major.

## O que é a superfície versionada

| Item | Onde está |
|---|---|
| Caminho do token (`table.row.selected.background`) | `tokens/tokens.json`, campo `path` |
| Nome da variável CSS (`--smz-table-row-selected-background`) | `tokens/tokens.json`, campo `cssVar` |
| Valor padrão, por modo e por densidade | `tokens/tokens.json`, campos `value` e `density` |
| Forma do arquivo de tema | `SmzThemeDefinition`, `tokens/theme.schema.json` |
| Chaves de `defaults` lidas pelos componentes | tabela em [`contrato.md`](./contrato.md#props-padrão-defaults) |
| Formato do próprio `tokens.json` | campo `$schemaVersion` (hoje `1`) |

## Classificação das mudanças

| Mudança | Tipo | Onde pode entrar |
|---|---|---|
| Token novo cujo padrão reproduz o visual atual | compatível | minor ou patch |
| Entrada de galeria ou cena nova | compatível | minor ou patch |
| Descrição, `components` ou utilitário Tailwind adicional de um token | compatível | minor ou patch |
| Renomear um token (caminho) | incompatível | major, depois de depreciação com alias |
| Remover um token | incompatível | major, depois de depreciação |
| Renomear ou remover uma variável CSS (`cssVar` ou alias em canais) | incompatível | major, depois de depreciação |
| Mudar o padrão de um token de forma visível (cor, raio, tamanho, sombra, peso) | incompatível | major. Em minor só como correção de defeito, registrada em "Alterado" com o valor antigo e o novo |
| Mudar a referência padrão de um token sem mudar o valor resolvido no preset padrão | compatível, com aviso | minor, registrada em "Alterado": afeta temas que sobrescrevem o token de origem antigo ou o novo |
| Mudar o tipo de um token ou o significado de uma chave de `defaults` | incompatível | major |
| Remover uma chave de `defaults` ou mudar o padrão embutido de um componente | incompatível | major |
| Aumentar `$schemaVersion` | incompatível para quem lê o JSON | major |

"Visível" quer dizer: alguma captura da galeria (`e2e/design-system`) muda com o preset padrão. Se a captura não muda, a alteração é compatível.

Durante a pré-release `21.10.0-next.N` o contrato ainda está sendo fechado e tokens novos podem ser ajustados entre duas `next`. Cada ajuste é registrado no CHANGELOG da mesma forma.

## Depreciação

Um token não é renomeado nem removido diretamente. O caminho:

1. O token novo entra no catálogo.
2. O token antigo continua existindo, com o campo `$deprecated` na definição (`token.models.ts`) e uma mensagem que cita o substituto. O padrão do antigo passa a ser uma referência ao novo quando as camadas permitem, para os dois andarem juntos.
3. `npm run build:design-tokens` propaga a marca: o tipo gerado ganha `@deprecated` no JSDoc (o editor risca o campo no arquivo de tema) e `tokens.json` ganha o campo `deprecated` no token.
4. O CHANGELOG registra a depreciação na seção "Depreciado", com o substituto e a versão de remoção.
5. O token antigo sai na major seguinte, registrado em "Removido".

Hoje nenhum token do catálogo está depreciado. `defineSmzTheme` não avisa em runtime quando um tema usa um token depreciado: o sinal é o `@deprecated` no tipo e o campo `deprecated` no JSON.

## Calendário já decidido

| Item | Situação na 21.x | Remoção |
|---|---|---|
| Canais RGB `--smz-color-*` (alias de cada cor semântica) | mantidos em sincronia pelo motor | 22.0 |
| Variáveis legadas (`--surface-*`, `--text-color`, `--primary-color`…) e `legacy-layout.scss` | alias | 22.0 |
| Layouts `athena`, `new-athena` e `hephaestus` do core | congelados, `@deprecated`, aviso no console em desenvolvimento | 22.0 |
| `resources/scss/extras/colors.scss` (`materialize-*`) e os 13 `smz-theme-<cor>.scss` | congelados | 22.0 |
| Opção `important: true` do preset Tailwind do core | mantida | 22.0 |
| Classes `p-*` usadas como gancho | mantidas até o componente entrar no contrato e por mais uma minor | listadas a cada release |

Para sair dos aliases antes da remoção, use o codemod do pacote do kit: `npx smz-theme migrate src/theme.css --out src/app/app.theme.ts` gera o arquivo de tema a partir das variáveis antigas, e `npx smz-theme migrate --overrides <folha>` lista, para cada variável legada, utilitário antigo ou seletor interno encontrado, o token que o substitui.

## Registro nos CHANGELOGs

| Mudança em | Arquivo |
|---|---|
| Tokens do kit, motor, presets, CLI, catálogo | `CHANGELOG.md` da raiz, seção `[Unreleased]`, bloco `@ngx-smz/ui-kit` |
| Tokens dos módulos do core (`table`, `dynamicDialog`, `form`…) | `projects/ngx-smz-ui/CHANGELOG.md` |
| Tokens da casca (`layout`, `layoutErrors`, `configurator`) | `projects/ngx-smz-ui-layout/CHANGELOG.md` |

O catálogo é um só e mora no kit, então a entrada do pacote dono do componente cita o grupo de tokens e a raiz registra a contagem do catálogo.

Regras da entrada:

- Uma subseção por versão (`### 21.10.0-next.N`), com as seções do Keep a Changelog já usadas no repositório: "Adicionado", "Alterado", "Depreciado", "Removido", "Corrigido".
- Cite o caminho do token, não só o componente: `table.row.selected.background`.
- Em "Alterado", escreva o padrão antigo e o novo.
- Em "Depreciado" e "Removido", escreva o substituto.
- Mudança incompatível vem marcada como tal na primeira linha do item.

## Como o app mede o impacto

O catálogo publicado é a referência: `node_modules/@ngx-smz/ui-kit/tokens/tokens.json`.

1. Antes de atualizar, guarde uma cópia:

```bash
cp node_modules/@ngx-smz/ui-kit/tokens/tokens.json tokens.before.json
```

2. Atualize o pacote e compare:

```bash
node -e "
const load = (file) => new Map(require(file).tokens.map((t) => [t.path, t]));
const before = load('./tokens.before.json');
const after = load('./node_modules/@ngx-smz/ui-kit/tokens/tokens.json');
for (const [path, t] of before) {
  const now = after.get(path);
  if (!now) console.log('removido   ', path);
  else if (now.cssVar !== t.cssVar) console.log('variável   ', path, t.cssVar, '->', now.cssVar);
  else if (JSON.stringify(now.value) !== JSON.stringify(t.value)) console.log('padrão     ', path, JSON.stringify(t.value), '->', JSON.stringify(now.value));
  if (now && now.deprecated && !t.deprecated) console.log('depreciado ', path, now.deprecated);
}
for (const path of after.keys()) if (!before.has(path)) console.log('novo       ', path);
"
```

3. Leia o resultado:

| Linha | O que fazer |
|---|---|
| `removido` | O arquivo de tema que cita o caminho deixa de compilar (`defineSmzTheme` lança erro). Troque pelo substituto do CHANGELOG. |
| `variável` | Procure o nome antigo da variável no CSS do app. |
| `padrão` | Só afeta o app se o tema não sobrescreve o token. Confira o componente na galeria. |
| `depreciado` | Troque quando puder; o token sai na próxima major. |
| `novo` | Nada a fazer. |

4. Valide o arquivo de tema contra a versão nova. A compilação TypeScript acusa caminho removido, e o build do CSS acusa caminho e referência inválidos:

```bash
npx smz-theme build src/app/app.theme.ts --out src/theme.generated.css
```

5. Abra a galeria do app (`design-system/gallery`) nos componentes apontados pelo diff.

Não há comando pronto de comparação no CLI `smz-theme`; o trecho acima é a forma atual.

## Para quem altera o catálogo

O que rodar e como gravar capturas está na seção de Design System do `AGENTS.md`. Em resumo: toda mudança de catálogo passa por `npm run build:design-tokens`, pelos três gates (`check:design-tokens-generated`, `check:component-tokens`, `check:design-tokens`) e pelas capturas de `e2e/design-system`. Uma captura existente que muda com o preset padrão indica mudança visível de padrão, que é incompatível pela tabela acima.
