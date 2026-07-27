import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Deployed to https://tbp-ucsc.github.io/tbp-ucsc-website/
// The base path must match the repository name for GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: '/tbp-ucsc-website/',
})
