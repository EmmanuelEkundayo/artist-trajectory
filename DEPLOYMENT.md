# Deployment Guide for Artist Trajectory

## Option 1: Deploy to Vercel (Recommended - Free & Fast)

### Prerequisites
- GitHub account
- Vercel account (sign up at vercel.com with GitHub)

### Steps:

1. **Initialize Git Repository**
   ```bash
   cd artist-trajectory
   git init
   git add .
   git commit -m "Initial commit: Artist Trajectory website"
   ```

2. **Create GitHub Repository**
   - Go to github.com/new
   - Name: `artist-trajectory`
   - Description: "Data-driven predictions of artist streaming trajectories"
   - Make it Public
   - Don't initialize with README (we already have one)
   - Click "Create repository"

3. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/artist-trajectory.git
   git branch -M main
   git push -u origin main
   ```

4. **Deploy to Vercel**
   - Go to vercel.com/new
   - Click "Import Git Repository"
   - Select your `artist-trajectory` repository
   - Framework Preset: Other
   - Root Directory: ./
   - Build Command: (leave empty)
   - Output Directory: ./
   - Click "Deploy"

5. **Done!** 🎉
   - Your site will be live at: `artist-trajectory.vercel.app`
   - You can add a custom domain in Vercel settings

---

## Option 2: Deploy to Netlify (Alternative - Also Free)

### Steps:

1. **Initialize Git Repository** (same as above)

2. **Push to GitHub** (same as above)

3. **Deploy to Netlify**
   - Go to app.netlify.com
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and select your repository
   - Build settings:
     - Build command: (leave empty)
     - Publish directory: ./
   - Click "Deploy site"

4. **Done!** 🎉
   - Your site will be live at: `random-name.netlify.app`
   - You can customize the subdomain or add a custom domain

---

## Option 3: Deploy to GitHub Pages

### Steps:

1. **Initialize Git Repository** (same as above)

2. **Push to GitHub** (same as above)

3. **Enable GitHub Pages**
   - Go to your repository settings
   - Scroll to "Pages" section
   - Source: Deploy from a branch
   - Branch: main, folder: / (root)
   - Click "Save"

4. **Done!** 🎉
   - Your site will be live at: `YOUR_USERNAME.github.io/artist-trajectory`
   - May take a few minutes to deploy

---

## Custom Domain Setup (Optional)

### For Vercel:
1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Update your DNS records as instructed

### For Netlify:
1. Go to "Domain settings"
2. Click "Add custom domain"
3. Follow DNS configuration instructions

---

## Updating Your Site

After making changes:
```bash
git add .
git commit -m "Description of changes"
git push
```

Vercel/Netlify will automatically redeploy!

---

## Troubleshooting

**Issue**: Site not loading
- Check that index.html is in the root directory
- Verify all file paths are relative (no absolute paths)

**Issue**: Styles not loading
- Check that styles.css and app.js are in the same directory as index.html
- Verify file names match exactly (case-sensitive)

**Issue**: Data not showing
- Check browser console for JavaScript errors
- Verify app.js is loading correctly

---

## Performance Tips

- Your site is already optimized (static files only)
- Consider adding a favicon.ico
- Enable HTTPS (automatic on Vercel/Netlify)
- Use Vercel Analytics for visitor tracking (optional)

---

**Need help?** Contact Emmanuel Ekundayo or check the platform documentation.
