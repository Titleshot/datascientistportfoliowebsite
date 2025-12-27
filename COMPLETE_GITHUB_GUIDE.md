# Complete GitHub Guide - From Zero to Deployed! 🚀

This guide will take you from having no GitHub account to having your portfolio live online.

---

## 📋 Part 1: Create GitHub Account

### Step 1: Sign Up
1. Go to: https://github.com
2. Click **"Sign up"** (top right)
3. Enter:
   - Username (e.g., "Titleshot")
   - Email address
   - Password
4. Solve the puzzle/verification
5. Click **"Create account"**

### Step 2: Verify Email
1. Check your email inbox
2. Click the verification link from GitHub
3. Your account is now active! ✅

---

## 📋 Part 2: Create New Repository

### Step 1: Create Repository
1. After logging in, click the **"+"** icon (top right)
2. Select **"New repository"**
3. Fill in:
   - **Repository name:** `demoversion1` (or any name you want)
   - **Description:** (optional) "Data Scientist Portfolio"
   - **Visibility:** Select **"Public"** (required for free hosting)
   - **DO NOT check any boxes** (no README, .gitignore, or license)
4. Click **"Create repository"**

### Step 2: Repository is Ready!
You'll see a page with setup instructions. We'll use the upload method.

---

## 📋 Part 3: Upload Your Project Files

### Step 1: Prepare Your Files
Your project folder: `G:\All the prototype\SAMPLES\New Sample`

**Files to upload:**
- ✅ `src/` folder (entire folder with all components)
- ✅ `package.json`
- ✅ `vite.config.js`
- ✅ `tailwind.config.js`
- ✅ `postcss.config.js`
- ✅ `index.html`
- ✅ `.gitignore`
- ✅ `.github/` folder (if it exists - contains workflows)
- ✅ `README.md` (if you want)

**Files to SKIP:**
- ❌ `node_modules/` (too large, not needed)
- ❌ `dist/` (will be built automatically)

