import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  // Astro 7 の既定値ではリンク前後の空白が消えるため、従来の圧縮方法を使う
  compressHTML: true,
});
