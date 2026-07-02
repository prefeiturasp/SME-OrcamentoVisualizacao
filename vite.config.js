import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: 'src',
  base: './',
  resolve: {
    alias: {
      // Faz o Vite entender que quando o código pedir 'd3v4', ele deve entregar o 'd3' moderno
      'd3v4': resolve(__dirname, 'node_modules/d3'),
    },
  },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/index.html'),
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
  },
});