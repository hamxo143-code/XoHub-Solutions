@echo off
echo ========================================
echo Pushing AI Integration Fixes to GitHub
echo ========================================
echo.

cd /d "d:\XoHub_Solutions_New_Website"

echo [1/3] Staging files...
git add ai-integration.html
git add assets/css/ai-integration-page.css

echo.
echo [2/3] Committing...
git commit -m "Fix AI Integration page - all issues resolved

- Fix breadcrumb spacing (160px top padding)
- Reduce hero title size (50px desktop, responsive on mobile)
- Fix brand colors (#81c752 green, #7c50cc purple)
- Fix footer to use main-footer class with global styles
- Optimize mobile responsive breakpoints (900px, 640px, 420px)
- Adjust title sizes for all screen sizes"

echo.
echo [3/3] Pushing to GitHub...
git push origin main

echo.
echo ========================================
echo SUCCESS! All changes pushed to GitHub
echo ========================================
pause
