/** Storage can be switched off in the browser; the page then works without remembering. */
export function readSetting(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function saveSetting(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Nothing to do: the setting lives until the page is closed.
  }
}
