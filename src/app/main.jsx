import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { firstLanguage } from '../features/language/languages.js';
import { App } from './App.jsx';
import { createStore } from './store.js';
import '../fonts/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';

const language = firstLanguage();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={createStore(language)}>
      <App initialLanguage={language} />
    </Provider>
  </StrictMode>,
);
