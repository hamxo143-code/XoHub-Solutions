@echo off
cd /d "d:\XoHub_Solutions_New_Website"
git add seo-aeo-geo.html
git add assets\css\seo-aeo-geo-page.css
git commit -m "Fix SEO, AEO & GEO page UI and navigation issues - Update navigation labels from 'SEO & AEO' to 'SEO, AEO & GEO' - Reduce main heading font size for balanced appearance - Add breadcrumb top spacing (32px) - Fix FAQ accordion expand/collapse functionality - Replace footer with correct responsive structure - Maintain design system and responsive behavior"
git push
git log -1 --oneline
echo.
echo Push complete!
pause
