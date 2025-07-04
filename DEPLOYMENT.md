# 🚀 Deploy Stu's Weather to GitHub Pages

## Quick Deployment Steps

### 1. Create GitHub Repository

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Stu's Weather for GitHub Pages"

# Create main branch
git branch -M main

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/stus-weather.git

# Push to GitHub
git push -u origin main
```

### 2. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** section (left sidebar)
4. Under **Source**, select "Deploy from a branch"
5. Choose **main** branch and **/ (root)** folder
6. Click **Save**

### 3. Access Your Site

Your site will be available at:
`https://YOUR_USERNAME.github.io/stus-weather`

⏱️ **Note**: It may take a few minutes for the site to become available.

## Files Included for GitHub Pages

- `index.html` - Main page
- `styles.css` - 1980s neon styling
- `script.js` - Client-side weather app
- `.github/workflows/deploy.yml` - Automatic deployment
- `docs/README.md` - Documentation

## Features

✅ **Client-side only** - No backend server needed  
✅ **CORS-enabled API** - OpenMeteo API works in browsers  
✅ **Australian cities + Chennai** - All your favorite locations  
✅ **Real-time weather** - Live data from OpenMeteo  
✅ **Responsive design** - Works on mobile and desktop  
✅ **1980s aesthetic** - Full neon retro experience  
✅ **Easter eggs** - Konami code support  

## API Details

- **Provider**: OpenMeteo (https://open-meteo.com/)
- **CORS**: ✅ Enabled
- **API Key**: ❌ Not required
- **Rate Limits**: Very generous for personal use
- **Data**: Temperature, weather conditions, wind, precipitation, sunrise/sunset

## Troubleshooting

**Site not loading?**
- Wait 5-10 minutes after enabling Pages
- Check repository settings > Pages
- Ensure files are in root directory

**Weather not loading?**
- Check browser console for errors
- Ensure internet connection
- OpenMeteo API might be temporarily unavailable

**Want to customize?**
- Edit `script.js` to add more cities
- Modify `styles.css` for different themes
- Update `index.html` for layout changes

---

🌴 **Enjoy your retro weather app!** ⚡
