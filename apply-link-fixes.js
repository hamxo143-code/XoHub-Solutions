/**
 * Website-wide link & CTA fixer.
 * Rules:
 *  - Leaves legitimate JS controls alone (dropdown toggles, onclick handlers).
 *  - Only rewrites href="#" and href="" anchors.
 *  - Maps destinations to REAL existing pages / the verified WhatsApp number.
 *  - Adds target/rel to WhatsApp links.
 */
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;

const WA = 'https://wa.me/923477300226';
const WA_START = WA + '?text=I%20want%20to%20start%20my%20web%20development%20project';
const WA_PROPOSAL = WA + '?text=I%20want%20to%20request%20a%20proposal';
const WA_CONSULT = WA + '?text=I%20want%20to%20book%20a%20consultation';

const PAGES = [
    'index.html','about.html','services.html','web-development.html','portfolio.html',
    'contact.html','blog.html','careers.html','Case_Studies.html','our-brand.html',
    'documentation.html','sitemap.html','404.html','privacy-policy.html',
    'terms-conditions.html','cookie-policy.html','signin.html','register-super-admin.html'
];

// Link-text map (applies to href="#" / href="" anchors whose text is on the same line)
const TEXT_MAP = [
    ['Privacy Policy', 'privacy-policy.html'],
    ['Terms & Conditions', 'terms-conditions.html'],
    ['Cookie Policy', 'cookie-policy.html'],
    ['Business Management System', 'services.html'],
    ['Healthcare Management Portal', 'services.html'],
    ['Real Estate Platform', 'services.html'],
    ['E-Commerce Platform', 'services.html'],
    ['CRM & Sales Dashboard', 'services.html'],
    ['CRM Platform', 'services.html'],
    ['AI Business Assistant', 'services.html'],
    ['Case Studies', 'Case_Studies.html'],
    ['Documentation', 'documentation.html'],
    ['Support Center', 'contact.html'],
    ['Privacy', 'privacy-policy.html'],
    ['Terms', 'terms-conditions.html'],
    ['Cookies', 'cookie-policy.html'],
    ['Sitemap', 'sitemap.html'],
    ['Blog', 'blog.html'],
    ['Portfolio', 'portfolio.html'],
    ['Contact Us', 'contact.html'],
    ['About Us', 'about.html'],
    ['Web Development', 'web-development.html'],
    ['Our Brand', 'our-brand.html'],
    ['Careers', 'careers.html'],
    ['Services', 'services.html'],
    ['Home', 'index.html'],
];

// Card/content link class rules — checked first (substring match on class attr)
const CARD_RULES = [
    ['service-card__link', 'services.html'],
    ['product-card__link', 'services.html'],
    ['industry-card__link', 'web-development.html'],
    ['industry-card__btn', 'web-development.html'],
    ['ind-card-link', 'web-development.html'],
    ['portfolio-card__link', 'Case_Studies.html'],
    ['project-link', 'portfolio.html'],
    ['featured-view-all', 'portfolio.html'],
    ['advantage-card__btn', 'web-development.html'],
    ['model-card__btn', 'services.html'],
    ['category-card__btn', 'services.html'],
    ['service-btn--learn', 'web-development.html'],
    ['service-btn--quote', 'WA_PROPOSAL'],
    ['cta-card__button', 'contact.html'],
    ['cta-link', 'contact.html'],
    ['mini-article__link', 'blog.html'],
    ['feed-card__link', 'blog.html'],
    ['collection-card__link', 'blog.html'],
    ['carousel-card__link', 'blog.html'],
    ['author-card__link', 'blog.html'],
    ['guide-card__link', 'documentation.html'],
    ['resource-item', 'documentation.html'],
    ['tree-link', 'documentation.html'],
    ['sdk-example__link', 'documentation.html'],
    ['resource-card', 'documentation.html'],
    ['timeline-item__link', 'documentation.html'],
    ['sdk-btn', 'documentation.html'],
    ['quick-action-btn', 'contact.html'],
    ['social-link', 'contact.html'],
];

