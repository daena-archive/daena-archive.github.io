import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { selectRelease } from './release.mjs';

const releases = execFileSync(
  'gh',
  [
    'api',
    '--paginate',
    'repos/daena-archive/daena/releases?per_page=100',
    '--jq',
    '.[] | {tag_name, draft, assets: [.assets[] | {name, state, size, digest}]}',
  ],
  { encoding: 'utf8' },
);
const entries = releases
  .trim()
  .split('\n')
  .filter(Boolean)
  .map((line) => JSON.parse(line));
const release = { ...selectRelease(entries), alpha: selectRelease(entries, true) };
writeFileSync(
  new URL('../src/config/release.json', import.meta.url),
  JSON.stringify(release, null, 2) + '\n',
);
console.log(`Selected ${release.tag} with ${release.assets.length} published assets.`);
