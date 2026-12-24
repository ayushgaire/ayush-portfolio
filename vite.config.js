import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(() => {
  // Build stamp for the footer colophon. Vercel sets VERCEL_GIT_COMMIT_SHA
  // at build time; locally it's empty and the footer shows the date only.
  const build = {
    sha: (process.env.VERCEL_GIT_COMMIT_SHA || '').slice(0, 7),
    date: new Date().toISOString().slice(0, 10),
  }

  return {
    define: { __BUILD__: JSON.stringify(build) },
    plugins: [react()],
    build: {
      target: 'esnext',
      cssCodeSplit: true,
    },
  }
})
