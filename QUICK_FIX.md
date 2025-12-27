# Quick Fix for GitHub Pages

## The Issue
Your site isn't showing because GitHub Pages serves it from a subdirectory, but the files use absolute paths.

## The Fix (2 Steps)

### Step 1: Tell Me Your Repository Name
- Go to your GitHub repository
- Look at the URL: `github.com/YOUR_USERNAME/REPO_NAME`
- **What is the REPO_NAME?** (e.g., "my-portfolio", "data-scientist-portfolio", etc.)

### Step 2: I'll Rebuild It
Once you tell me the repo name, I'll:
1. Update the config
2. Rebuild the project
3. Give you the new `dist/` folder to upload

---

## OR Fix It Yourself (If You Want)

1. **Open `vite.config.js`**
2. **Find this line:**
   ```js
   const REPO_NAME = '' // 👈 PUT YOUR REPO NAME HERE
   ```
3. **Add your repo name:**
   ```js
   const REPO_NAME = 'your-repo-name' // e.g., 'my-portfolio'
   ```
4. **Save the file**
5. **Run:**
   ```bash
   npm run build
   ```
6. **Upload the new `dist/` folder** to GitHub (replace old files)

---

## Also Verify:

✅ **Files are in root of repository:**
- `index.html` directly visible
- `assets/` folder directly visible

✅ **GitHub Pages enabled:**
- Settings → Pages
- Source: `main` branch, `/ (root)` folder

✅ **Correct URL:**
- `https://YOUR_USERNAME.github.io/REPO_NAME/`
- Make sure there's a `/` at the end!

---

**What's your repository name?** Share it and I'll fix it immediately! 🚀

