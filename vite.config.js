import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' => rutas relativas: funciona igual en
//   https://USUARIO.github.io/            (sitio de usuario)
//   https://USUARIO.github.io/REPOSITORIO/ (sitio de proyecto)
// sin tocar nada. La navegación usa #hash, así que no hace falta 404.html.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'dist', assetsInlineLimit: 0 },
});
