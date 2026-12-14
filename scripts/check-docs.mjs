// Docs checks. `docs/` is an Open Knowledge Format (OKF) v0.2 bundle. Errors (exit 1) block the PR, warnings do not.
//   errors:   missing or invalid front-matter (unquoted values containing `: `, `type`, `title`, `description`, `owner`, `verified`; `status` only
//             required for ADRs), `type` not matching the folder, dead links, reserved `index.md` / `log.md` carrying
//             front-matter (only the root `docs/index.md` may carry `okf_version`), legacy `docs/README.md`
//   warnings: stale doc (code in `sources` changed after `verified.at`, or past `stale_after`), long AGENTS.md,
//             too many docs, unknown command cited in AGENTS.md, stale index
// Usage:
//   node scripts/check-docs.mjs            checks for a PR
//   node scripts/check-docs.mjs --report f also writes the findings as markdown to `f` (PR comment)
//   node scripts/check-docs.mjs --index    regenerates docs/index.md from the front-matter
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const MAX_DOCS = 30;
const MAX_AGENTS_LINES = 100;
const STATUSES = ['draft', 'stable', 'deprecated']; // OKF v0.2 lifecycle; absent means stable
const OKF_VERSION = '0.2';
const TYPE_BY_FOLDER = {
  architecture: 'Architecture',
  adr: 'ADR',
  guides: 'Guide',
  playbooks: 'Playbook',
  conventions: 'Convention',
  'design-system': 'Design System',
};
const HEADING_BY_FOLDER = {
  architecture: 'Architecture',
  adr: 'ADRs',
  guides: 'Guides',
  playbooks: 'Playbooks',
  conventions: 'Conventions',
  'design-system': 'Design system',
};
const TYPES_WITH_SOURCES = ['Architecture', 'Guide', 'Playbook'];
const RESERVED = ['index.md', 'log.md']; // OKF reserved filenames: directory listing and update history, never concepts
const DATETIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/; // OKF §5: ISO 8601 with explicit UTC offset
const ACTOR = /^(human:|process:)\S+$|^[\w.-]+\/\S+$/; // OKF §7: `human:<id>`, `process:<id>` or `<producer>/<version>`

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
  );

