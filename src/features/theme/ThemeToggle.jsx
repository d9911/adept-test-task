import { useEffect, useState } from 'react';
import { readSetting, saveSetting } from '../../shared/storage.js';
import { useTranslation } from '../../shared/translation.js';

const systemTheme = () => (matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day');

export function ThemeToggle() {
  const { t } = useTranslation();
  const [theme, setTheme] = useState(() => (['day', 'night'].includes(readSetting('theme')) ? readSetting('theme') : systemTheme()));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'night' ? '#15123f' : '#6cc4f5';
  }, [theme]);

  const change = () => {
    const next = theme === 'night' ? 'day' : 'night';
    saveSetting('theme', next);
    setTheme(next);
  };

  return (
    <button type="button" className="round-button" onClick={change} aria-label={t(theme === 'night' ? 'toDay' : 'toNight')}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {theme === 'night' ? <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19" /> : <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />}
      </svg>
    </button>
  );
}
