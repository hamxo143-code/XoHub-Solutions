@echo off
cd /d "d:\XoHub_Solutions_New_Website"
echo Staging all changes for AI Integration page...
git add .
echo.
echo Committing changes...
git commit -m "Add complete AI Integration service page with navigation integration"
echo.
echo Pushing to GitHub...
git push origin main
echo.
echo Done!
pause
