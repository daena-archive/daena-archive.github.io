import release from './release.json';

const repository = 'https://github.com/daena-archive/daena';

export const siteConfig = {
  name: 'Daena Archive',
  shortName: 'Daena',
  description:
    'A free, open-source, local-first desktop studio for building fictional worlds and writing stories in them.',
  status: release.tag.includes('-beta.') ? 'Beta' : 'Stable',
  latestRelease: release.tag,
  alpha: release.alpha as { tag: string; assets: string[] } | null,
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

export function downloadUrl(suffix: string, build: { tag: string; assets: string[] } = release) {
  const name = `daena-${build.tag}-${suffix}`;
  return build.assets.includes(name)
    ? `${siteConfig.releases}/download/${build.tag}/${name}`
    : undefined;
}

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
