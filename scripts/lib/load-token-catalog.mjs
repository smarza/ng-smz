// Carrega o catalogo de tokens do kit (TS puro) em Node, compilando em memoria com o esbuild.
// Usado pelos scripts de conferencia; o gerador (build-design-tokens.mjs) tem a sua propria compilacao porque
// tambem publica o resultado.
import { build } from 'esbuild';
import { readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
export const kitLib = join(root, 'projects/ngx-smz-ui-kit/src/lib');
const catalogDir = join(kitLib, 'theme/catalog');
export const componentsDir = join(catalogDir, 'components');

export const camel = (id) => id.replace(/-([a-z0-9])/g, (_, letter) => letter.toUpperCase());
export const kebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const constant = (id) => `${id.toUpperCase().replace(/-/g, '_')}_TOKENS`;

/** Ids dos arquivos de token de componente presentes no diretorio (sem `index` e `helpers`). */
export const componentTokenFiles = () => readdirSync(componentsDir)
  .filter((name) => name.endsWith('.ts') && !['index.ts', 'helpers.ts', 'gallery-entries.ts'].includes(name))
  .map((name) => name.slice(0, -3));

/**
 * Exports do catalogo (`SMZ_TOKENS`, `smzTokenVarExpression`…).
 * Com `synthetic`, o indice de componentes e montado com todos os arquivos presentes, para um arquivo novo poder ser
 * conferido antes de entrar em `components/index.ts`.
 */
export async function loadTokenCatalog({ synthetic = false } = {}) {
  const files = componentTokenFiles();
  const syntheticIndex = [
    ...files.map((id) => `import { ${constant(id)} } from './${id}';`),
    `export const SMZ_COMPONENT_TOKENS = { ${files.map((id) => `'${camel(id)}': ${constant(id)}`).join(', ')} };`,
  ].join('\n');
  const bundle = await build({
    stdin: { contents: "export * from './catalog';", resolveDir: catalogDir, loader: 'ts' },
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'node',
    logLevel: 'silent',
    plugins: synthetic ? [{
      name: 'synthetic-components-index',
      setup(api) {
        api.onLoad({ filter: /[\\/]components[\\/]index\.ts$/ }, () => ({ contents: syntheticIndex, loader: 'ts', resolveDir: componentsDir }));
      },
    }] : [],
  });
  const loaded = { exports: {} };
  new Function('module', 'exports', 'require', bundle.outputFiles[0].text)(loaded, loaded.exports, createRequire(import.meta.url));

  return loaded.exports;
}
