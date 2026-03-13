# 🚀 Netlify Deployment Guide

## Option 1: Deploy via Git (Recommended) ⭐

### Steps:

1. **Push your code to GitHub/GitLab/Bitbucket**
   ```bash
   cd C:\Users\Shanmukha\Desktop\HACK\skill-gap-analyzer
   git init
   git add .
   git commit -m "Initial commit - Skill Gap Analyzer"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/skill-gap-analyzer.git
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose your Git provider (GitHub, GitLab, or Bitbucket)
   - Select your `skill-gap-analyzer` repository

3. **Configure Build Settings**
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
   - Netlify will auto-detect Next.js framework

4. **Deploy!**
   - Click "Deploy site"
   - Wait 2-5 minutes for build
   - Your site will be live at `https://your-site-name.netlify.app`

---

## Option 2: Manual Deploy (Drag & Drop)

### Install Netlify CLI:

```bash
npm install -g netlify-cli
netlify login
```

### Deploy Command:

```bash
cd C:\Users\Shanmukha\Desktop\HACK\skill-gap-analyzer
npm run build
netlify deploy --prod
```

**First time:** It will ask you to create a new site
- Choose a unique site name
- Use default settings

---

## ⚠️ Important Notes

### 1. **Next.js Version Compatibility**
Your app uses Next.js 16.1.6 which is fully supported by Netlify with the `@netlify/plugin-nextjs` plugin (already configured in `netlify.toml`).

### 2. **File Uploads**
The resume upload feature works client-side only (no backend needed), so it will work perfectly on Netlify.

### 3. **Environment Variables**
If you need any API keys later:
- Go to Site Settings → Environment Variables
- Add them there (not needed for current app)

### 4. **Custom Domain** (Optional)
- After deployment, go to Domain Settings
- Add your custom domain (free SSL included)

---

## 🔧 Troubleshooting

### Build Fails?

**Error: Module not found**
```bash
npm install
git add package-lock.json
git commit -m "Fix dependencies"
git push
```

**Error: TypeScript issues**
The build should still succeed even with TypeScript warnings (they're not blocking).

### Site Loads But Features Don't Work?

Check browser console (F12):
- If you see CORS errors → Need to check file upload handling
- If you see 404 errors → Check asset paths

---

## 📊 What Happens During Build

1. Netlify installs dependencies: `npm install`
2. Builds Next.js app: `npm run build`
3. Creates optimized production bundle in `.next` folder
4. Deploys to global CDN
5. Site goes live! ✨

---

## 🎉 Post-Deployment Checklist

- ✅ Test all sections: Home, Analyze, Builder, Best Resume, Interview Prep
- ✅ Test file upload functionality
- ✅ Test PDF generation and download
- ✅ Test on mobile devices
- ✅ Share your live URL!

---

## 🌐 Example Netlify URL

Your site will be available at:
```
https://skill-gap-analyzer.netlify.app
```
(or whatever name you choose)

---

## 💡 Pro Tips

1. **Automatic Deploys**: With Git integration, every push to `main` automatically deploys
2. **Preview Deploys**: Pull requests get preview URLs for testing
3. **Rollback**: Instantly rollback to previous versions if needed
4. **Analytics**: Enable Netlify Analytics for visitor stats

---

## 🆘 Need Help?

- Netlify Docs: https://docs.netlify.com
- Next.js on Netlify: https://docs.netlify.com/integrations/frameworks/next-js/
- Support Forum: https://answers.netlify.com

---

**Ready to deploy?** 🚀 Just follow Option 1 or Option 2 above!
