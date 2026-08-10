/**
 * Busshead theme controller.
 * Applies `data-theme` on <html>, persists the choice, and follows the OS
 * when the user hasn't picked one explicitly.
 */
export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'busshead:theme';

const systemQuery = () =>
  typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null;

export function getPreference(): ThemePreference {
  if (typeof localStorage === 'undefined') return 'system';
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === 'light' || stored === 'dark' ? stored : 'system';
}

export function resolve(pref: ThemePreference = getPreference()): ResolvedTheme {
  if (pref !== 'system') return pref;
  return systemQuery()?.matches ? 'dark' : 'light';
}

export function applyTheme(pref: ThemePreference): ResolvedTheme {
  const resolved = resolve(pref);
  const root = document.documentElement;
  root.setAttribute('data-theme', resolved);
  root.style.colorScheme = resolved;

  if (pref === 'system') localStorage.removeItem(STORAGE_KEY);
  else localStorage.setItem(STORAGE_KEY, pref);

  return resolved;
}

/** Re-applies on OS change while the preference is `system`. Returns an unsubscribe fn. */
export function watchSystemTheme(onChange?: (t: ResolvedTheme) => void): () => void {
  const mq = systemQuery();
  if (!mq) return () => {};
  const handler = () => {
    if (getPreference() !== 'system') return;
    const resolved = applyTheme('system');
    onChange?.(resolved);
  };
  mq.addEventListener('change', handler);
  return () => mq.removeEventListener('change', handler);
}

export function initTheme(): ResolvedTheme {
  return applyTheme(getPreference());
}

/**
 * Inline this in <head> BEFORE any stylesheet to prevent a light flash on load:
 *
 * <script>
 *   (function(){var s=localStorage.getItem('busshead:theme');
 *   var t=s==='light'||s==='dark'?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
 *   document.documentElement.setAttribute('data-theme',t);
 *   document.documentElement.style.colorScheme=t;})();
 * </script>
 */
export const NO_FLASH_SNIPPET = `(function(){var s=localStorage.getItem('${STORAGE_KEY}');var t=s==='light'||s==='dark'?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);document.documentElement.style.colorScheme=t;})();`;
