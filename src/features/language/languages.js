import de from './locales/de.json';
import en from './locales/en.json';
import es from './locales/es.json';
import fr from './locales/fr.json';
import it from './locales/it.json';
import ja from './locales/ja.json';
import ko from './locales/ko.json';
import pt from './locales/pt.json';
import ru from './locales/ru.json';
import zh from './locales/zh.json';
import { readSetting } from '../../shared/storage.js';

export const LANGUAGES = { en: 'English', es: 'Español', ru: 'Русский', pt: 'Português', de: 'Deutsch', fr: 'Français', it: 'Italiano', ja: '日本語', zh: '中文', ko: '한국어' };
const TEXTS = { de, en, es, fr, it, ja, ko, pt, ru, zh };

export function firstLanguage() {
  const wanted = [readSetting('language'), ...navigator.languages.map((tag) => tag.slice(0, 2))];
  return wanted.find((language) => Object.hasOwn(LANGUAGES, language)) ?? 'en';
}

export function createTranslation(language) {
  const format = new Intl.NumberFormat(language);
  return { language, t: (key) => TEXTS[language][key], number: (value) => format.format(value) };
}
