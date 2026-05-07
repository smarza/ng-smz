# Filtros correlacionados por subconjunto de linhas (`smz-ui-table`)

## Visão geral

**Contexto consistente entre pesquisa, filtros e listas de valores**

Em tabelas com filtros por coluna e pesquisa global, as listas dos menus (dropdown e multiselect) costumam ser montadas sobre o conjunto completo de registros. Quando o usuário já restringiu a grade por um critério, continuar a ver todas as opções do cadastro desalinha a interface com o recorte atual e favorece combinações sem dados correspondentes.

O modo descrito neste documento recalcula o subconjunto de linhas relevantes sempre que a pesquisa ou qualquer filtro de coluna é alterado. As opções apresentadas nos menus passam a refletir esse contexto, em sintonia com o que a tabela exibe. A correlação entre colunas (por exemplo, cidade e bairro) resulta desse recálculo global, sem configuração explícita de dependências entre campos.

O comportamento é opcional por tabela: quem não o ativar mantém o fluxo já suportado hoje.

---

Documento de produto e diretrizes de implementação para o comportamento em que **qualquer alteração de filtro** (pesquisa global ou filtro de coluna) **recalcula** as linhas exibidas a partir do **dataset mestre**, de forma que listas de opções (dropdown / multiselect) **automaticamente** reflitam um universo mais restrito — **sem** configurar dependência explícita entre colunas (ex.: “bairro depende de cidade”).

---

## O que é a feature?

É um modo **opt-in** da tabela em que:

1. Existe um **dataset mestre** (o que o host fornece: `items` / resultado de `source`), imutável como fonte da verdade.
2. O estado atual inclui **pesquisa global** + **filtros de coluna** (como hoje).
3. Sempre que **qualquer** desses critérios muda, o componente **reaplica todos os filtros** sobre o mestre e obtém um **array derivado de linhas** que passa a ser o `value` efetivo da tabela (o que alimenta linhas, clone para skeleton, etc.).
4. As opções dos filtros do tipo lista passam a ser calculadas a partir desse **subconjunto contextual** (ver regra mecânica abaixo), em vez de sempre a partir do mestre inteiro.

**Efeito prático:** *Cidade* e *Bairro* com multiselect passam a “conversar” porque, após filtrar por cidade, **as linhas da tabela já são só as daquela cidade**; o `uniqueFilter` (ou equivalente) sobre essas linhas naturalmente reduz as opções de bairro — **sem** grafo pai/filho no fluent.

**Objetivos:**

- Modelo **global e simples**: nada de `cascadeParentFields` ou ordem de dependência entre colunas.
- **Pesquisa global** entra no mesmo pipeline: mudou o texto global → recalcula subconjunto → opções e linhas coerentes com o que o usuário vê.
- **Retrocompatibilidade:** modo desligado = comportamento **convencional** atual (tabela com dataset cheio; PrimeNG aplica filtros internamente; opções a partir de todos os itens).

---

## Comportamento padrão: filtro convencional (default)

- **Default:** modo de subconjunto derivado **desligado**.
- Fluxo atual: `[value]` com todos os itens; filtros do PrimeNG restringem visualmente; opções de dropdown/multiselect via `uniqueFilter` sobre o array **completo**.
- Nenhuma mudança obrigatória para consumidores que não ativarem o novo modo.

---

## Como funciona o modo “subconjunto reativo” (visão técnica)

### 1. Duas ideias centrais

**A) Linhas exibidas**

Após qualquer mudança relevante, calcular:

`displayedRows = applyAllFilters(masterItems, { global, columnFilters })`

e usar `displayedRows` como base das linhas da tabela (respeitando paginação/ordenação já existentes).

**B) Opções de cada filtro de lista**

Para **não** colapsar o multiselect da própria coluna a um único valor enquanto o usuário ainda escolhe, a fonte de linhas para montar **as opções da coluna X** deve ser:

`rowsForOptionsOfX = applyAllFiltersExceptColumn(masterItems, { global, columnFilters }, excludeField: X)`

Ou seja: **mesma regra global para todos** — não há “coluna pai”; há apenas “todos os filtros menos o da coluna atual” para popular o dropdown daquela coluna. Isso evita bug clássico em que o `value` já está filtrado por bairro e o multiselect de bairro só mostra um item.

Resumo:

| Uso | Conjunto de linhas |
|-----|---------------------|
| Renderizar **corpo** da tabela | todos os filtros ativos |
| Popular **opções** do filtro da coluna **X** | todos os filtros ativos **exceto** o filtro de **X** |

A pesquisa global **sempre** entra nos dois casos quando estiver ativa.

