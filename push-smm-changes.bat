@echo off
echo ============================================
echo Pushing Social Media Marketing Page Changes
echo ============================================
echo.

cd /d "d:\XoHub_Solutions_New_Website"

echo Checking git status...
git status --short
echo.

echo Adding new Social Media Marketing files...
git add social-media-marketing.html
git add assets/css/social-media-marketing-page.css
echo.

echo Adding updated navigation files...
git add index.html
git add about.html
git add services.html
git add blog.html
git add contact.html
git add seo-aeo-geo.html
git add desktop-app-development.html
git add web-development.html
git add wordpress-solutions.html
git add shopify-development.html
git add ecommerce-solutions.html
git add app-development.html
echo.

echo Creating commit...
git commit -m "Add Social Media Marketing service page with full navigation integration

- Create social-media-marketing.html (2,500+ words, 14 sections)
- Create assets/css/social-media-marketing-page.css (1,460+ lines)
- Update navigation menus across 13 HTML files
- Change 'SEO & AEO' to 'SEO, AEO & GEO' in all navigations
- Add 'Social Media Marketing' link to social-media-marketing.html
- Fix footer structure in social-media-marketing.html
- Add proper three-column bottom footer layout
- Update copyright year to 2026
- Sections: Hero, Services, Platforms, Content Creation, Management, Paid Campaigns, Industries, Process, Organic vs Paid, Tools, Portfolio, Pricing, FAQ, Final CTA
- Responsive design with 4 breakpoints
- Accessible FAQ accordion
- 3 JSON-LD schemas (Organization, Service, BreadcrumbList)
- SEO metadata and Open Graph tags complete"
echo.

echo Pushing to GitHub...
git push origin main
echo.

echo ============================================
echo Done! Changes pushed successfully.
echo ============================================
pause
