# How to Push to GitHub

Follow these steps to push your Donation Platform project to GitHub.

## Step 1: Install Git (if not installed)

### For Windows:
1. Download Git from: https://git-scm.com/download/win
2. Run the installer and follow the setup wizard
3. Restart your terminal/PowerShell after installation

### Verify installation:
```powershell
git --version
```

## Step 2: Configure Git (First time only)

```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Step 3: Initialize Git Repository

Open PowerShell in your project folder and run:

```powershell
cd "C:\Users\Komali Reddy\OneDrive\Desktop\abcd\abcd"
git init
```

## Step 4: Add All Files

```powershell
git add .
```

## Step 5: Create Initial Commit

```powershell
git commit -m "Initial commit: Donation Platform with frontend and backend"
```

## Step 6: Create GitHub Repository

1. Go to https://github.com
2. Click the "+" icon in the top right
3. Select "New repository"
4. Name it (e.g., "donation-platform")
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

## Step 7: Connect and Push to GitHub

GitHub will show you commands. Use these (replace `YOUR_USERNAME` and `REPO_NAME`):

```powershell
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git push -u origin main
```

## Alternative: Using GitHub Desktop

If you prefer a GUI:

1. Download GitHub Desktop: https://desktop.github.com/
2. Install and sign in with your GitHub account
3. Click "File" → "Add Local Repository"
4. Select your project folder
5. Click "Publish repository" button

## What Gets Pushed

✅ **Included:**
- All source code (src/)
- Configuration files (package.json, vite.config.js, etc.)
- README.md and documentation
- Frontend and backend code

❌ **Excluded (via .gitignore):**
- node_modules/ (dependencies)
- .env files (sensitive data)
- Build outputs (dist/)
- Database files (backend/data/*.json)
- Editor configs

## After Pushing

Your repository will be available at:
`https://github.com/YOUR_USERNAME/REPO_NAME`

## Important Notes

1. **Never commit sensitive data:**
   - .env files
   - Passwords
   - API keys
   - Database files with real data

2. **Backend data folder:**
   - The `backend/data/` folder is excluded
   - Users will need to run the backend to initialize their own database

3. **Dependencies:**
   - Others will need to run `npm install` in both frontend and backend folders

## Quick Commands Reference

```powershell
# Check status
git status

# Add files
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push

# Pull latest changes
git pull
```

