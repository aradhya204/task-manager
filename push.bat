@echo off
echo Adding remote repository...
git remote remove origin 2>nul
git remote add origin https://github.com/aradhya204/task-manager.git

echo Renaming branch to main...
git branch -M main

echo Pushing to GitHub...
git push -u origin main

echo Done!
pause
