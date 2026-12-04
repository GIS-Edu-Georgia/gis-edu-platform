// Checks the built site in dist/.
//   node scripts/check-links.mjs             internal links, anchors and files
//   node scripts/check-links.mjs --external  also requests every external URL
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const base = (process.env.BASE_PATH ?? '/gis-edu-platform').replace(/\/$/, '');
const external = process.argv.includes('--external');

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const pages = walk(dist).filter((f) => f.endsWith('.html'));
const html = new Map(pages.map((f) => [f, readFileSync(f, 'utf8')]));
const problems = [];
const remote = new Map();

for (const [file, source] of html) {
  const page = relative(dist, file);
  const markup = source.replace(/<script[\s\S]*?<\/script>/g, '');
  const ids = [...markup.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) problems.push(`${page}: duplicate id "${id}"`);

  for (const [tag] of markup.matchAll(/<(?:a|link|img|script)\b[^>]*>/g)) {
    const raw = tag.match(/\s(?:href|src)="([^"]*)"/)?.[1];
    if (raw === undefined) continue;
    const link = raw.replaceAll('&amp;', '&');
    if (/^https?:\/\//.test(link)) {
      if (/rel="(canonical|alternate)"/.test(tag)) continue;
      if (tag.startsWith('<a') && !(tag.includes('target="_blank"') && /rel="[^"]*noopener[^"]*noreferrer/.test(tag)))
        problems.push(`${page}: external link without safe new-tab attributes: ${link}`);
      remote.set(link, page);
      continue;
    }
    const [path, hash] = link.split('#');
    let target = file;
    if (path) {
      const clean = path.split('?')[0];
      if (!clean.startsWith(`${base}/`)) {
        problems.push(`${page}: link outside base path: ${link}`);
        continue;
      }
      const rest = clean.slice(base.length + 1);
      target = join(dist, rest, clean.endsWith('/') ? 'index.html' : '');
      if (!existsSync(target)) {
        problems.push(`${page}: broken link ${link}`);
        continue;
      }
    }
    if (hash && html.has(target) && !html.get(target).includes(`id="${hash}"`)) problems.push(`${page}: missing anchor ${link}`);
  }
}

if (external) {
  // The repository's own links only resolve once it is published, which is when this should be run.
  const queue = [...remote.keys()];
  const worker = async () => {
    for (let url = queue.pop(); url; url = queue.pop()) {
      try {
        const response = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(30000), headers: { 'user-agent': 'Mozilla/5.0 (link-check)' } });
        await response.body?.cancel();
        if (response.status >= 400) problems.push(`${remote.get(url)}: ${response.status} ${url}`);
      } catch (error) {
        problems.push(`${remote.get(url)}: unreachable ${url} (${error.cause?.code ?? error.name})`);
      }
    }
  };
  await Promise.all(Array.from({ length: 8 }, worker));
}

console.log(`Checked ${pages.length} pages, ${remote.size} unique external URLs${external ? ' (requested)' : ''}.`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('No problems found.');
