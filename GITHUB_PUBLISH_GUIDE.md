# How to Publish Your Portfolio to GitHub

## Step 1: Install Git (if not already installed)

1. Download Git from: https://git-scm.com/download/win
2. Install it with default settings
3. Restart your terminal/command prompt after installation

## Step 2: Create a GitHub Account (if you don't have one)

1. Go to https://github.com
2. Sign up for a free account
3. Verify your email address

## Step 3: Create a New Repository on GitHub

1. Log in to GitHub
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name your repository (e.g., "data-scientist-portfolio" or "my-portfolio")
5. Choose **Public** (so you can use GitHub Pages for free hosting)
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click "Create repository"

## Step 4: Initialize Git and Push to GitHub

Open your terminal/command prompt in the project directory and run these commands:

```bash
# Navigate to your project folder (if not already there)
cd "G:\All the prototype\SAMPLES\New Sample"

# Initialize Git repository
git init

# Add all files to staging
git add .

# Create your first commit
git commit -m "Initial commit: Data Scientist Portfolio"

# Add your GitHub repository as remote (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Rename default branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Important:** Replace `YOUR_USERNAME` with your GitHub username and `REPO_NAME` with your repository name.

### Example:
If your GitHub username is `johndoe` and repository name is `data-scientist-portfolio`, the command would be:
```bash
git remote add origin https://github.com/johndoe/data-scientist-portfolio.git
```

## Step 5: Authentication

When you push, GitHub may ask for authentication. You can:
- Use a Personal Access Token (recommended)
- Use GitHub Desktop (easier for beginners)

### Option A: Personal Access Token
1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token"
3. Give it a name and select `repo` scope
4. Copy the token
5. Use it as your password when pushing

### Option B: GitHub Desktop (Easier)
1. Download: https://desktop.github.com/
2. Sign in with GitHub
3. Use the GUI to push your repository

## Step 6: Deploy to GitHub Pages (Free Hosting!)

After pushing to GitHub, you can host your site for free using GitHub Pages:

### Option A: Using Vite Build (Recommended)

1. Install the GitHub Pages deployment package:
```bash
npm install --save-dev gh-pages
```

2. Add these scripts to your `package.json`:
```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "deploy": "gh-pages -d dist",
  "predeploy": "npm run build"
}
```

3. Add this to your `vite.config.js`:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/YOUR_REPO_NAME/', // Replace with your repository name
  server: {
    port: 5174,
    open: true,
  },
})
```

4. Build and deploy:
```bash
npm run deploy
```

5. Go to your GitHub repository → Settings → Pages
6. Under "Source", select `gh-pages` branch and `/ (root)` folder
7. Click Save
8. Your site will be available at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

### Option B: Using Vercel/Netlify (Even Easier)

1. **Vercel:**
   - Go to https://vercel.com
   - Sign up with GitHub
   - Import your repository
   - Deploy (automatic!)

2. **Netlify:**
   - Go to https://netlify.com
   - Sign up with GitHub
   - Drag and drop your `dist` folder (after running `npm run build`)
   - Or connect your GitHub repository for automatic deployments

## Quick Command Summary

```bash
# Initialize
git init
git add .
git commit -m "Initial commit"

# Connect to GitHub
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main

# For future updates
git add .
git commit -m "Update description"
git push
```

## Troubleshooting

- **"git is not recognized"**: Install Git first (Step 1)
- **"Authentication failed"**: Use Personal Access Token or GitHub Desktop
- **"Repository not found"**: Check your username and repository name are correct
- **Files not uploading**: Make sure you're in the correct directory and ran `git add .`

Need help? Check the GitHub documentation: https://docs.github.com

