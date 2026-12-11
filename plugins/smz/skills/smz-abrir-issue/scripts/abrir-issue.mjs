#!/usr/bin/env node
// Valida um relatório gerado pela skill smz-relatorio e abre o issue em smarza/ng-smz.
// Uso (na raiz do app):
//   node abrir-issue.mjs <relatorio.md>                  valida e mostra o que seria enviado (não envia)
//   node abrir-issue.mjs <relatorio.md> --enviar         cria o issue
//   node abrir-issue.mjs <relatorio.md> --enviar --comentar <numero>   comenta em um issue existente
// Precisa do GitHub CLI autenticado (gh auth login) só para --enviar.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import process from 'node:process';

const REPO = 'smarza/ng-smz';
const SECTIONS = ['Solicitante', 'Ambiente', 'Caso de uso', 'Problema', 'Reprodução', 'Causa provável', 'Sugestão', 'Contorno atual', 'Impacto', 'Triagem'];
const TYPES = ['lib-bug', 'lib-lacuna', 'lib-docs'];
const PACKAGES = ['ui-kit', 'core', 'layout'];
const SEVERITIES = ['bloqueia', 'atrapalha', 'cosmetico'];
const PUBLIC_HOSTS = /^(github\.com|raw\.githubusercontent\.com|smarza\.github\.io|www\.npmjs\.com|npmjs\.com|angular\.dev|developer\.mozilla\.org|tailwindcss\.com|app\.exemplo\.com|example\.com)$/i;
const SECRETS = [
  [/[\w.+-]+@[\w-]+(\.[\w-]+)*\.[A-Za-z]{2,}\b/g, 'e-mail'],
  [/\b(ghp|gho|ghu|ghs|github_pat)_[A-Za-z0-9_]{20,}/g, 'token do GitHub'],
  [/\bBearer\s+[A-Za-z0-9._~+/-]{16,}/g, 'cabeçalho Bearer'],
  [/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]+/g, 'JWT'],
  [/\bAKIA[0-9A-Z]{16}\b/g, 'chave da AWS'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/g, 'chave privada'],
  [/\b(password|senha|secret|api[_-]?key|token)\s*[:=]\s*['"][^'"\s]{6,}['"]/gi, 'segredo em atribuição'],
  [/\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/g, 'CPF'],
  [/\b(?:10|192\.168|172\.(?:1[6-9]|2\d|3[01]))(?:\.\d{1,3}){2,3}\b/g, 'IP de rede interna'],
];

const args = process.argv.slice(2);
const file = args.find((arg) => !arg.startsWith('--') && args[args.indexOf(arg) - 1] !== '--comentar');
const send = args.includes('--enviar');
const commentIndex = args.indexOf('--comentar');
const commentOn = commentIndex >= 0 ? args[commentIndex + 1] : null;

if (!file || !existsSync(file)) {
  console.error('abrir-issue: informe o caminho do relatório (.md) gerado pela skill smz-relatorio.');
  process.exit(2);
}
if (commentOn !== null && !/^\d+$/.test(commentOn ?? '')) {
  console.error('abrir-issue: --comentar pede o número do issue.');
  process.exit(2);
}

const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n').trim();
const errors = [];
const warnings = [];

const titleMatch = /^# (.+)\n/.exec(`${text}\n`);
const title = titleMatch ? titleMatch[1].trim() : '';
const body = titleMatch ? text.slice(titleMatch[0].length).trim() : text;
const titlePackage = /^\[(ui-kit|core|layout)\] \S/.exec(title)?.[1];
if (!title) {
  errors.push('A primeira linha deve ser o título: "# [pacote] sintoma".');
} else if (!titlePackage) {
  errors.push('O título deve começar com [ui-kit], [core] ou [layout], seguido do sintoma.');
} else if (title.length > 160) {
  errors.push('Título com mais de 160 caracteres.');
}

for (const section of SECTIONS) {
  const match = new RegExp(`^## ${section}\\n([\\s\\S]*?)(?=^## |^<!-- smz-report|$(?![\\s\\S]))`, 'm').exec(body);
  if (!match) {
    errors.push(`Seção ausente: "## ${section}".`);
  } else if (match[1].trim().length === 0) {
    errors.push(`Seção vazia: "## ${section}" (escreva "Não se aplica" ou "Não verificado", com o motivo).`);
  }
}
if (/<[^<>\n]*(versão|passo|evidência|nome do|AAAA-MM-DD|login do)[^<>\n]*>/i.test(body)) {
  errors.push('Há marcador do modelo não preenchido (texto entre < >).');
}

