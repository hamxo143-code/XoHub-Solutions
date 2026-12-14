const fs = require('fs');
const pages = fs.readdirSync('.').filter(f => f.endsWith('.html') && !f.startsWith('.'));
const bad = new Set(), frags = new Set(), hashClasses = new Set();
for (const p of pages) {
    const h = fs.readFileSync(p, 'utf8');
    for (const m of h.matchAll(/<a\s[^>]*href="([^"]*)"[^>]*>/g)) {
        const href = m[1]; const tag = m[0];
        const cls = (tag.match(/class="([^"]*)"/) || [])[1] || '';
        const onclick = /onclick=/.test(tag);
        if (href.startsWith('#') && href.length > 1) frags.add(href);
        if (href === '#' && !cls.toLowerCase().includes('toggle') && !onclick) hashClasses.add(p + ' :: ' + cls);
        if (!href.startsWith('#') && !href.startsWith('http') && !href.startsWith('mailto:') && !href.startsWith('tel:') && href !== '') {
            const clean = href.split('#')[0].split('?')[0].replace(/^\.\//, '');
            if (clean && !fs.existsSync(clean)) bad.add(href);
        }
    }
}
console.log('BAD INTERNAL TARGETS:');
[...bad].forEach(x => console.log(' ' + x));
console.log('BARE FRAGMENTS:');
[...frags].forEach(x => console.log(' ' + x));
console.log('NON-TOGGLE HASH ANCHORS:');
[...hashClasses].slice(0, 40).forEach(x => console.log(' ' + x));
