import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' makes all asset URLs relative, so the build works from any
// GitHub Pages sub-path (https://<user>.github.io/<repo>/) without needing
// to hardcode the repo name. Navigation is state-driven (single page), so
// there are no client-side routes that could 404 on Pages.
export default defineConfig({
  plugins: [react()],
  base: './',
})
