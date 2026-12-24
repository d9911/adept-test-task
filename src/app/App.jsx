import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DesignSpot } from '../features/design-prompt/DesignSpot.jsx';
import { directoryActions } from '../features/directory/domain/directory-slice.js';
import { Directory } from '../features/directory/ui/Directory.jsx';
import { LanguageMenu } from '../features/language/LanguageMenu.jsx';
import { createTranslation } from '../features/language/languages.js';
import { Sky } from '../features/street/Sky.jsx';
import { Street } from '../features/street/Street.jsx';
import { ThemeToggle } from '../features/theme/ThemeToggle.jsx';
import { TranslationContext } from '../shared/translation.js';

const REPOSITORY = 'https://github.com/d9911/adept-test-task';

export function App({ initialLanguage }) {
  const [language, setLanguage] = useState(initialLanguage);
  const translation = useMemo(() => createTranslation(language), [language]);
  const { t, number } = translation;
  const dispatch = useDispatch();
  const { companies, selectedCompanies, openId, lastAddedId } = useSelector((state) => state.directory);
  const people = useMemo(() => companies.ids.reduce((sum, id) => sum + companies.byId[id].count, 0), [companies]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${t('title')}: ${t('headline')}`;
    dispatch(directoryActions.languageChanged(language));
  }, [language, t, dispatch]);

  return (
    <TranslationContext value={translation}>
      <a className="skip-link" href="#tables">{t('skip')}</a>
      <div className="scene">
        <Sky />
        <header className="top">
          <span className="top__name">{t('title')}</span>
          <LanguageMenu onChange={setLanguage} />
          <ThemeToggle />
        </header>
        <div className="story">
          <h1>{t('headline')}</h1>
          <p>{t('lead')}</p>
          <dl className="totals">
            <div><dt>{t('companies')}</dt><dd>{number(companies.ids.length)}</dd></div>
            <div><dt>{t('employees')}</dt><dd>{number(people)}</dd></div>
          </dl>
        </div>
        <Street companies={companies} selected={selectedCompanies} openId={openId} lastAddedId={lastAddedId} onOpen={(id) => dispatch(directoryActions.companyOpened(id))} />
      </div>
      <main id="tables" className="ground" tabIndex={-1}>
        <Directory />
      </main>
      <footer className="footer">
        <nav aria-label={t('links')}>
          <a href={`${REPOSITORY}/issues`}>{t('reviews')}</a>
          <a href={`${REPOSITORY}/commits/master`}>{t('history')}</a>
          <a href={`${REPOSITORY}#readme`}>{t('docs')}</a>
        </nav>
        <div className="footer__bottom">
          <p>© 2022–{new Date().getFullYear()}</p>
          <DesignSpot />
          <a href="https://d9911.org/" rel="author">Denis Gutsuliak</a>
        </div>
      </footer>
    </TranslationContext>
  );
}
