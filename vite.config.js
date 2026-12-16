import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Вся страница собирается в один index.html: его можно выложить на любой хостинг.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
});
