# Deployment Guide - GitHub Pages

This guide explains how to deploy Haram Clear to GitHub Pages.

## Quick Start

### Step 1: Update Repository Name (if needed)

If your repository name is **NOT** `haram_clear`, update the base path in `vite.config.js`:

```js
base: '/your-actual-repo-name/'
```

### Step 2: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings**
3. Scroll down to **Pages** in the left sidebar
4. Under **Source**, select **GitHub Actions** (NOT "Deploy from a branch")
5. Save the changes

### Step 3: Push to GitHub

1. Commit and push your code:
   ```bash
   git add .
   git commit -m "Setup GitHub Pages deployment"
   git push origin main
   ```

2. The GitHub Actions workflow will automatically:
   - Build your project
   - Deploy it to GitHub Pages
   - Make it available at `https://<username>.github.io/haram_clear/`

### Step 4: Verify Deployment

1. Go to the **Actions** tab in your repository
2. Wait for the workflow to complete (green checkmark)
3. Go to **Settings** → **Pages** to see your site URL
4. Visit the URL to verify everything works

## Manual Workflow Trigger

You can manually trigger the deployment workflow:

1. Go to the **Actions** tab
2. Select **Deploy to GitHub Pages** workflow
3. Click **Run workflow**
4. Select the branch (usually `main`)
5. Click **Run workflow** button

## Troubleshooting

### Build Fails

- Check the Actions tab for error messages
- Ensure all dependencies are in `package.json`
- Verify Node.js version is compatible (18+)

### 404 Errors on GitHub Pages

- Verify the `base` path in `vite.config.js` matches your repository name
- Check that GitHub Pages is enabled in Settings
- Ensure the workflow completed successfully

### Assets Not Loading

- Make sure the `base` path includes the trailing slash: `/haram_clear/`
- Clear browser cache
- Check browser console for errors

## Custom Domain (Optional)

If you want to use a custom domain:

1. Add a `CNAME` file in the `public` folder with your domain name
2. Update DNS settings as per GitHub Pages documentation
3. Update `vite.config.js` base to `/` (root)

## Alternative: Manual Deployment

If you prefer manual deployment:

```bash
# Build the project
npm run build

# Use gh-pages package (install first: npm install -D gh-pages)
npx gh-pages -d dist
```

Then set GitHub Pages source to the `gh-pages` branch.

## Support

For issues or questions, check:
- GitHub Actions logs
- Vite documentation: https://vitejs.dev/guide/static-deploy.html#github-pages
- GitHub Pages documentation: https://docs.github.com/en/pages

