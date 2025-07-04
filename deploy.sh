#!/bin/bash

# 🚀 Stu's Weather - GitHub Pages Deployment Script
# Run this script to deploy your weather app to GitHub Pages

echo "🌴 Deploying Stu's Weather to GitHub Pages 🌴"
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "🔧 Initializing git repository..."
    git init
    echo "✅ Git initialized"
else
    echo "✅ Git repository already exists"
fi

# Add all files
echo "📦 Adding files to git..."
git add .

# Commit
echo "💾 Committing changes..."
git commit -m "Deploy Stu's Weather to GitHub Pages - Australian cities + Chennai with 80s theme"

# Create main branch
echo "🌿 Setting up main branch..."
git branch -M main

# Instructions for user
echo ""
echo "🎯 NEXT STEPS - You need to do these manually:"
echo ""
echo "1. Create a new repository on GitHub:"
echo "   - Go to https://github.com/new"
echo "   - Repository name: stus-weather"
echo "   - Keep it public for GitHub Pages"
echo "   - Don't initialize with README (we have our own files)"
echo ""
echo "2. Add the remote and push (replace YOUR_USERNAME):"
echo "   git remote add origin https://github.com/YOUR_USERNAME/stus-weather.git"
echo "   git push -u origin main"
echo ""
echo "3. Enable GitHub Pages:"
echo "   - Go to repository Settings > Pages"
echo "   - Source: Deploy from a branch"
echo "   - Branch: main, folder: / (root)"
echo "   - Click Save"
echo ""
echo "4. Your site will be available at:"
echo "   https://YOUR_USERNAME.github.io/stus-weather"
echo ""
echo "🌟 Files ready for deployment:"
echo "   ✅ index.html (main app)"
echo "   ✅ styles.css (80s neon theme)"
echo "   ✅ script.js (weather functionality)"
echo "   ✅ .github/workflows/deploy.yml (auto-deployment)"
echo ""
echo "⚡ The app includes:"
echo "   • Real weather data from OpenMeteo API"
echo "   • Australian cities + Chennai"
echo "   • 1980s retro neon design"
echo "   • Mobile responsive"
echo "   • Easter eggs (try Konami code!)"
echo ""
echo "🚀 Ready to deploy! Follow the steps above."
