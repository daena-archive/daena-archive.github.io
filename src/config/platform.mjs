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
  } else if (os !== 'macOS' && /x86_64|Win64; x64/i.test(ua) && !/arm|aarch64/i.test(ua)) {
    architecture = 'x86';
    bitness = '64';
  }
  const expected = os === 'macOS' ? 'arm' : 'x86';
  const compatible = architecture && bitness ? architecture === expected && bitness === '64' : null;
  return { os, compatible };
}
