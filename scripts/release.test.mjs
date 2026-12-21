import assert from 'node:assert/strict';
import test from 'node:test';
import { selectRelease } from './release.mjs';

function release(tag, suffix = 'windows-x86_64.zip') {
  return {
    tag_name: tag,
    draft: false,
    prerelease: tag.includes('-'),
    assets: [{ name: `daena-${tag}-${suffix}`, state: 'uploaded', size: 100 }],
  };
}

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
    'daena-v0.1.0-beta.3-linux-x86_64.tar.gz',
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
  assert.deepEqual(selectRelease(releases, true).assets, [
    'daena-v0.1.0-alpha.8-linux-x86_64.tar.gz',
  ]);
  releases.push(release('v0.1.0-beta.3', linux));
  assert.deepEqual(selectRelease(releases).assets, ['daena-v0.1.0-beta.3-linux-x86_64.tar.gz']);
  assert.equal(selectRelease(releases, true).tag, 'v0.1.0-alpha.8');
  assert.equal(selectRelease([release('v1.0.0')], true), null);
});
