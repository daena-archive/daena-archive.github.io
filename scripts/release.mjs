import { desktopFiles } from '../src/config/platform.mjs';

const suffixes = new Set(Object.values(desktopFiles).flatMap((files) => Object.values(files)));

// GitHub's pre-release flag is also used for beta builds. Select by tag instead.
export function selectRelease(releases, alpha = false) {
  const pattern = alpha ? /^v\d+\.\d+\.\d+-alpha\.\d+$/ : /^v\d+\.\d+\.\d+(-beta\.\d+)?$/;
  const candidates = releases
    .filter(({ draft, tag_name }) => !draft && pattern.test(tag_name))
    .sort((a, b) => {
      const [av, ab] = a.tag_name.split(/-(?:alpha|beta)\./);
      const [bv, bb] = b.tag_name.split(/-(?:alpha|beta)\./);
      return (
        bv.localeCompare(av, 'en', { numeric: true }) ||
        (ab === bb ? 0 : Number(bb ?? Infinity) - Number(ab ?? Infinity))
      );
    });
  const release = candidates[0];
  if (!release && alpha) return null;
  if (!release) throw new Error('No published Daena beta or stable release found.');
  const tag = release.tag_name;
  const prefix = `daena-${tag}-`;
  const assets = release.assets
    .filter(
      ({ name, state, size }) =>
        state === 'uploaded' &&
        Number.isSafeInteger(size) &&
        size > 0 &&
        name.startsWith(prefix) &&
        suffixes.has(name.slice(prefix.length)),
    )
    .map(({ name, size, digest }) => ({
      name,
      size,
      sha256: /^sha256:[a-f0-9]{64}$/i.test(digest) ? digest.slice(7) : null,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, 'en'));
  if (!assets.length && alpha) return null;
  if (!assets.length) throw new Error(`No published Daena assets for ${tag}.`);
  return { tag, assets };
}
