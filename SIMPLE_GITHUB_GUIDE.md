# Simple Guide: Upload to GitHub & Deploy

## Step 1: Create Repository on GitHub

1. Go to https://github.com and sign in
2. Click the **"+"** icon (top right) → **"New repository"**
3. Name your repository (e.g., "data-scientist-portfolio")
4. Choose **Public**
5. **DO NOT** check any boxes (no README, .gitignore, or license)
6. Click **"Create repository"**

## Step 2: Upload Your Files

1. After creating the repository, you'll see a page with instructions
2. Scroll down to **"uploading an existing file"** section
3. Click **"uploading an existing file"** link (or drag and drop area)
4. **Upload ALL files and folders** from your project:
   - `package.json`
   - `vite.config.js`
   - `tailwind.config.js`
   - `postcss.config.js`
   - `index.html`
   - `.gitignore`
   - `README.md` (if you want)
   - `src/` folder (with all its contents)
   - `node_modules/` - **SKIP THIS** (it's large and not needed)

5. Scroll down and click **"Commit changes"**
6. Add a commit message: "Initial upload"
7. Click **"Commit changes"**

**Note:** Don't upload `node_modules` folder - it's too large. GitHub will automatically handle dependencies when deploying.

## Step 3: Deploy to GitHub Pages

### Option A: Using GitHub Actions (Recommended)

1. In your repository, go to **Settings** → **Pages**
2. Under **"Source"**, select **"GitHub Actions"**
3. GitHub will prompt you to create a workflow file - click **"Create workflow file"**
4. Use this workflow configuration:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      - uses: actions/configure-pages@v4
      - uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

5. Save the file (click "Start commit" → "Commit new file")
6. Wait a few minutes for deployment to complete
7. Go back to **Settings** → **Pages**
8. Your site URL will appear under "Visit site"

### Option B: Using Vercel (Even Easier!)

1. After uploading files to GitHub, go to https://vercel.com
2. Click **"Sign up"** → Choose **"Continue with GitHub"**
3. Click **"Add New..."** → **"Project"**
4. Select your repository from the list
5. Vercel will auto-detect it's a Vite project
6. Click **"Deploy"**
7. Your site will be live in ~30 seconds!

**Benefits of Vercel:**
- ✅ Automatic deployments on every push
- ✅ Free custom domain support
- ✅ Fast CDN
- ✅ No configuration needed
- ✅ Better performance than GitHub Pages

## Your Site Will Be Live At:

- **GitHub Pages**: `https://YOUR_USERNAME.github.io/REPO_NAME/`
- **Vercel**: `https://REPO_NAME.vercel.app` (or custom domain)

## That's It!

No Git commands needed! Just upload files and deploy. 🎉

