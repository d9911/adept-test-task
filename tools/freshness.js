export const DAY_MS = 24 * 60 * 60 * 1000;

/** What to do with the packages before the start: 'install', 'update' or null when everything is fresh. */
export function packageTask({ isInstalled, state, packageHash, now }) {
  if (!isInstalled || state?.packageHash !== packageHash) return 'install';
  const age = now - state.checkedAt;
  return age >= 0 && age < DAY_MS ? null : 'update';
}

export function isSupportedNode(version, minimum) {
  const [major, minor] = version.split('.').map(Number);
  const [needMajor, needMinor] = minimum.split('.').map(Number);
  return major > needMajor || (major === needMajor && minor >= needMinor);
}
