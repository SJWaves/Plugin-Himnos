import { defineConfig } from 'vite'
import path from 'path'
import { rmSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/Plugin-Himnos/' : '/',
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    ...(command === 'build'
      ? [{
          name: 'clean-docs-assets',
          buildStart() {
            rmSync(path.resolve(__dirname, '../docs/assets'), { recursive: true, force: true })
          },
        }]
      : []),
  ],
  build: {
    outDir: '../docs',
    emptyOutDir: false,
  },
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
}))
