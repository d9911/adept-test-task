import { useEffect, useRef, useState } from 'react';
import { saveSetting } from '../../shared/storage.js';
import { useTranslation } from '../../shared/translation.js';
import { LANGUAGES } from './languages.js';
import './language-menu.css';

const CODES = Object.keys(LANGUAGES);

export function LanguageMenu({ onChange }) {
  const { t, language } = useTranslation();
  const [isOpen, setOpen] = useState(false);
  const box = useRef(null);
  const trigger = useRef(null);
  const options = () => [...box.current.querySelectorAll('[role="menuitemradio"]')];

  useEffect(() => {
    if (!isOpen) return undefined;
    options()[CODES.indexOf(language)].focus();
    const closeOutside = (event) => {
      if (!box.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
    // Focus goes to the current language only when the menu opens.
  }, [isOpen]);

  const close = () => {
    setOpen(false);
    trigger.current.focus();
  };

  const choose = (code) => {
    saveSetting('language', code);
    onChange(code);
    close();
  };

  const moveFocus = (event) => {
    const list = options();
    const current = list.indexOf(document.activeElement);
    const next = { ArrowDown: (current + 1) % list.length, ArrowUp: (current - 1 + list.length) % list.length, Home: 0, End: list.length - 1 }[event.key];
    if (next !== undefined) {
      event.preventDefault();
      list[next].focus();
    } else if (event.key === 'Escape') close();
    else if (event.key === 'Tab') setOpen(false);
  };

  return (
    <div className="language" ref={box}>
      <button
        ref={trigger}
        type="button"
        className="language__trigger"
        aria-label={`${t('language')}: ${LANGUAGES[language]}`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setOpen(!isOpen)}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowDown') return;
          event.preventDefault();
          setOpen(true);
        }}
      >
        {LANGUAGES[language]}
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6" /></svg>
      </button>
      {isOpen && (
        <div className="language__menu" role="menu" aria-label={t('language')} onKeyDown={moveFocus}>
          {CODES.map((code) => (
            <button key={code} type="button" role="menuitemradio" aria-checked={code === language} tabIndex={-1} lang={code} onClick={() => choose(code)}>
              <span aria-hidden="true">{code}</span>
              {LANGUAGES[code]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
