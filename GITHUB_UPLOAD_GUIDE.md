# Git Setup & GitHub Upload Guide for QuickGPT

## 📋 Prerequisites

- Git installed on your computer ([Download](https://git-scm.com/))
- GitHub account ([Create one](https://github.com/signup))
- Project ready (you have all the code)

---

## 🚀 Step-by-Step Guide

### Step 1: Create `.gitignore` File

This file tells Git which files NOT to upload (node_modules, env files, etc.)

```
# Dependencies
node_modules/
/node_modules
/.pnp
.pnp.js

# Testing
/coverage

# Production
/build
/dist

# Misc
.DS_Store
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

npm-debug.log*
yarn-debug.log*
yarn-error.log*

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
Thumbs.db

# Build files
client/dist/
server/dist/
```

**Save as:** `.gitignore` in the root directory

---

### Step 2: Initialize Git Repository Locally

Open PowerShell/Terminal in the project root:

```bash
# Navigate to project root
cd c:\Users\lenovo\OneDrive\Desktop\quickgpt-main-github\quickgpt-main

# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: QuickGPT landing page and authentication system"
```

---

### Step 3: Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click **"+"** icon (top right) → **"New repository"**
3. Fill in details:
   - **Repository name:** `quickgpt`
   - **Description:** `A modern full-stack AI chat application with stunning landing page`
   - **Public:** ✅ (Select this)
   - **Initialize with README:** ❌ (Skip - we have one)
4. Click **"Create repository"**

---

### Step 4: Connect Local Repository to GitHub

After creating the repo, GitHub shows commands. Copy and run:

```bash
# Add remote origin (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/quickgpt.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

**Example (with actual username):**
```bash
git remote add origin https://github.com/shaktipratapsr-cpu/quickgpt.git
git branch -M main
git push -u origin main
```

---

### Step 5: Verify on GitHub

1. Go to your repository: `https://github.com/YOUR_USERNAME/quickgpt`
2. Verify:
   - ✅ Files uploaded
   - ✅ README displayed
   - ✅ Public repository
   - ✅ All commits shown

---

## 🎯 Complete Commands (Copy-Paste Ready)

### For Windows PowerShell:

```powershell
# Navigate to project
cd "C:\Users\lenovo\OneDrive\Desktop\quickgpt-main-github\quickgpt-main"

# Initialize git
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit: QuickGPT - Full stack AI chat application with landing page"

# Add remote (REPLACE shaktipratapsr-cpu with YOUR GitHub username if different)
git remote add origin https://github.com/shaktipratapsr-cpu/quickgpt.git

# Rename to main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## ✅ What Gets Uploaded?

### ✅ Will Upload:
- `client/` - React frontend code
- `server/` - Node.js backend code
- `README.md` - Project documentation
- `start.bat` / `start.sh` - Startup scripts
- `.gitignore` - Git exclusion rules
- All component files
- Package.json files
- Configuration files

### ❌ Will NOT Upload (in .gitignore):
- `node_modules/` - Dependencies (huge!)
- `.env` files - Secrets and API keys
- `.DS_Store` - macOS files
- `dist/` - Build files
- `*.log` - Log files

---

## 🔐 Important: Protect Your Secrets!

**NEVER upload:**
- `.env` files with API keys
- Passwords or tokens
- Private credentials

These are already in `.gitignore` but double-check!

---

## 📊 Public Dashboard Features

Once uploaded, your GitHub repo will show:

✅ **Profile visibility:**
- Your avatar
- Repository stars
- Contribution graph
- Project description
- Tech stack badges

✅ **Visitor features:**
- Clone/download code
- View file structure
- Read documentation
- See commit history
- Check issue tracker

✅ **Collaboration features:**
- Fork button
- Star button
- Watch button
- Issues & Discussions
- Pull requests

---

## 🔄 Future Updates

After initial upload, update with:

```bash
# Make changes locally
# Then:

git add .
git commit -m "Describe your changes here"
git push origin main
```

---

## 🆘 Troubleshooting

### "fatal: not a git repository"
```bash
# Make sure you're in the right directory
cd C:\Users\lenovo\OneDrive\Desktop\quickgpt-main-github\quickgpt-main
git init
```

### "Permission denied (publickey)"
```bash
# Add SSH key to GitHub (or use HTTPS instead)
# https://docs.github.com/en/authentication/connecting-to-github-with-ssh
```

### "Please tell me who you are"
```bash
git config --global user.name "Shakti Pratap Singh"
git config --global user.email "Shaktipratapsr@gmail.com"
```

### "branch already exists"
```bash
git branch -D main  # Delete existing
git branch -M main  # Rename current
```

---

## 📱 Share Your Repository

Once uploaded, share with:

```
🔗 GitHub: https://github.com/shaktipratapsr-cpu/quickgpt
```

Or add to your portfolio:
- LinkedIn
- Resume
- Portfolio website
- Twitter/X

---

## 🌟 README Badges (Optional)

Add to your README to showcase:

```markdown
![GitHub stars](https://img.shields.io/github/stars/shaktipratapsr-cpu/quickgpt)
![GitHub forks](https://img.shields.io/github/forks/shaktipratapsr-cpu/quickgpt)
![GitHub issues](https://img.shields.io/github/issues/shaktipratapsr-cpu/quickgpt)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Status: Active](https://img.shields.io/badge/Status-Active-brightgreen)
```

---

## ✨ All Set!

Your QuickGPT project is now:
- ✅ On GitHub
- ✅ Public & discoverable
- ✅ Ready for portfolio
- ✅ Open for contributions
- ✅ Visible to recruiters

---

## 📞 Need Help?

- GitHub Docs: https://docs.github.com
- Git Cheatsheet: https://git-scm.com/docs
- Contact: Shaktipratapsr@gmail.com

---

**Happy coding! 🚀**

Last Updated: January 30, 2026
