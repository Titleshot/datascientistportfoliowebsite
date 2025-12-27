import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: If your GitHub repo is NOT named "username.github.io",
// change the base path below to match your repository name
// Example: if repo is "my-portfolio", use base: '/my-portfolio/'
// If repo IS "username.github.io", use base: '/'

const REPO_NAME = 'demoversion1' // Repository name for GitHub Pages

export default defineConfig({
  plugins: [react()],
  base: REPO_NAME ? `/${REPO_NAME}/` : '/',
  server: {
    port: 5174,
    open: true,
  },
})

