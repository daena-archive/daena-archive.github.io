import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';
import { base as buildBase, site } from '../src/config/deployment.mjs';

const root = resolve('dist');
const configuredBase = process.env.STATIC_BASE || buildBase;
const base = configuredBase === '/' ? '/' : `/${configuredBase.replace(/^\/+|\/+$/g, '')}/`;
const home = new URL(base, site);
const errors = [];
const titles = new Set();
const descriptions = new Set();
const pages = new Map();

function locations(file) {
  const xml = readFileSync(file, 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

const robots = readFileSync(join(root, 'robots.txt'), 'utf8');
if (!robots.split('\n').includes(`Sitemap: ${home}sitemap-index.xml`))
  errors.push('robots.txt -> incorrect sitemap URL');

const sitemap = new Set();
for (const url of locations(join(root, 'sitemap-index.xml'))) {
  if (!url.startsWith(home.href)) {
    errors.push(`Unexpected sitemap URL: ${url}`);
    continue;
  }
  for (const loc of locations(targetFor(new URL(url).pathname))) {
    if (sitemap.has(loc)) errors.push(`Duplicate in sitemap: ${loc}`);
    sitemap.add(loc);
  }
}

const release = JSON.parse(readFileSync('src/config/release.json', 'utf8'));
const expectedDownloads = [release, release.alpha]
  .filter(Boolean)
  .flatMap(({ tag, assets }) =>
    assets.map(
      ({ name }) => `https://github.com/daena-archive/daena/releases/download/${tag}/${name}`,
    ),
  );
let htmlCount = 0;
let referenceCount = 0;
let structuralCheckCount = 0;

if (!existsSync(join(root, '.nojekyll'))) {
  errors.push('dist/.nojekyll -> missing GitHub Pages Jekyll bypass marker');
}

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

function targetFor(pathname) {
  let localPath = decodeURIComponent(pathname);
  if (base !== '/' && localPath.startsWith(base)) localPath = `/${localPath.slice(base.length)}`;
  localPath = localPath.replace(/^\/+/, '');
  if (!localPath || localPath.endsWith('/')) return join(root, localPath, 'index.html');
  if (extname(localPath)) return join(root, localPath);
  return join(root, localPath, 'index.html');
}

for (const file of walk(root).filter((path) => path.endsWith('.html'))) {
  htmlCount += 1;
  const pagePath = `/${relative(root, file)
    .replace(/index\.html$/, '')
    .replaceAll('\\', '/')}`;
  const documentUrl = new URL(pagePath.slice(1), home);
  const links = new Set();
  const html = readFileSync(file, 'utf8');

  if (pagePath === '/download/') {
    const warning = html.indexOf('id="first-launch"');
    if (
      warning < 0 ||
      warning > html.indexOf('data-platform=') ||
      !html.slice(warning, html.indexOf('data-platform=')).includes('unsigned')
    ) {
      errors.push('download/ -> missing unsigned app notice before the builds');
    }
    const prompts = { Windows: 'Run anyway', macOS: 'Open Anyway' };
    for (const [, platform, row] of html.matchAll(
      /<article[^>]*data-platform="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g,
    )) {
      if (!row.includes('/releases/download/') || !prompts[platform]) continue;
      const instructions = row.split('class="digest"')[0];
      if (!instructions.includes(prompts[platform])) {
        errors.push(`download/ -> missing ${platform} first-launch help before the checksum`);
      }
    }
    const downloads = [...html.matchAll(/href="([^"]+\/releases\/download\/[^"]+)"/g)].map(
      (match) => match[1],
    );
    if (JSON.stringify(downloads.sort()) !== JSON.stringify(expectedDownloads.sort())) {
      errors.push('download/ -> installer links differ from published release assets');
    }
    for (const build of [release, release.alpha].filter(Boolean)) {
      for (const { name, sha256 } of build.assets) {
        if (sha256 && !html.includes(sha256))
          errors.push(`download/ -> missing SHA-256 for ${name}`);
      }
    }
  }

  const h1Count = (html.match(/<h1\b/g) || []).length;
  if (h1Count !== 1) errors.push(`${relative(root, file)} -> expected one h1, found ${h1Count}`);
  if (!/<html\b[^>]*\blang=/.test(html))
    errors.push(`${relative(root, file)} -> missing html language`);
  if (!/<main\b/.test(html)) errors.push(`${relative(root, file)} -> missing main landmark`);
  const head = html.split('</head>')[0];
  const noindex = head.includes('name="robots" content="noindex"');
  if (!noindex) {
    const url = documentUrl.href;
    pages.set(url, links);
    if (!sitemap.delete(url)) errors.push(`${pagePath} -> missing from sitemap`);
    for (const [label, pattern, seen] of [
      ['title', /<title>([^<]+)<\/title>/g, titles],
      ['description', /<meta name="description" content="([^"]+)"/g, descriptions],
    ]) {
      const matches = [...head.matchAll(pattern)];
      const value = matches[0]?.[1].trim();
      if (matches.length !== 1 || !value || seen.has(value))
        errors.push(`${pagePath} -> missing or duplicate ${label}`);
      seen.add(value);
    }
    const canonical = [...head.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
    if (
      canonical.length !== 1 ||
      canonical[0][1] !== url ||
      !head.includes(`property="og:url" content="${url}"`)
    )
      errors.push(`${pagePath} -> canonical and sharing URLs must match ${url}`);
    const image = head.match(/property="og:image" content="([^"]+)"/)?.[1];
    if (
      !image?.startsWith(home.href) ||
      !existsSync(targetFor(new URL(image).pathname)) ||
      !head.includes(`name="twitter:image" content="${image}"`)
    )
      errors.push(`${pagePath} -> missing or inconsistent preview image`);

    const json = head.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)?.[1];
    const data = JSON.parse(json || '{}');
    if (pagePath === '/') {
      const app = data['@graph']?.find((item) => item['@type'] === 'SoftwareApplication');
      if (
        app?.softwareVersion !== release.tag ||
        app.installUrl !== `${home}download/` ||
        !data['@graph'].some((item) => item['@type'] === 'WebSite' && item.url === url)
      )
        errors.push('Homepage -> website or software metadata does not match this release');
    } else if (data.itemListElement?.at(-1)?.item !== url) {
      errors.push(`${pagePath} -> missing or incorrect breadcrumb trail`);
    }
    structuralCheckCount += 5;
  }
  for (const image of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt(?:=["'][^"']*["'])?/.test(image[0])) {
      errors.push(`${relative(root, file)} -> image missing alt attribute`);
    }
  }
  structuralCheckCount += 3;

  for (const [, tag, value] of html.matchAll(/<(\w+)\b[^>]*?\s(?:href|src)=["']([^"']+)["']/g)) {
    if (/^(?:mailto:|tel:|data:|#|javascript:)/.test(value)) continue;
    const resolved = new URL(value, documentUrl);
    if (resolved.origin !== documentUrl.origin) continue;
    if (!resolved.pathname.startsWith(base)) {
      errors.push(`${pagePath} -> link outside deployment base: ${value}`);
      continue;
    }
    referenceCount += 1;
    if (tag === 'a') links.add(resolved.origin + resolved.pathname);
    const target = targetFor(resolved.pathname);
    if (!existsSync(target)) errors.push(`${relative(root, file)} -> ${value}`);
  }
}

for (const url of sitemap) errors.push(`Sitemap includes a missing or noindex page: ${url}`);

const reachable = new Set([home.href]);
for (const url of reachable) {
  for (const link of pages.get(url) ?? []) {
    if (pages.has(link)) reachable.add(link);
  }
}
for (const url of pages.keys()) {
  if (!reachable.has(url)) errors.push(`No path from the homepage to ${url}`);
}

if (errors.length > 0) {
  console.error(`Static verification errors (${errors.length}):\n${errors.join('\n')}`);
  process.exit(1);
}

console.log(
  `Verified ${referenceCount} internal references and ${structuralCheckCount} page-structure checks across ${htmlCount} generated pages, ${pages.size} indexable (base ${base}).`,
);
