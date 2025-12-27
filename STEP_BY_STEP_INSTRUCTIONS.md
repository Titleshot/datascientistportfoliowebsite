# Step-by-Step Instructions - Follow in Order

## 🎯 Complete Process (Do These Steps in Order)

---

## STEP 1: Create GitHub Account (5 minutes)

1. Go to: https://github.com
2. Click **"Sign up"**
3. Enter username, email, password
4. Verify email
5. ✅ Account created!

---

## STEP 2: Create Repository (2 minutes)

1. Click **"+"** → **"New repository"**
2. Name: `demoversion1`
3. Make it **Public**
4. **Don't check any boxes**
5. Click **"Create repository"**
6. ✅ Repository created!

---

## STEP 3: Upload Project Files (10 minutes)

1. On repository page, click **"uploading an existing file"**
2. Open: `G:\All the prototype\SAMPLES\New Sample`
3. **Upload these:**
   - `src/` folder (drag entire folder)
   - `package.json`
   - `vite.config.js`
   - `tailwind.config.js`
   - `postcss.config.js`
   - `index.html`
   - `.gitignore`
4. Scroll down
5. Commit message: "Initial commit"
6. Click **"Commit changes"**
7. ✅ Files uploaded!

---

## STEP 4: Deploy with Vercel (3 minutes) ⭐ RECOMMENDED

1. Go to: https://vercel.com
2. Sign up with GitHub
3. Click **"Add New Project"**
4. Select `demoversion1`
5. Click **"Import"**
6. Click **"Deploy"**
7. Wait 30 seconds
8. ✅ Site is live!

**Your URL:** `https://demoversion1.vercel.app`

---

## OR STEP 4: Deploy with GitHub Pages (10 minutes)

### Option A: Manual Upload

1. **Build locally:**
   - Open terminal in project folder
   - Run: `npm install`
   - Run: `npm run build`

2. **Upload dist/ folder:**
   - Go to GitHub repository
   - Click **"Add file"** → **"Upload files"**
   - Open `dist/` folder
   - Upload `index.html` and `assets/` folder
   - Commit

3. **Enable Pages:**
   - Settings → Pages
   - Source: "Deploy from a branch"
   - Branch: `main`, Folder: `/ (root)`
   - Save

4. **Wait 2-3 minutes**
5. ✅ Site is live!

**Your URL:** `https://titleshot.github.io/demoversion1/`

### Option B: GitHub Actions (Automated)

1. **Create workflow:**
   - In repository, click **"Add file"** → **"Create new file"**
   - Name: `.github/workflows/deploy.yml`
   - Copy workflow code (see complete guide)
   - Commit

2. **Configure:**
   - Settings → Actions → Allow all actions
   - Settings → Pages → Source: "GitHub Actions"
   - Save

3. **Run workflow:**
   - Actions tab → "Run workflow"
   - Wait 2-3 minutes
   - ✅ Site is live!

---

## STEP 5: Test Your Site (2 minutes)

1. Visit your live URL
2. Check all sections load
3. Test on mobile
4. Click all buttons/links
5. ✅ Everything works!

---

## STEP 6: Update Content (Ongoing)

1. Edit files in `src/components/`
2. Upload updated files to GitHub
3. Vercel auto-deploys (or rebuild for GitHub Pages)
4. Site updates automatically!

---

## ⏱️ Total Time:

- **GitHub Account:** 5 minutes
- **Create Repository:** 2 minutes
- **Upload Files:** 10 minutes
- **Deploy (Vercel):** 3 minutes
- **Total:** ~20 minutes

---

## 🎯 Quick Decision Tree:

**Want easiest method?**
→ Use **Vercel** (Step 4 - Option A)

**Want everything on GitHub?**
→ Use **GitHub Pages** (Step 4 - Option B or C)

**Want automatic deployments?**
→ Use **Vercel** or **GitHub Actions**

---

## ✅ Success Checklist:

- [ ] GitHub account created
- [ ] Repository created
- [ ] Files uploaded to GitHub
- [ ] Website deployed (Vercel or GitHub Pages)
- [ ] Live URL working
- [ ] Tested on mobile
- [ ] Ready to share!

---

**Follow these steps in order and you'll have your portfolio live!** 🚀

