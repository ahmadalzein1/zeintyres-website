import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build:
    isSsrBuild === true
      ? // Only used by scripts/prerender.mjs at build time, so the public files aren't needed.
        { copyPublicDir: false }
      : {
          rolldownOptions: {
            input: {
              main: 'index.html',
              about: 'about/index.html',
              privacy: 'privacy/index.html',
              terms: 'terms/index.html',
              app: 'app/index.html',
              arMain: 'ar/index.html',
              arAbout: 'ar/about/index.html',
              arPrivacy: 'ar/privacy/index.html',
              arTerms: 'ar/terms/index.html',
            },
          },
        },
}))
