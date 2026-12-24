import { saveSetting } from '../../shared/storage.js';
import { useTranslation } from '../../shared/translation.js';
import { LANGUAGES } from './languages.js';

export function LanguageMenu({ onChange }) {
  const { t, language } = useTranslation();
  return (
    <select
      className="language"
      aria-label={t('language')}
      value={language}
      onChange={(event) => {
        saveSetting('language', event.target.value);
        onChange(event.target.value);
      }}
    >
      {Object.entries(LANGUAGES).map(([code, name]) => <option key={code} value={code} lang={code}>{name}</option>)}
    </select>
  );
}