### 2. O que dispara recálculo

- Alteração na **pesquisa global**.
- Alteração ou limpeza de **qualquer** filtro de coluna (incluindo um a um no menu do filtro).
- Botão **Limpar filtros** (zera critérios e restaura linhas = mestre completo).
- Troca do **dataset mestre** (`items` / emissão de `source`).

### 3. Limpar filtros e itens “totais”

- **Limpar um filtro** ou **Limpar filtros**: recalcular a partir do **mesmo** `masterItems`; nunca “perder” o array original enviado pelo host.
- O que se restabelece é o **subconjunto derivado** igual ao mestre quando não há critérios — não substituir a referência do mestre no host por um subset persistente como nova fonte de verdade.

### 4. Consistência dos valores selecionados

Quando `rowsForOptionsOfX` ou `displayedRows` mudam:

- Se o valor atual do filtro de **X** não for mais compatível com as novas opções ou com as linhas exibidas, **limpar** ou **podar** o valor (multiselect).
- Evita estado impossível no PrimeNG e seleções órfãs após limpar outro filtro ou o global.

---

## Habilitação via API fluente da tabela

A configuração é **um flag no builder da tabela** (não por coluna):

```typescript
new SmzTableBuilder()
  .setTitle('…')
  // … colunas e filtros como hoje …
  .useReactiveFilteredRows() // nome ilustrativo: opt-in ao modo subconjunto reativo
  .build();
```

**Representação no estado (exemplo):**

```typescript
// Em SmzTableState (ou viewport / behavior)
filterBehavior: 'conventional' | 'reactiveSubset';
// default: 'conventional'
```

Nomes finais (`useReactiveFilteredRows`, `filterBehavior`, etc.) alinham-se ao padrão do pacote na implementação.

**Regras:**

- Com modo desligado: sem alteração de comportamento.
- Com modo ligado: o componente mantém internamente referência ao mestre e deriva `displayedRows` + conjuntos para opções conforme as seções acima.

---

## Implementação segura e inteligente (evitar bugs)

| Risco | Mitigação |
|--------|-----------|
| **Filtro duplo (PrimeNG + subset)** | Definir uma única fonte de verdade: ou o Prime aplica filtros sobre o mestre (modo convencional), ou o modo reativo aplica tudo no mestre e o `value` já vem filtrado — evitar aplicar a mesma regra duas vezes. Documentar a estratégia escolhida (ex.: sincronizar `table.filters` com o pipeline). |
| **Opções da coluna X com filtro X incluído** | Sempre usar `applyAllFiltersExceptColumn` (ou equivalente) para `[options]` do filtro X. |
| **Referência do mestre** | Guardar `masterItems` por referência estável; recalcular apenas derivados; ao receber novos `items` do host, atualizar mestre e refazer pipeline. |
| **Performance** | Memoizar por assinatura `(master identity/length + serialização estável dos filtros + global)`; debounce leve no global se necessário. |
| **`OnPush`** | `markForCheck` / sinais quando `displayedRows` ou mapas de opções mudarem. |
| **Viewport / persistência** | Ao restaurar estado do `localStorage`, reaplicar filtros sobre o **mestre atual** na ordem: global e colunas, depois revalidar valores. |
| **Async / `items$`** | Novo mestre emitido → atualizar referência → recalcular; política clara se filtros antigos deixam de ser válidos (revalidar/limpar). |

---

## Resumo

| Aspeto | Decisão |
|--------|---------|
| **Default** | Modo convencional: sem recalcular `value` a partir do mestre; opções sobre o dataset cheio. |
| **Opt-in** | Um switch no **table builder** ativa o modo de **subconjunto reativo**. |
| **Dependência entre colunas** | **Não** há; o efeito “cidade → bairro” emerge porque as **linhas** (e as opções, com a exceção da coluna atual) refletem **todos** os outros filtros + global. |
| **Global** | Sempre parte do pipeline de restrição. |
| **Limpar** | Restaura critérios e volta a exibir o mestre completo; mestre do host não é corrompido por subsets. |
| **Opções por coluna** | Filtros de todas as colunas **exceto a própria** (+ global), sobre o mestre. |

---

## Referência no código atual (baseline)

Hoje `table.component.html` usa `(clonedData.items | uniqueFilter …)` sobre o array completo clonado. O modo reativo implica: (1) manter cópia/referência do mestre; (2) derivar o array que substitui ou complementa esse fluxo para linhas e para o cálculo de opções com a regra “exceto coluna atual”; (3) integrar com `onFilter`, pesquisa global e `clear` sem duplicar lógica do PrimeNG.
