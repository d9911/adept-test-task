import { configureStore } from '@reduxjs/toolkit';
import { createDirectory, directoryReducer } from '../features/directory/domain/directory-slice.js';

export const createStore = (language) =>
  configureStore({
    reducer: { directory: directoryReducer },
    preloadedState: { directory: createDirectory(language) },
    // The development checks walk through all 10 000 companies on every action and make typing slow.
    middleware: (defaults) => defaults({ immutableCheck: false, serializableCheck: false }),
  });
