export const desktopFiles = {
  Windows: { x86_64: 'windows-x86_64.zip', aarch64: 'windows-aarch64.zip' },
  macOS: { aarch64: 'macos-aarch64.zip' },
  Linux: { x86_64: 'linux-x86_64.tar.gz', aarch64: 'linux-aarch64.tar.gz' },
};

// Use client hints locally. A MacIntel platform string alone cannot distinguish Apple silicon.
export async function detectDesktop(browser) {
  const { userAgent: ua, userAgentData: hints, maxTouchPoints } = browser;
  if (hints?.mobile || /Android|iPhone|iPad|iPod|CrOS|Mobile/i.test(ua)) return null;
  const os =
    hints?.platform ||
    (/Macintosh/.test(ua)
      ? 'macOS'
      : /Windows NT/.test(ua)
        ? 'Windows'
        : /Linux/.test(ua)
          ? 'Linux'
          : '');
  if (!['macOS', 'Windows', 'Linux'].includes(os) || (os === 'macOS' && maxTouchPoints > 1))
    return null;

  let architecture;
  let bitness;
  if (hints?.getHighEntropyValues) {
    try {
      ({ architecture, bitness } = await hints.getHighEntropyValues(['architecture', 'bitness']));
    } catch {
      // Some browser policies expose only the operating system.
    }
  } else if (os !== 'macOS' && /aarch64|arm64/i.test(ua)) {
    architecture = 'arm';
    bitness = '64';
  } else if (os !== 'macOS' && /x86_64|Win64; x64/i.test(ua) && !/arm|aarch64/i.test(ua)) {
    architecture = 'x86';
    bitness = '64';
  }
  if (!architecture || !bitness) return { os, processor: null };
  const cpu = architecture === 'arm' ? 'aarch64' : architecture === 'x86' ? 'x86_64' : null;
  const processor =
    bitness === '64' && cpu && Object.hasOwn(desktopFiles[os], cpu) ? cpu : 'unsupported';
  return { os, processor };
}
