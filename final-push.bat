@echo off
cd /d "d:\XoHub_Solutions_New_Website"
echo.
echo ==================================================
echo FINAL PUSH: Mobile Menu Fixes + Documentation
echo ==================================================
echo.
git add .
git commit -m "Final mobile menu fixes: index.html, about.html + documentation"
git push origin main
echo.
echo ==================================================
echo Push complete! Checking status...
echo ==================================================
git log --oneline -3
echo.
git branch -vv
pause
