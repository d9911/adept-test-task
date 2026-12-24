import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/** The note "this is a preview" is only for people who open index.html without Vite. */
const removeSourcePreview = {
  name: 'remove-source-preview',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => html.replace(/\s*<!-- source-preview:start[\s\S]*?source-preview:end -->/, ''),
  },
};

export default defineConfig({
  plugins: [react(), removeSourcePreview],
});
