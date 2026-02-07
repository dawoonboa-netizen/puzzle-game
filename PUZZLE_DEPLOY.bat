@echo off
echo ==============================================
echo [T1 Oner Puzzle] Deployment Sequence Initiated
echo ==============================================

:: 1. Move to Project Directory
cd /d "C:\Users\dawoo\.gemini\antigravity\scratch\puzzle-game"

:: 2. Configure Git Identity (Reuse from Timer)
git config user.email "dawoonboa-netizen@users.noreply.github.com"
git config user.name "dawoonboa-netizen"

:: 3. Initialize and Commit
git init
git remote remove origin
git remote add origin https://github.com/dawoonboa-netizen/puzzle-game.git
git add .
git commit -m "T1 Oner Puzzle Launch"

:: 4. Push to GitHub
echo Pushing to GitHub...
git branch -M main
git push -u origin main --force

:: 5. Deploy to gh-pages
echo Deploying to GitHub Pages...
call npm run build
call npm run deploy

echo ==============================================
echo [SUCCESS] Puzzle Game Deployed!
echo Visit: https://dawoonboa-netizen.github.io/puzzle-game
echo ==============================================
pause
