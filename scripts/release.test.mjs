import assert from 'node:assert/strict';
import test from 'node:test';
import { selectRelease } from './release.mjs';
import { detectDesktop } from '../src/config/platform.mjs';

function release(tag, suffix = 'windows-x86_64.zip') {
  return {
    tag_name: tag,
    draft: false,
    prerelease: tag.includes('-'),
    assets: [{ name: `daena-${tag}-${suffix}`, state: 'uploaded', size: 100 }],
  };
}

test('only recommends desktop builds for matching processors', async () => {
  const detect = (platform, architecture, bitness = '64') =>
    detectDesktop({
      userAgent: 'Desktop',
      userAgentData: { platform, getHighEntropyValues: async () => ({ architecture, bitness }) },
    });
  for (const os of ['Windows', 'Linux']) {
    assert.deepEqual(await detect(os, 'x86'), { os, processor: 'x86_64' });
    assert.equal((await detect(os, 'arm')).processor, 'aarch64');
    assert.equal((await detect(os, 'arm', '32')).processor, 'unsupported');
    assert.equal((await detect(os, 'x86', '32')).processor, 'unsupported');
  }
  assert.equal((await detect('macOS', 'arm')).processor, 'aarch64');
  assert.equal((await detect('macOS', 'x86')).processor, 'unsupported');
});

test('mobile devices, unknown systems and limited browser hints keep manual selection', async () => {
  for (const userAgent of ['Android Linux', 'iPhone', 'CrOS x86_64', 'unknown']) {
    assert.equal(await detectDesktop({ userAgent }), null);
  }
  assert.equal(await detectDesktop({ userAgent: 'Macintosh', maxTouchPoints: 5 }), null);
  assert.deepEqual(await detectDesktop({ userAgent: 'Macintosh; Intel Mac OS X' }), {
    os: 'macOS',
    processor: null,
  });
  assert.deepEqual(await detectDesktop({ userAgent: 'X11; Linux x86_64' }), {
    os: 'Linux',
    processor: 'x86_64',
  });
  assert.deepEqual(
    await detectDesktop({
      userAgent: 'Windows NT 10.0; Win64; x64',
      userAgentData: {
        platform: 'Windows',
        getHighEntropyValues: async () => {
          throw new Error('Denied');
        },
      },
    }),
    { os: 'Windows', processor: null },
  );
});

test('selects the newest numbered beta regardless of GitHub pre-release labels', () => {
  const result = selectRelease([
    release('v0.2.0-alpha.1'),
    { ...release('v0.2.0-beta.1'), draft: true },
    { ...release('v0.1.0-beta.9'), prerelease: false },
    release('v0.1.0-beta.10'),
  ]);
  assert.equal(result.tag, 'v0.1.0-beta.10');
});

test('a final release supersedes its beta', () => {
  assert.equal(selectRelease([release('v1.0.0-beta.1'), release('v1.0.0')]).tag, 'v1.0.0');
});

test('only includes uploaded files for the selected tag, including a new Linux build', () => {
  const linux = release('v0.1.0-beta.3', 'linux-x86_64.tar.gz');
  linux.assets.push(
    { ...linux.assets[0], state: 'starter', name: 'daena-v0.1.0-beta.3-windows-x86_64.zip' },
    { ...linux.assets[0], size: 0, name: 'daena-v0.1.0-beta.3-macos-aarch64.zip' },
    ...release('v0.1.0-beta.2').assets,
  );
  assert.deepEqual(selectRelease([linux, release('v0.1.0-beta.2')]).assets, [
    { name: 'daena-v0.1.0-beta.3-linux-x86_64.tar.gz', size: 100, sha256: null },
  ]);
});

test('fails before replacing the last working site if release data is missing', () => {
  assert.throws(() => selectRelease([release('v0.1.0-alpha.1')]), /No published/);
  assert.throws(() => selectRelease([{ ...release('v1.0.0'), assets: [] }]), /No published/);
});

test('Linux appears first in alpha and then independently in beta', () => {
  const linux = 'linux-x86_64.tar.gz';
  const releases = [
    release('v0.1.0-beta.2'),
    release('v0.1.0-alpha.7'),
    release('v0.1.0-alpha.8', linux),
  ];
  assert.equal(selectRelease(releases).tag, 'v0.1.0-beta.2');
  assert.deepEqual(
    selectRelease(releases, true).assets.map((asset) => asset.name),
    ['daena-v0.1.0-alpha.8-linux-x86_64.tar.gz'],
  );
  releases.push(release('v0.1.0-beta.3', linux));
  assert.deepEqual(
    selectRelease(releases).assets.map((asset) => asset.name),
    ['daena-v0.1.0-beta.3-linux-x86_64.tar.gz'],
  );
  assert.equal(selectRelease(releases, true).tag, 'v0.1.0-alpha.8');
  assert.equal(selectRelease([release('v1.0.0')], true), null);
});

test('keeps sizes and only complete GitHub SHA-256 digests', () => {
  const build = release('v1.0.0');
  const digest = 'ab'.repeat(32);
  build.assets[0].digest = 'sha256:' + digest;
  assert.deepEqual(selectRelease([build]).assets[0], {
    name: build.assets[0].name,
    size: 100,
    sha256: digest,
  });
  build.assets[0].digest = 'sha256:abc';
  assert.equal(selectRelease([build]).assets[0].sha256, null);
});

test('explicit ARM64 user agents select the ARM archive', async () => {
  for (const userAgent of ['X11; Linux aarch64', 'Windows NT 10.0; ARM64']) {
    assert.equal((await detectDesktop({ userAgent })).processor, 'aarch64');
  }
});

test('five alpha archives exclude Intel Macs and stay separate from beta', () => {
  const tag = 'v0.1.0-alpha.9';
  const targets = [
    'linux-aarch64.tar.gz',
    'linux-x86_64.tar.gz',
    'macos-aarch64.zip',
    'windows-aarch64.zip',
    'windows-x86_64.zip',
  ];
  const alpha = release(tag, 'macos-x86_64.zip');
  for (const suffix of targets) alpha.assets.push(...release(tag, suffix).assets);
  const releases = [alpha, release('v0.1.0-beta.2')];
  assert.deepEqual(
    selectRelease(releases, true).assets.map(({ name }) => name),
    targets.map((suffix) => `daena-${tag}-${suffix}`),
  );
  assert.equal(selectRelease(releases).assets.length, 1);
});
