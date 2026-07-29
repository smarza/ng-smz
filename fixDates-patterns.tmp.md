# fixDates / fixDateProperties — padrões reconhecidos

Operador RxJS `fixDates()` chama `fixDateProperties()` no objeto da resposta HTTP.  
Altera o **mesmo objeto** (in-place) e percorre objetos aninhados.

---

## Propriedades com valor `string`

| Padrão do nome | Exemplos | O que faz |
|---|---|---|
| Começa com `date` | `date`, `dateStart` | Converte para `Date` **só com dia** (remove hora) |
| Termina com `Date` | `startDate`, `endDate` | Converte para `Date` **só com dia** (remove hora) |
| Nome exato `birthdate` | `birthdate` | Converte para `Date` **só com dia** (remove hora) |
| Nome exato `createdAt` | `createdAt` | Converte para `Date` (mantém data e hora) |
| Nome exato `lastUpdate` | `lastUpdate` | Converte para `Date` (mantém data e hora) |
| Nome exato `lastUpdated` | `lastUpdated` | Converte para `Date` (mantém data e hora) |
| Nome exato `timestamp` | `timestamp` | Converte para `Date` (mantém data e hora) |
| Começa com `time` | `time`, `timeStart` | Converte para `Date` (mantém data e hora) |
| Termina com `Time` | `startTime`, `endTime` | Converte para `Date` (mantém data e hora) |

**Só com dia:** usa `Date.parse()` e depois cria `new Date(ano, mês, dia)` a partir dos valores UTC.

**Com hora:** usa `Date.parse()` e devolve `new Date(epoch)`.

---

## Propriedades com valor `number` (epoch)

| Padrão do nome | Exemplos | O que faz |
|---|---|---|
| Começa com `date` | `date`, `dateStart` | Converte epoch para `Date` |
| Termina com `Date` | `startDate`, `endDate` | Converte epoch para `Date` |

- Valor **> 99999999999** → trata como **milissegundos**
- Caso contrário → trata como **segundos** (multiplica por 1000)

---

## Objetos aninhados

| Tipo do valor | O que faz |
|---|---|
| `object` | Chama `fixDateProperties()` de forma recursiva |

---

## O que **não** é convertido

- Propriedades com outros nomes (ex.: `updatedAt`, `dueOn`)
- Números epoch em `createdAt`, `timestamp`, `time*`, etc.
- Valores que já são `Date`
- Arrays (só entra se o array for tratado como objeto filho na recursão — elementos dentro de arrays **não** são percorridos por índice)

---

## Uso

```typescript
this.http.get<MyDto>(url).pipe(fixDates());
```

Ficheiros: `rbk-utils/utils/operators.ts` · `rbk-utils/utils/utils.ts`
