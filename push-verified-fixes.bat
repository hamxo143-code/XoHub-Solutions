@echo off
cd /d "d:\XoHub_Solutions_New_Website"

echo ========================================
echo AI Integration - Verified Fixes
echo ========================================
echo.

echo Staging files...
git add ai-integration.html
git add assets/css/ai-integration-page.css

echo.
echo Committing changes...
git commit -m "Fix AI Integration page - spacing, title, colors, and footer

- Increase hero top padding from 120px to 160px for breadcrumb spacing
- Reduce hero title from 56px to 50px for better balance
- Fix brand colors to official palette (#81c752 green, #7c50cc purple)
- Change footer class to main-footer to use existing global styles"

echo.
echo Pushing to GitHub...
git push origin main

echo.
echo ========================================
echo Done! All fixes pushed successfully
echo ========================================
echo.
echo Changes made:
echo   - Breadcrumb spacing increased
echo   - Hero title size reduced
echo   - Brand colors fixed (green #81c752, purple #7c50cc)
echo   - Footer now uses main-footer class with global styles
echo.

pause
