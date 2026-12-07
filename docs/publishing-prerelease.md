# Publicar e testar pré-releases (`@ngx-smz/ui-kit`, core, layout)

Objetivo: validar o fim do PrimeNG em outros projetos **sem tocar no `latest`**.

## Versões

Pré-release SemVer + dist-tag `next`. Ranges como `^21.8.0` e o `latest` **não** enxergam pré-releases.

As três libs (`@ngx-smz/ui-kit`, `@ngx-smz/core`, `@ngx-smz/layout`) usam **a mesma versão** e acompanham a major do Angular: **21.10.0-next.17** (linha Angular 21). Ao subir para Angular 22, a major das três sobe junto.

Para uma nova rodada, incremente `next.N` nas três libs (npm não aceita republicar a mesma versão).

## Opção A — tarball local (sem registry, zero risco)

```bash
npm run build-prod-smz-ui-kit && node scripts/publish-smz-ui.mjs --package kit --pack --skip-build
node scripts/publish-smz-ui.mjs --package core --pack
node scripts/publish-smz-ui.mjs --package layout --pack
```

Gera `dist/packs/*.tgz`. No projeto consumidor: `npm i C:/Git/Pessoal/ng-smz/dist/packs/ngx-smz-ui-kit-21.10.0-next.17.tgz` (e os outros dois).

## Opção B — npm com dist-tag `next`

Ordem obrigatória: kit → core → layout.

```bash
npm run publish:kit -- --tag next
npm run publish:core -- --tag next
npm run publish:layout -- --tag next
```

O script **recusa** publicar uma versão pré-release sem `--tag`. Use `--dry-run` para ensaiar. No consumidor:

```bash
npm i @ngx-smz/ui-kit@next @ngx-smz/core@next @ngx-smz/layout@next
```

## Opção C — pipeline do GitHub Actions (recomendada)

O workflow [`publish.yml`](../.github/workflows/publish.yml) publica kit → core → layout sozinho:

| Push em | dist-tag | Versão esperada |
|---------|----------|-----------------|
| `staging` | `next` | pré-release (`21.10.0-next.N`) |
| `main` | `latest` | estável (`21.10.0`) |

Regras: roda vitest, `check:primeng` e o build de produção antes; só publica versões que ainda não existem no npm (merge sem bump não publica nada); pré-release em `main` e estável em `staging` são ignoradas com aviso. Também roda manualmente em Actions → *Publish (npm)* → *Run workflow*, com a opção **dry_run** para ensaiar.

Autenticação por **Trusted Publishing (OIDC)**, sem token (e sem provenance, que o npm só aceita em repositório público). No cadastro do Trusted Publisher use a permissão de **publish** (a de "stage publish" não autoriza `npm publish` direto). Cadastro único em cada pacote (`@ngx-smz/ui-kit`, `@ngx-smz/core`, `@ngx-smz/layout`): npmjs.com → pacote → *Settings* → *Trusted Publisher* → GitHub Actions, com usuário `smarza`, repositório `ng-smz` e workflow `publish.yml`. Para publicar uma nova versão basta subir o número nos três `package.json` e mergear.

## Quando o GitHub Actions não roda

Em uma queda do GitHub Actions (consulte <https://www.githubstatus.com>), nenhum workflow é criado: as PRs ficam sem checks, e o GitHub as mostra como `CLEAN`; um push em `main` ou `staging` não publica. Foi o que aconteceu em 2026-12-02 (smarza/ng-smz#132).

1. **Não mergear sem checks.** PR sem nenhum check concluído conta como não verificada, não como verde. O `ci.yml` roda em toda PR, então uma PR sem checks significa que o Actions não rodou.
2. **Destravar o consumidor sem o npm.** Gere o tarball do build de produção da versão (Opção A, ou `npm pack` em `dist/<lib>`). O consumidor instala com `npm i --no-save <arquivo>.tgz`, valida e só commita depois de trocar para a versão do registro.
3. **Publicar localmente**, se a versão não puder esperar o Actions. O dono roda `npm login` (o Trusted Publishing não impede a publicação por token). Depois, a partir de `origin/main` (estável) ou `origin/staging` (pré-release com `--tag next`), na ordem kit → core → layout, apenas os pacotes com versão nova: `npm run publish:<pkg>`. O registro pode levar alguns minutos para listar a versão (`npm view @ngx-smz/<pkg>@<versão>`).
4. **Quando o Actions voltar**, rode o que foi pulado na branch publicada e anote o resultado no issue: `gh workflow run ci.yml --ref main`, `gh workflow run e2e-demos.yml --ref main` e, em `main`, `gh workflow run deploy-demos-pages.yml --ref main`. O `publish.yml` pula as versões que já existem no npm, então rodá-lo de novo não republica nada.

## O que o projeto consumidor precisa mudar

1. Remover `providePrimeNG`, `primeng`, `@primeuix/themes`, `primeflex`, `tailwindcss-primeui`, `primeicons`.
2. Adicionar `@angular/cdk` e `@fortawesome/fontawesome-free` (CSS `fontawesome-free.scss` da core).
3. `angular.json` → `styles`: `node_modules/@ngx-smz/ui-kit/themes/default.css` (ou um tema próprio) e `@angular/cdk/overlay-prebuilt.css`.
4. `tailwind.config.js`: `presets: [require('@ngx-smz/ui-kit/tailwind.preset.js')]` e incluir `tailwind.content.js`; remover o plugin `tailwindcss-primeui`.
5. Ícones `pi pi-*` passados aos builders → `fa-solid fa-*`.

## Promover para estável

Depois de validar: trocar a versão para estável (`21.10.0` nas três) em `staging` e mergear `staging` em `main`; o `publish.yml` publica em `latest` a partir de `main` (em `staging` a versão estável é ignorada). Sem o pipeline: `npm run publish:<pkg>` sem `--tag`.

## peerDependencies entre as três libs

Semver só casa prerelease cuja tupla `major.minor.patch` apareça num comparador do intervalo: `>=21.9.0-0` **não** aceita `21.10.0-next.1`. Por isso os peers `@ngx-smz/*` de core e layout devem apontar para a linha atual: `>=21.10.0-0 <22.0.0` enquanto a versão for `21.10.x`. Esse intervalo aceita as pré-releases `21.10.0-next.*`, a `21.10.0` e as versões seguintes da linha 21, e recusa a 22 (que acompanha o Angular 22). **Ao abrir uma nova minor com pré-releases, atualize o limite de baixo dos peers junto com a versão.** Desde a `21.11.0` os peers são `>=21.11.0 <22.0.0`, porque o core usa API do kit que só existe a partir dela; na `21.12.0` passam a `>=21.12.0 <22.0.0`, com os três pacotes na mesma versão.
