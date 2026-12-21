import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    // Największy plik to same karty (tekst w tablicy, bez kodu) — próg ostrzeżenia ustawiony pod nie.
    chunkSizeWarningLimit: 700,
    rolldownOptions: {
      output: {
        // Karty z pytaniami (ok. 0,5 MB tekstu) w osobnym pliku: zmieniają się niezależnie od kodu,
        // więc po imporcie nowych kart przeglądarka pobiera od nowa tylko je.
        codeSplitting: { groups: [{ name: 'fiszki-karty', test: /src[\\/]dane[\\/]fiszki-karty\.ts/ }] },
      },
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', 'skrypty/**/*.test.mjs'],
  },
});
