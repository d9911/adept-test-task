import { createContext, useContext } from 'react';

/** Filled by src/app; features only read it. */
export const TranslationContext = createContext(null);
export const useTranslation = () => useContext(TranslationContext);