// Class-token rules for btn CTAs — ordered, first substring match wins
const BTN_RULES = [
    // WhatsApp intents first
    [['quote','proposal'], 'WA_PROPOSAL'],
    [['start','project','getstarted','get-started'], 'WA_START'],
    [['consult','schedule','discovery','strategy','expert','architect','appointment','discuss'], 'WA_CONSULT'],
    // Page-content intents
    [['faq'], 'contact.html'],
    [['search'], 'sitemap.html'],
    [['home','error','recovery'], 'index.html'],
    [['privacy','policy','security'], 'privacy-policy.html'],
    [['terms','conditions','agreement','liability'], 'terms-conditions.html'],
    [['cookie','pref','manage','thirdparty'], 'cookie-policy.html'],
    [['sitemap','pages'], 'sitemap.html'],
    [['brand','legacy','commitment','recognition'], 'our-brand.html'],
    [['team','about','story'], 'about.html'],
    [['career','apply','jobs'], 'careers.html'],
    [['docs','doc','api','sdk','guide','download','explorer','example','resource'], 'documentation.html'],
    [['blog','trending','author','collection','path','article'], 'blog.html'],
    [['portfolio'], 'portfolio.html'],
    [['showcase','case','success'], 'Case_Studies.html'],
    [['stories'], 'contact.html'],
    [['ind-btn'], 'services.html'],
    [['industry'], 'web-development.html'],
    [['service','stack','tech','learn','explore','choose','model','view','visit','banner'], 'services.html'],
    [['contact','chat','support','sales','assist','community','help','question','form','collect','use','sharing','rights','updates'], 'contact.html'],
];

// Per-page fallback for btn anchors that matched nothing above
const PAGE_FALLBACK = {
    'blog.html': 'blog.html',
    'documentation.html': 'documentation.html',
    'privacy-policy.html': 'contact.html',
    'terms-conditions.html': 'contact.html',
    'cookie-policy.html': 'contact.html',
};
const DEFAULT_FALLBACK = 'contact.html';

// Per-page primary/secondary pair handling: secondary pairs with a contact action
const SECONDARY_DEST = 'contact.html';
const PRIMARY_FALLBACK = {
    'blog.html': 'blog.html',
    'documentation.html': 'documentation.html',
};

function classAttr(line) {
    const m = line.match(/class="([^"]*)"/i);
    return m ? m[1] : '';
}

function resolveDest(file, line) {
    const cls = classAttr(line).toLowerCase();

    // Never touch JS controls
    if (cls.includes('dropdowntoggle')) return null;
    if (/onclick=/i.test(line)) return null;

    // Footer logo empty href
    if (cls.includes('footer__logo')) return 'index.html';

    // Card/content link classes first
    for (const [needle, dest] of CARD_RULES) if (cls.includes(needle)) return dest;

    // Text-based footer/nav/product links
    for (const [text, dest] of TEXT_MAP) {
        if (line.includes('>' + text + '</a>')) return dest;
    }

    // Blog page path buttons before WA-start hijack
    if (file === 'blog.html' && cls.includes('path')) return 'blog.html';

    // Btn token rules
    for (const [tokens, dest] of BTN_RULES) {
        for (const t of tokens) if (cls.includes(t)) return dest;
    }

    // Primary/secondary pairing
    if (cls.includes('secondary')) return SECONDARY_DEST;
    if (cls.includes('primary')) return PRIMARY_FALLBACK[file] || 'services.html';

    return PAGE_FALLBACK[file] || DEFAULT_FALLBACK;
}

let stats = {};
for (const file of PAGES) {
    const full = path.join(ROOT, file);
    if (!fs.existsSync(full)) continue;
    const lines = fs.readFileSync(full, 'utf8').split(/\r?\n/);
    let fixed = 0, skipped = 0;
    const out = lines.map(line => {
        if (!line.includes('href="#"') && !line.includes('href=""')) return line;

        const dest = resolveDest(file, line);
        if (!dest) { skipped++; return line; }

        const isWA = dest.startsWith('https://wa.me');
        const replacement = isWA
            ? `href="${dest}" target="_blank" rel="noopener noreferrer"`
            : `href="${dest}"`;

        let newline = line;
        if (newline.includes('href="#"')) newline = newline.replace('href="#"', replacement);
        if (newline.includes('href=""')) newline = newline.replace('href=""', dest === 'index.html' && newline.includes('footer__logo') ? 'href="index.html"' : `href="${dest}"`);
        if (newline !== line) fixed++;
        return newline;
    });
    fs.writeFileSync(full, out.join('\r\n'), 'utf8');
    stats[file] = { fixed, skipped };
}

console.log('=== Replacement stats ===');
let total = 0;
for (const [f, s] of Object.entries(stats)) {
    console.log(`${f}: fixed=${s.fixed} skipped=${s.skipped}`);
    total += s.fixed;
}
console.log(`TOTAL anchors fixed: ${total}`);
