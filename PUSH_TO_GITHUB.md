# Push to GitHub - Complete Guide

## Option 1: Install Git First (Recommended)

### Step 1: Install Git
1. Download Git: https://git-scm.com/download/win
2. Install it (use default settings)
3. **Restart your terminal/PowerShell** after installation

### Step 2: Configure Git (First Time Only)
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Step 3: Push Your Project
Once Git is installed, run these commands:

```bash
# Navigate to your project folder
cd "G:\All the prototype\SAMPLES\New Sample"

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Data Scientist Portfolio"

# Set branch to main
git branch -M main

# Add remote repository
git remote add origin https://github.com/Titleshot/demoversion1.git

# Push to GitHub
git push -u origin main
```

**Note:** When you push, GitHub may ask for authentication. Use a Personal Access Token or GitHub Desktop.

---

## Option 2: Use GitHub Desktop (Easier - No Terminal Needed!)

### Step 1: Download GitHub Desktop
1. Go to: https://desktop.github.com/
2. Download and install
3. Sign in with GitHub

### Step 2: Add Repository
1. Open GitHub Desktop
2. Click **"File"** → **"Add Local Repository"**
3. Click **"Choose..."** and select your project folder:
   `G:\All the prototype\SAMPLES\New Sample`
4. Click **"Add Repository"**

### Step 3: Publish to GitHub
1. Click **"Publish repository"** button (top right)
2. Name: `demoversion1`
3. Description: (optional)
4. Uncheck "Keep this code private" (to make it public)
5. Click **"Publish repository"**
6. Done! ✅

---

## Option 3: Upload Files via GitHub Website (No Git Needed!)

### Step 1: Create Repository on GitHub
1. Go to https://github.com/Titleshot
2. Click **"New repository"** or **"+"** → **"New repository"**
3. Name: `demoversion1`
4. Make it **Public**
5. **Don't** check any boxes (no README, .gitignore, license)
6. Click **"Create repository"**

### Step 2: Upload Files
1. On the new repository page, click **"uploading an existing file"**
2. Open File Explorer: `G:\All the prototype\SAMPLES\New Sample`
3. **Select and upload these files/folders:**
   - ✅ `src/` folder (entire folder)
   - ✅ `package.json`
   - ✅ `vite.config.js`
   - ✅ `tailwind.config.js`
   - ✅ `postcss.config.js`
   - ✅ `index.html`
   - ✅ `.gitignore`
   - ✅ `.github/` folder (if you have it)
   - ✅ `README.md` (if you have it)
   - ✅ All other config files
   
   **Don't upload:**
   - ❌ `node_modules/` (too large)
   - ❌ `dist/` (can be rebuilt)

4. Scroll down
5. Commit message: "Initial commit: Portfolio website"
6. Click **"Commit changes"**

---

## After Pushing to GitHub:

### Deploy on Vercel:
1. Go to https://vercel.com
2. Click **"Add New Project"**
3. Select `demoversion1` repository
4. Click **"Deploy"**
5. Done! ✅

### Or Deploy on GitHub Pages:
1. Go to repository → **Settings** → **Pages**
2. Source: **"Deploy from a branch"**
3. Branch: `main`, Folder: `/ (root)`
4. Or use GitHub Actions (see hosting guide)

---

## Which Method Should You Use?

- **GitHub Desktop** - Easiest if you don't want to install Git or use terminal
- **Upload via Website** - Simplest, no installation needed
- **Git Commands** - Best for developers, more control

**I recommend GitHub Desktop - it's the easiest!** 🚀

---

## Quick Commands (After Git is Installed):

```bash
cd "G:\All the prototype\SAMPLES\New Sample"
git init
git add .
git commit -m "Initial commit: Data Scientist Portfolio"
git branch -M main
git remote add origin https://github.com/Titleshot/demoversion1.git
git push -u origin main
```

