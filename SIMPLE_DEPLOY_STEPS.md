# Simple Deployment Steps

## The Problem
GitHub Pages might not be reading your files correctly. Let's use GitHub Actions to build and deploy automatically.

## Solution: Upload Project Files & Let GitHub Build It

### Step 1: Prepare Your Repository

**Delete everything in your repository first:**
1. Go to https://github.com/titleshot/datascientistportfoliosample
2. Delete all files currently there
3. Make sure it's empty

### Step 2: Upload Project Files

Upload these files/folders from your project:

✅ **Upload these:**
- `.github/` folder (with workflows/deploy.yml inside)
- `src/` folder (entire folder)
- `package.json`
- `vite.config.js`
- `tailwind.config.js`
- `postcss.config.js`
- `index.html`
- `.gitignore`

❌ **Don't upload:**
- `node_modules/` (too large)
- `dist/` (will be built automatically)

### Step 3: Configure GitHub

1. **Enable Actions:**
   - Go to **Settings** → **Actions** → **General**
   - Select "Allow all actions and reusable workflows"
   - Save

2. **Configure Pages:**
   - Go to **Settings** → **Pages**
   - Source: Select **"GitHub Actions"** (NOT "Deploy from a branch")
   - Save

### Step 4: Trigger Build

1. Go to **Actions** tab
2. Click **"Deploy to GitHub Pages"** workflow
3. Click **"Run workflow"** → **"Run workflow"**
4. Wait 2-3 minutes
5. Go back to **Actions** - you should see it running/completed

### Step 5: Check Your Site

After workflow completes:
- Visit: https://titleshot.github.io/datascientistportfoliosample/
- Clear cache: Ctrl+F5

---

## Alternative: If You Want to Keep Manual Upload

If you prefer to upload the `dist/` folder manually:

1. Make sure files are in root (not in a `dist/` folder)
2. Structure should be:
   ```
   repository-root/
     ├── index.html
     └── assets/
   ```
3. Settings → Pages → Source: `main` branch, `/ (root)` folder
4. Wait 2-3 minutes

---

**Which method do you want to try?** The GitHub Actions method is more reliable! 🚀

