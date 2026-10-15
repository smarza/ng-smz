# Publicar e testar pré-releases (`@ngx-smz/ui-kit`, core, layout)

Objetivo: validar o fim do PrimeNG em outros projetos **sem tocar no `latest`**.

## Versões

Pré-release SemVer + dist-tag `next`. Ranges como `^21.8.0` e o `latest` **não** enxergam pré-releases.

| Pacote | Versão de teste |
|--------|-----------------|
| `@ngx-smz/ui-kit` | `0.1.0-next.1` |
| `@ngx-smz/core` | `21.9.0-next.1` |
| `@ngx-smz/layout` | `21.3.0-next.1` |

Para uma nova rodada, incremente `next.N` no `package.json` de cada lib (npm não aceita republicar a mesma versão).

## Opção A — tarball local (sem registry, zero risco)

```bash
npm run build-prod-smz-ui-kit && node scripts/publish-smz-ui.mjs --package kit --pack --skip-build
node scripts/publish-smz-ui.mjs --package core --pack
node scripts/publish-smz-ui.mjs --package layout --pack
```

Gera `dist/packs/*.tgz`. No projeto consumidor: `npm i C:/Git/Pessoal/ng-smz/dist/packs/ngx-smz-ui-kit-0.1.0-next.1.tgz` (e os outros dois).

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

## O que o projeto consumidor precisa mudar

1. Remover `providePrimeNG`, `primeng`, `@primeuix/themes`, `primeflex`, `tailwindcss-primeui`, `primeicons`.
2. Adicionar `@angular/cdk` e `@fortawesome/fontawesome-free` (CSS `fontawesome-free.scss` da core).
3. `angular.json` → `styles`: `node_modules/@ngx-smz/ui-kit/themes/default.css` (ou um tema próprio) e `@angular/cdk/overlay-prebuilt.css`.
4. `tailwind.config.js`: `presets: [require('@ngx-smz/ui-kit/tailwind.preset.js')]` e incluir `tailwind.content.js`; remover o plugin `tailwindcss-primeui`.
5. Ícones `pi pi-*` passados aos builders → `fa-solid fa-*`.

## Promover para estável

Depois de validar: trocar a versão para estável (`0.1.0`, `21.9.0`, `21.3.0`), `npm run publish:<pkg>` sem `--tag` (vira `latest`).
