# Stu's Weather

A retro 1980s Miami Vice-themed weather application featuring Australian cities and Chennai.

## GitHub Pages Deployment

This is the client-side version optimized for GitHub Pages deployment.

## Features

- **Retro 1980s Design**: Neon colors, grid backgrounds, and Miami Vice aesthetics
- **Real-time Weather Data**: Powered by OpenMeteo API (CORS-enabled)
- **Australian Cities + Chennai**: Sydney, Melbourne, Brisbane, Perth, Adelaide, Canberra, Darwin, Hobart, Gold Coast, Newcastle, Wollongong, and Chennai
- **Comprehensive Weather Info**: Current temperature, min/max, precipitation, wind speed, sunrise/sunset
- **Responsive Design**: Works on desktop and mobile devices
- **Fun Easter Eggs**: Try the Konami code! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA

## Live Demo

Visit: [https://your-username.github.io/stus-weather](https://your-username.github.io/stus-weather)

## Deployment Instructions

1. **Create a new GitHub repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/stus-weather.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**:
   - Go to your repository settings
   - Scroll to "Pages" section
   - Set source to "Deploy from a branch"
   - Select "main" branch and "/ (root)" folder
   - Click Save

3. **Your site will be available at**:
   `https://YOUR_USERNAME.github.io/stus-weather`

## Local Development

Simply open `index.html` in your browser or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using Live Server (VS Code extension)
# Right-click index.html -> Open with Live Server
```

## API

Uses the OpenMeteo API which is CORS-enabled and doesn't require API keys.

## Browser Compatibility

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

---

*Stay cool and keep it neon! 🌴⚡*