let meta = null;
const metaMatch = /<!-- smz-report:v1 (\{.*\}) -->\s*$/.exec(body);
if (!metaMatch) {
  errors.push('Falta o bloco "<!-- smz-report:v1 {...} -->" na última linha.');
} else {
  try {
    meta = JSON.parse(metaMatch[1]);
  } catch {
    errors.push('O bloco smz-report:v1 não traz JSON válido.');
  }
}
if (meta) {
  if (!TYPES.includes(meta.tipo)) {
    errors.push(`smz-report: "tipo" deve ser um de ${TYPES.join(', ')}.`);
  }
  if (!PACKAGES.includes(meta.pacote)) {
    errors.push(`smz-report: "pacote" deve ser um de ${PACKAGES.join(', ')}.`);
  } else if (titlePackage && meta.pacote !== titlePackage) {
    errors.push(`smz-report: "pacote" (${meta.pacote}) difere do título ([${titlePackage}]).`);
  }
  if (!SEVERITIES.includes(meta.severidade)) {
    errors.push(`smz-report: "severidade" deve ser um de ${SEVERITIES.join(', ')}.`);
  }
  if (!/^\d+\.\d+\.\d+/.test(String(meta.versao ?? ''))) {
    errors.push('smz-report: "versao" deve ser a versão instalada do pacote.');
  }
  if (!meta.projeto) {
    errors.push('smz-report: "projeto" ausente.');
  }
}

// O issue é público: dado pessoal e segredo bloqueiam o envio.
for (const [pattern, label] of SECRETS) {
  const found = [...new Set(text.match(pattern) ?? [])];
  if (found.length > 0) {
    errors.push(`Possível ${label} no texto (${found.length} ocorrência(s)). Remova antes de enviar: o issue é público.`);
  }
}
for (const url of new Set(text.match(/https?:\/\/[^\s)>"'`]+/g) ?? [])) {
  try {
    const host = new URL(url).hostname;
    if (/^(localhost|127\.0\.0\.1)$/.test(host)) {
      continue;
    }
    if (!PUBLIC_HOSTS.test(host)) {
      warnings.push(`URL fora da lista de endereços públicos conhecidos: ${host}. Confirme com a pessoa que não é um endereço interno.`);
    }
  } catch {
    // Texto que parece URL e não é: ignora.
  }
}

console.log(`Destino: ${commentOn ? `comentário em ${REPO}#${commentOn}` : `novo issue em ${REPO}`}`);
console.log(`Título:  ${title || '(ausente)'}`);
console.log(`Corpo:   ${body.split('\n').length} linhas, ${body.length} caracteres`);
for (const warning of warnings) {
  console.log(`aviso: ${warning}`);
}
if (errors.length > 0) {
  console.error(`\nabrir-issue: ${errors.length} problema(s). Nada foi enviado.`);
  for (const error of errors) {
    console.error(`  - ${error}`);
  }
  process.exit(1);
}

if (!send) {
  console.log('\nRelatório válido. Nada foi enviado: mostre o relatório à pessoa e, com o "sim" dela, rode de novo com --enviar.');
  process.exit(0);
}

function gh(ghArgs) {
  return execFileSync('gh', ghArgs, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

try {
  gh(['auth', 'status']);
} catch {
  console.error('\nabrir-issue: o GitHub CLI não está instalado ou não está autenticado.');
  console.error('  Instale em https://cli.github.com e rode "gh auth login", ou abra o issue pelo navegador:');
  console.error(`  https://github.com/${REPO}/issues/new`);
  console.error(`  Título: ${title}`);
  console.error(`  Corpo: o conteúdo de ${file}, sem a primeira linha.`);
  process.exit(3);
}

const bodyFile = join(mkdtempSync(join(tmpdir(), 'smz-issue-')), 'body.md');
writeFileSync(bodyFile, `${body}\n`, 'utf8');
try {
  const url = commentOn
    ? gh(['issue', 'comment', commentOn, '--repo', REPO, '--body-file', bodyFile])
    : gh(['issue', 'create', '--repo', REPO, '--title', title, '--body-file', bodyFile]);
  console.log(`\nEnviado: ${url.split('\n').pop()}`);
} catch (error) {
  console.error(`\nabrir-issue: o gh recusou o envio.\n${error.stderr ?? error.message}`);
  process.exit(4);
}
