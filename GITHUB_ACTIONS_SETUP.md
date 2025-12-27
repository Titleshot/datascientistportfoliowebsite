# GitHub Actions Setup - Step by Step

## What You See:
You're on the "Get started with GitHub Actions" page.

## What To Do:

### Step 1: Skip the Templates
1. Click the blue link that says: **"Skip this and set up a workflow yourself →"**
   (It's on the right side, below the description)

### Step 2: Create the Workflow File
After clicking, you'll see a page to create a new workflow file.

1. **File name will be shown as:** `.github/workflows/blank.yml` (or similar)
2. **Change the filename to:** `deploy.yml`
3. **Delete everything in the editor**
4. **Copy and paste this entire code:**

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main, master ]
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
      - name: Checkout
        uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Setup Pages
        uses: actions/configure-pages@v4
      
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

5. **Scroll down and click:** "Start commit"
6. **Commit message:** "Add GitHub Pages deployment workflow"
7. **Click:** "Commit new file"

### Step 3: Configure GitHub Pages
1. Go to **Settings** → **Pages** (in your repository)
2. Under "Source", select: **"GitHub Actions"**
3. **Save**

### Step 4: Make Sure Your Project Files Are Uploaded
Before the workflow can run, you need these files in your repository:
- ✅ `package.json`
- ✅ `vite.config.js`
- ✅ `src/` folder
- ✅ `index.html`
- ✅ All other project files

**Make sure `vite.config.js` has the correct base path:**
```js
const REPO_NAME = 'datascientistfinaldemo'
```

### Step 5: Run the Workflow
1. Go to **Actions** tab
2. Click on **"Deploy to GitHub Pages"** workflow
3. Click **"Run workflow"** → **"Run workflow"**
4. Wait 2-3 minutes
5. Check if it shows ✅ (green checkmark)

### Step 6: Check Your Site
Visit: https://titleshot.github.io/datascientistfinaldemo/

---

**Important:** Make sure all your project files (package.json, src/, etc.) are uploaded to the repository first, otherwise the workflow will fail!

