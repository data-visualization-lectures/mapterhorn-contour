import { defineConfig } from 'vite';

export default defineConfig({
    root: 'src',
    base: '/mapterhorn-contour/', // Base URL for GitHub Pages
    build: {
        outDir: '../docs', // Output to docs folder
        emptyOutDir: true,
        minify: 'esbuild',
        cssMinify: true,
        rollupOptions: {
            output: {
                manualChunks: undefined,
            }
        }
    },
    server: {
        port: 3000,
        open: true
    },
    preview: {
        port: 4173
    }
});
