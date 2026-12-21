import release from './release.json';

const repository = 'https://github.com/daena-archive/daena';

export interface DesktopBuild {
  tag: string;
  assets: { name: string; size: number; sha256: string | null }[];
}

export const desktopFiles = {
  Windows: 'windows-x86_64.zip',
  macOS: 'macos-aarch64.zip',
  Linux: 'linux-x86_64.tar.gz',
} as const;

export function operatingSystems(build: DesktopBuild) {
  return Object.entries(desktopFiles)
    .filter(([, suffix]) =>
      build.assets.some(({ name }) => name === `daena-${build.tag}-${suffix}`),
    )
    .map(([system]) => system);
}

export const siteConfig = {
  name: 'Daena Archive',
  shortName: 'Daena',
  description:
    'Daena Archive is a free, open-source worldbuilding app for writers. Draft a novel offline, map fictional places and trace your characters’ family trees.',
  status: release.tag.includes('-beta.') ? 'Beta' : 'Stable',
  latestRelease: release.tag,
  desktop: release as DesktopBuild,
  alpha: release.alpha as DesktopBuild | null,
  releaseNotes: `${repository}/releases/tag/${release.tag}`,
  pluginRegistry: 'https://github.com/daena-archive/plugin-registry',
  license: 'Apache-2.0',
  repository,
  releases: `${repository}/releases`,
  issues: 'https://github.com/daena-archive/daena/issues',
  discussions: 'https://github.com/daena-archive/daena/discussions',
  contributing: 'https://github.com/daena-archive/daena/blob/main/CONTRIBUTING.md',
  discord: '',
} as const;

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Docs', href: '/docs/' },
  { label: 'Plugins', href: '/plugins/' },
  // { label: 'Showcase', href: '/showcase/' },
  // { label: 'Roadmap', href: '/roadmap/' },
  { label: 'Community', href: '/community/' },
] as const;

export function withBase(path: string, base = import.meta.env.BASE_URL) {
  if (/^(?:https?:|mailto:|#)/.test(path)) return path;
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\//, '')}`.replace(/\/+/g, '/');
}

export function entrySlug(id: string) {
  return id.replace(/\.(?:md|mdx)$/, '').replace(/\/index$/, '');
}

// Keep unpublished sections accessible by direct link while they are out of navigation.
export function isIndexable(pathname: string, base: string) {
  const root = withBase('/', base);
  const route = pathname.slice(root.length);
  return !/^(roadmap|showcase|404)(?:\/|$)/.test(route);
}
