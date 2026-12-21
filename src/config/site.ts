import release from './release.json';

const repository = 'https://github.com/daena-archive/daena';

export interface DesktopBuild {
  tag: string;
  assets: { name: string; size: number; sha256: string | null }[];
}

export const siteConfig = {
  name: 'Daena Archive',
  shortName: 'Daena',
  description:
    'Write fiction, map places and trace family trees in Daena Archive, a free, open-source desktop app that works offline.',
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
