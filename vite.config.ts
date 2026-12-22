
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

// Detect GitHub repository details automatically
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';
const isUserSite = repository?.endsWith('.github.io') ?? false;

// Local: "/" | GitHub project page: "/Portfolio/"
const base =
  isGitHubActions && repository && !isUserSite
    ? `/${repository}/`
    : '/';

export default defineConfig({
  base,

  plugins: [
    react(),
    tailwindcss(),

    // Copies src/assets into dist/
    {
      name: 'copy-unbundled-src-assets',
      apply: 'build',

      closeBundle(error?: Error): void {
        if (error) {
          return;
        }

        const distDir = path.resolve(__dirname, 'dist');
        const srcAssets = path.resolve(__dirname, 'src/assets');
        const distAssets = path.resolve(distDir, 'src/assets');

        if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
          fs.cpSync(srcAssets, distAssets, {
            recursive: true,
            force: true,
          });
        }
      },
    },
  ],

  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-dom/client',
      'lucide-react',
    ],
  },

  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },

  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