### Step 2: Upload to GitHub
1. On your new repository page, click **"uploading an existing file"**
   (It's a link/button on the repository page)
2. Open File Explorer and navigate to:
   `G:\All the prototype\SAMPLES\New Sample`
3. **Select and drag these files/folders:**
   - `src/` folder
   - `package.json`
   - `vite.config.js`
   - `tailwind.config.js`
   - `postcss.config.js`
   - `index.html`
   - `.gitignore`
   - Any other config files
4. **Drag them into the GitHub upload area** OR click "choose your files"
5. Scroll down to the bottom
6. **Commit message:** "Initial commit: Portfolio website"
7. Click **"Commit changes"**
8. Wait for files to upload (may take a minute)

### Step 3: Verify Upload
1. Go back to your repository main page
2. You should see all your files listed
3. ✅ Files are now on GitHub!

---

## 📋 Part 4: Deploy Your Website

You have 3 options. Choose the easiest one:

---

### Option A: Deploy with Vercel (EASIEST - Recommended!) ⭐

#### Step 1: Go to Vercel
1. Go to: https://vercel.com
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"**
4. Authorize Vercel to access your GitHub account

#### Step 2: Import Your Repository
1. After signing in, click **"Add New..."** → **"Project"**
2. You'll see a list of your GitHub repositories
3. Find **"demoversion1"** (or your repo name)
4. Click **"Import"** next to it

#### Step 3: Configure (Auto-Detected!)
Vercel will automatically detect it's a Vite project:
- **Framework Preset:** Vite ✅
- **Root Directory:** `./` ✅
- **Build Command:** `npm run build` ✅
- **Output Directory:** `dist` ✅

**You don't need to change anything!**

#### Step 4: Deploy!
1. Scroll down
2. Click **"Deploy"** button
3. Wait 30-60 seconds
4. **Done!** ✅

#### Step 5: Get Your Live URL
1. After deployment completes, you'll see "Congratulations!"
2. Your site URL will be shown (e.g., `https://demoversion1.vercel.app`)
3. Click the URL to visit your live site!

**Benefits:**
- ✅ Automatic deployments (every time you push to GitHub)
- ✅ Free custom domain support
- ✅ Fast CDN
- ✅ No configuration needed

---

### Option B: Deploy with GitHub Pages (Manual)

#### Step 1: Build Your Project Locally
1. Open terminal/PowerShell in your project folder
2. Run:
   ```bash
   npm install
   npm run build
   ```
3. This creates a `dist/` folder

#### Step 2: Update Config for GitHub Pages
1. Open `vite.config.js`
2. Change this line:
   ```js
   const REPO_NAME = 'demoversion1' // Your repository name
   ```
3. Save the file
4. Run `npm run build` again

#### Step 3: Upload dist/ Folder
1. Go to your GitHub repository
2. Click **"Add file"** → **"Upload files"**
3. Open: `G:\All the prototype\SAMPLES\New Sample\dist\`
4. Upload:
   - `index.html`
   - `assets/` folder (entire folder)
5. **Important:** Files should be in root, NOT inside a `dist/` folder
6. Commit message: "Deploy website"
7. Click **"Commit changes"**

#### Step 4: Enable GitHub Pages
1. Go to **Settings** → **Pages** (in your repository)
2. Under **"Source"**:
   - Select: **"Deploy from a branch"**
   - Branch: **`main`** (or `master`)
   - Folder: **`/ (root)`**
3. Click **"Save"**

#### Step 5: Wait and Visit
1. Wait 2-3 minutes
2. Visit: `https://YOUR_USERNAME.github.io/demoversion1/`
3. Clear cache: Press **Ctrl+F5**

---

### Option C: Deploy with GitHub Actions (Automated)

#### Step 1: Create Workflow File
1. In your repository, click **"Add file"** → **"Create new file"**
2. Type: `.github/workflows/deploy.yml`
   (The `.github/workflows/` part creates the folders)
3. Copy and paste this code:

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

4. Click **"Commit new file"**

#### Step 2: Configure GitHub
1. **Settings** → **Actions** → **General**
   - Select: "Allow all actions and reusable workflows"
   - Save

2. **Settings** → **Pages**
   - Source: **"GitHub Actions"**
   - Save

#### Step 3: Update vite.config.js
1. Open `vite.config.js` in your repository (click on it)
2. Click the pencil icon (edit)
3. Change:
   ```js
   const REPO_NAME = 'demoversion1'
   ```
4. Click **"Commit changes"**

#### Step 4: Run Workflow
1. Go to **Actions** tab
2. Click **"Deploy to GitHub Pages"**
3. Click **"Run workflow"** → **"Run workflow"**
4. Wait 2-3 minutes
5. Check Actions tab - should show ✅ when done

#### Step 5: Visit Your Site
- URL: `https://YOUR_USERNAME.github.io/demoversion1/`

---

## 📋 Part 5: Making Updates (After Initial Deployment)

### If Using Vercel:
1. Edit files in your project
2. Upload updated files to GitHub (replace old ones)
3. **Vercel automatically detects changes and redeploys!**
4. Wait 30 seconds - site updates automatically

### If Using GitHub Pages (Manual):
1. Edit files in your project
2. Run `npm run build`
3. Upload new `dist/` folder contents to GitHub
4. Wait 2-3 minutes

### If Using GitHub Actions:
1. Edit files in your project
2. Upload updated files to GitHub
3. **Actions automatically runs and deploys!**
4. Wait 2-3 minutes

---

## 📋 Part 6: Quick Reference

### Your Repository:
- **URL:** https://github.com/Titleshot/demoversion1
- **Files Location:** `G:\All the prototype\SAMPLES\New Sample`

### Your Live Site (After Deployment):
- **Vercel:** `https://demoversion1.vercel.app` (or custom URL)
- **GitHub Pages:** `https://titleshot.github.io/demoversion1/`

---

## ✅ Complete Checklist

- [ ] Created GitHub account
- [ ] Created new repository (`demoversion1`)
- [ ] Uploaded all project files to GitHub
- [ ] Chose deployment method (Vercel/GitHub Pages)
- [ ] Deployed website
- [ ] Visited live site and verified it works
- [ ] Tested on mobile device

---

## 🎯 My Recommendation:

**Use Vercel (Option A)** - It's the easiest and most reliable:
- ✅ No configuration needed
- ✅ Automatic deployments
- ✅ Works immediately
- ✅ Better performance

---

## 🆘 Troubleshooting

### Files won't upload?
- Make sure files aren't too large
- Skip `node_modules/` folder
- Try uploading one folder at a time

### Site not showing?
- Wait 2-5 minutes after deployment
- Clear browser cache (Ctrl+F5)
- Check URL has `/` at the end (for GitHub Pages)
- Verify files are in repository root

### Need help?
- Check GitHub documentation: https://docs.github.com
- Check Vercel documentation: https://vercel.com/docs

---

## 🎉 You're Done!

Your portfolio is now:
- ✅ On GitHub (version controlled)
- ✅ Live on the internet
- ✅ Accessible to anyone
- ✅ Ready to share!

**Share your portfolio URL on:**
- LinkedIn profile
- Resume
- Email signature
- Social media

---

**Follow this guide step by step and you'll have your portfolio live in no time!** 🚀

