# Troubleshooting: GitHub Pages Not Showing

## Common Issues & Solutions

### Issue 1: Files Not in Root Branch
**Problem:** Files uploaded to wrong branch or location

**Solution:**
1. Go to your GitHub repository
2. Check which branch you're on (should be `main` or `master`)
3. Make sure all files from `dist/` are in the **root** of that branch
4. Files should be directly visible when you click on the repository

### Issue 2: GitHub Pages Not Enabled Correctly
**Problem:** Pages source not set correctly

**Solution:**
1. Go to **Settings** → **Pages**
2. Under **"Source"**, make sure:
   - Branch: `main` (or `master`)
   - Folder: `/ (root)` 
3. Click **"Save"**
4. Wait 2-3 minutes and refresh

### Issue 3: Wrong Repository Name in URL
**Problem:** Using wrong URL format

**Solution:**
- If repository is named `my-portfolio`, URL should be:
  `https://YOUR_USERNAME.github.io/my-portfolio/`
- Note the `/` at the end!

### Issue 4: Base Path Issue (Most Common!)
**Problem:** Vite needs to know the repository name for proper routing

**Solution:** We need to rebuild with the correct base path. Tell me your GitHub username and repository name, and I'll fix it!

### Issue 5: Files Structure Wrong
**Problem:** Files uploaded incorrectly

**Correct Structure:**
```
your-repo/
  ├── index.html
  └── assets/
      ├── index-XXXXX.js
      └── index-XXXXX.css
```

**NOT:**
```
your-repo/
  └── dist/
      ├── index.html
      └── assets/
```

---

## Quick Fix Steps

1. **Check your repository structure:**
   - Go to your repo on GitHub
   - You should see `index.html` directly (not inside a folder)
   - You should see `assets/` folder directly

2. **Check GitHub Pages settings:**
   - Settings → Pages
   - Source: `main` branch, `/ (root)` folder
   - Save

3. **Check the URL:**
   - Go to Settings → Pages
   - You should see: "Your site is live at https://..."
   - Click that link

4. **Wait:**
   - GitHub Pages can take 1-5 minutes to deploy
   - Clear browser cache (Ctrl+F5)

---

## Need More Help?

Tell me:
1. Your GitHub username
2. Your repository name
3. What you see when you visit the URL (blank page? 404? something else?)

I'll help you fix it!

