@echo off
cd /d "d:\XoHub_Solutions_New_Website"
echo Staging all changes...
git add .
echo.
echo Committing changes...
git commit -m "Add complete Paid Advertising service page with full navigation integration and proper responsive footer"
echo.
echo Pushing to GitHub...
git push origin main
echo.
echo Done!
pause
