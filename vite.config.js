import { defineConfig } from 'vite';

// base 使用相对路径：构建产物可放在 GitHub Pages 的任意仓库子路径下
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
  server: {
    port: 5173,
    open: false,
  },
});
