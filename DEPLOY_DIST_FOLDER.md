# Deploy Using dist/ Folder (Simple Method)

✅ Your project has been built successfully! The `dist/` folder contains your ready-to-deploy website.

## Step 1: Create GitHub Repository

1. Go to https://github.com and sign in
2. Click **"+"** → **"New repository"**
3. Name it (e.g., "my-portfolio" or "data-scientist-portfolio")
4. Choose **Public**
5. **DO NOT** check any boxes (no README, .gitignore, or license)
6. Click **"Create repository"**

## Step 2: Upload dist/ Folder

1. In your new repository, click **"uploading an existing file"**
2. **Navigate to and open your `dist/` folder** in File Explorer:
   - Location: `G:\All the prototype\SAMPLES\New Sample\dist\`
3. **Upload ALL files and folders** from the `dist/` folder:
   - `index.html`
   - `assets/` folder (entire folder with all its contents)
   - Any other files in the dist folder
4. Scroll down and click **"Commit changes"**
5. Add message: "Deploy website"
6. Click **"Commit changes"**

## Step 3: Enable GitHub Pages

1. In your repository, go to **Settings** (top menu)
2. Scroll down to **"Pages"** in the left sidebar
3. Under **"Source"**, select:
   - Branch: **`main`** (or `master`)
   - Folder: **`/ (root)`**
4. Click **"Save"**
5. Wait 1-2 minutes
6. Your site will be live at: `https://YOUR_USERNAME.github.io/REPO_NAME/`

## ✅ That's It!

Your website is now live on GitHub Pages!

---

## For Future Updates

When you make changes to your website:

1. **Build again:**
   ```bash
   npm run build
   ```

2. **Upload the new dist/ folder contents** to GitHub (replace the old files)

3. Your site will automatically update in 1-2 minutes!

---

## Quick Access

- **Local dist folder location:**
  `G:\All the prototype\SAMPLES\New Sample\dist\`

- **Your live site URL:**
  `https://YOUR_USERNAME.github.io/REPO_NAME/`

Replace `YOUR_USERNAME` with your GitHub username and `REPO_NAME` with your repository name.