// Minimal YAML subset covering OKF front-matter: scalars, `{ a: b }` flow mappings, `[a, b]` flow lists,
// block mappings and block lists of scalars or of mappings (`- key: value`), nested one level.
const unquote = (value) => value.replace(/^(["'])(.*)\1$/, '$2');
const stripComment = (value) => value.replace(/\s+#.*$/, '').trim();
const splitKv = (text) => {
  const at = text.search(/:(\s|$)/);
  return at === -1 ? null : [text.slice(0, at).trim(), stripComment(text.slice(at + 1))];
};
const parseFlow = (value) => {
  if (value.startsWith('{') && value.endsWith('}')) {
    return Object.fromEntries(
      value
        .slice(1, -1)
        .split(',')
        .map(splitKv)
        .filter(Boolean)
        .map(([k, v]) => [k, unquote(v)]),
    );
  }
  if (value.startsWith('[') && value.endsWith(']')) {
    return value
      .slice(1, -1)
      .split(',')
      .map((item) => unquote(item.trim()))
      .filter(Boolean);
  }
  return unquote(value);
};
const frontMatter = (text) => {
  const block = text.match(/^---\n([\s\S]*?)\n---/);
  if (!block) return null;
  const out = {};
  let key = null; // current top-level key with a block value
  let target = null; // object being filled by `key: value` children (block mapping, or current list item)
  for (const raw of block[1].split('\n')) {
    if (!raw.trim() || raw.trim().startsWith('#')) continue;
    if (!/^\s/.test(raw)) {
      const kv = splitKv(raw);
      if (!kv) continue;
      key = kv[0];
      target = null;
      out[key] = kv[1] === '' ? null : parseFlow(kv[1]);
      continue;
    }
    if (key === null) continue;
    const line = raw.trim();
    if (line.startsWith('- ')) {
      if (!Array.isArray(out[key])) out[key] = [];
      const kv = splitKv(line.slice(2));
      if (kv && !/^[{["']/.test(line.slice(2))) {
        target = { [kv[0]]: unquote(kv[1]) };
        out[key].push(target);
      } else {
        target = null;
        out[key].push(parseFlow(stripComment(line.slice(2))));
      }
      continue;
    }
    const kv = splitKv(line);
    if (!kv) continue;
    if (!target) {
      if (out[key] === null || Array.isArray(out[key])) out[key] = {};
      target = out[key];
    }
    target[kv[0]] = unquote(kv[1]);
  }
  return out;
};

const INDEX = 'docs/index.md';
const LEGACY_INDEX = 'docs/README.md';
const ADR_TEMPLATE = 'docs/adr/0000-template.md'; // a template, not an ADR: not indexed, not checked
const allMarkdown = existsSync('docs') ? walk('docs').filter((path) => path.endsWith('.md')) : [];
const reserved = allMarkdown.filter((path) => RESERVED.includes(path.split('/').pop()));
const docs = allMarkdown.filter((path) => !reserved.includes(path) && path !== LEGACY_INDEX && path !== ADR_TEMPLATE);
const isAdr = (path) => path.startsWith('docs/adr/');
const folderOf = (path) => path.split('/')[1];

// OKF index of docs/ generated from the front-matter (`title`, `description`, `status`): one section per folder.
const buildIndex = () => {
  const sections = Object.keys(TYPE_BY_FOLDER).flatMap((folder) => {
    const entries = docs
      .filter((path) => folderOf(path) === folder)
      .sort()
      .map((path) => {
        const fm = frontMatter(readFileSync(path, 'utf8')) ?? {};
        const status = fm.status && fm.status !== 'stable' ? ` (${fm.status})` : '';
        return `* [${fm.title ?? path}](${path.slice('docs/'.length)}) - ${fm.description ?? ''}${status}`;
      });
    return entries.length ? [`# ${HEADING_BY_FOLDER[folder]}`, '', ...entries, ''] : [];
  });
  return [
    '---',
    `okf_version: "${OKF_VERSION}"`,
    '---',
    '',
    '<!-- Generated by `node scripts/check-docs.mjs --index` from the front-matter of each doc. Do not edit by hand. -->',
    '',
    ...sections,
  ].join('\n');
};

if (process.argv.includes('--index')) {
  writeFileSync(INDEX, buildIndex());
  process.exit(0);
}

let failed = false;
const findings = [];
const warn = (file, msg) => {
  findings.push(`- :warning: \`${file}\`: ${msg}`);
  console.log(`::warning file=${file}::${msg}`);
};
const fail = (file, msg) => {
  failed = true;
  findings.push(`- :x: \`${file}\`: ${msg}`);
  console.log(`::error file=${file}::${msg}`);
};

// Date of the last commit touching the given paths (empty when unknown, e.g. shallow clone).
const lastChange = (paths) => {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs', '--', ...paths], { encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
};

const living = docs.filter((path) => !isAdr(path));
if (living.length >= MAX_DOCS) {
  warn('docs', `${living.length} docs outside adr/ (alert at ${MAX_DOCS}): delete obsolete docs or replace them with links, do not merge them into bigger files`);
}

if (docs.length && (!existsSync(INDEX) || readFileSync(INDEX, 'utf8') !== buildIndex())) {
  warn(INDEX, 'index out of date: run `node scripts/check-docs.mjs --index`');
}

if (existsSync(LEGACY_INDEX)) fail(LEGACY_INDEX, 'OKF reserves `index.md` for the directory listing: delete it, the index is `docs/index.md`');

// OKF reserved files carry no front-matter, except the root index which may carry only `okf_version`.
for (const file of reserved) {
  const fm = frontMatter(readFileSync(file, 'utf8'));
  if (!fm) continue;
  if (file === INDEX) {
    const extra = Object.keys(fm).filter((key) => key !== 'okf_version');
    if (extra.length) fail(file, `root index front-matter may only carry \`okf_version\` (found ${extra.join(', ')})`);
  } else {
    fail(file, `reserved \`${file.split('/').pop()}\` must not carry front-matter`);
  }
}

for (const file of [...docs, ...reserved]) {
  const text = readFileSync(file, 'utf8');
  const fm = frontMatter(text);
  if (reserved.includes(file)) {
    // Only links are checked in reserved files.
  } else if (!fm) {
    fail(file, 'missing front-matter');
  } else {
    // An unquoted YAML value cannot contain `: ` or ` #` (invalid YAML, or silently truncated): quote it.
    for (const line of text.match(/^---\n([\s\S]*?)\n---/)[1].split('\n')) {
      const scalar = line.match(/^([A-Za-z_]+):\s+([^"'{[|>#\s].*)$/);
      if (scalar && /(:\s| #)/.test(scalar[2])) fail(file, `\`${scalar[1]}\` contains \`: \` or \` #\`: quote the value`);
    }
    for (const field of ['type', 'title', 'description', 'owner', 'verified']) {
      if (!fm[field]) fail(file, `front-matter needs \`${field}\``);
    }
    // OKF v0.2 trust: `verified` is a `{ by, at }` mapping (or a list of them): `by` is an actor, `at` a UTC datetime.
    const verifications = fm.verified ? [fm.verified].flat() : [];
    for (const v of verifications) {
      if (!ACTOR.test(v?.by ?? '')) fail(file, '`verified.by` must be an actor: `human:<id>`, `process:<id>` or `<producer>/<version>`');
      if (!DATETIME.test(v?.at ?? '')) fail(file, '`verified.at` must be an ISO 8601 UTC datetime (YYYY-MM-DDTHH:MM:SSZ)');
    }
    const verifiedAt = verifications.map((v) => v?.at ?? '').filter((at) => DATETIME.test(at)).sort().pop()?.slice(0, 10) ?? '';
    // `status` matters for ADRs (agents ignore deprecated ones); optional elsewhere.
    if (fm.type === 'ADR' && !fm.status) fail(file, 'ADR front-matter needs `status`');
    const expectedType = TYPE_BY_FOLDER[folderOf(file)];
    if (fm.type && expectedType && fm.type !== expectedType) {
      fail(file, `\`type: ${fm.type}\` does not match the folder (expected \`${expectedType}\`)`);
    }
    if (fm.type && !Object.values(TYPE_BY_FOLDER).includes(fm.type)) fail(file, `invalid \`type: ${fm.type}\``);
    if (fm.status && !STATUSES.includes(fm.status)) fail(file, `invalid \`status: ${fm.status}\` (${STATUSES.join(' | ')})`);
    // Every date-valued key is an ISO 8601 UTC datetime, like OKF's own (`verified.at`, `stale_after`).
    if (fm.decision_date && !DATETIME.test(fm.decision_date)) fail(file, '`decision_date` must be an ISO 8601 UTC datetime (YYYY-MM-DDTHH:MM:SSZ)');
    if (fm.stale_after && !DATETIME.test(fm.stale_after)) fail(file, '`stale_after` must be an ISO 8601 UTC datetime');
    if (fm.stale_after && DATETIME.test(fm.stale_after) && fm.stale_after <= new Date().toISOString()) {
      warn(file, `stale since \`stale_after\` (${fm.stale_after})`);
    }
    if (TYPES_WITH_SOURCES.includes(fm.type)) {
      // `sources[].resource`: the code the doc describes, as a path relative to the doc (OKF §6.2).
      const resources = Array.isArray(fm.sources) ? fm.sources.map((s) => s?.resource).filter(Boolean) : [];
      if (resources.length === 0) {
        fail(file, '`sources` (list of `resource` code paths) is required for Architecture, Guide and Playbook');
      } else if (verifiedAt) {
        const changed = lastChange(resources.map((r) => relative('.', resolve(dirname(file), r))));
        if (changed > verifiedAt) {
          warn(file, `possibly stale: code in \`sources\` changed on ${changed}, last verified ${verifiedAt}`);
        }
      }
    }
  }
  for (const [, target] of text.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)) {
    if (/^(https?:|mailto:)/.test(target)) continue;
    if (!existsSync(resolve(dirname(file), target))) fail(file, `dead link: ${target}`);
  }
}

if (existsSync('AGENTS.md')) {
  const text = readFileSync('AGENTS.md', 'utf8');
  const lines = text.split('\n').length;
  if (lines > MAX_AGENTS_LINES) warn('AGENTS.md', `${lines} lines (target: under ${MAX_AGENTS_LINES})`);
  const scripts = JSON.parse(readFileSync('package.json', 'utf8')).scripts ?? {};
  const builtin = new Set(['install', 'dev']);
  for (const [, cmd] of text.matchAll(/`pnpm ([\w:-]+)/g)) {
    if (!scripts[cmd] && !builtin.has(cmd)) warn('AGENTS.md', `cites \`pnpm ${cmd}\`: no such script`);
  }
}

// Markdown report for the sticky PR comment (no file when there is nothing to report).
const reportIndex = process.argv.indexOf('--report');
if (reportIndex !== -1 && findings.length) {
  writeFileSync(process.argv[reportIndex + 1], `**Docs check**\n\n${findings.join('\n')}\n`);
}

process.exit(failed ? 1 : 0);
