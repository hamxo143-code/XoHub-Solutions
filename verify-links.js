/** Final verification pass — anchors only, JS controls whitelisted. */
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;
const pages = fs.readdirSync(ROOT).filter(f => f.endsWith('.html') && !f.startsWith('.'));

const idsCache = {};
function idsIn(f) {
    if (!idsCache[f]) {
        const html = fs.readFileSync(path.join(ROOT, f), 'utf8');
        idsCache[f] = new Set([...html.matchAll(/id="([^"]+)"/g)].map(m => m[1]));
    }
    return idsCache[f];
}
function fileExists(f) { return fs.existsSync(path.join(ROOT, f)); }

let badInternal = 0, badAnchor = 0, waCount = 0, badWa = 0, jsControls = 0, anchors = 0;
for (const p of pages) {
    const html = fs.readFileSync(path.join(ROOT, p), 'utf8');
    for (const m of html.matchAll(/<a\s[^>]*href="([^"]*)"[^>]*>/g)) {
        anchors++;
        const href = m[1]; const tag = m[0];
        const cls = ((tag.match(/class="([^"]*)"/) || [])[1] || '').toLowerCase();
        const isControl = cls.includes('toggle') || /onclick=/.test(tag);
        if (href.startsWith('http')) {
            if (href.startsWith('https://wa.me/')) {
                waCount++;
                if (!href.startsWith('https://wa.me/923477300226')) { console.log(`BAD WA ${p}: ${href}`); badWa++; }
                if (href.includes(' ')) { console.log(`UNENCODED WA ${p}: ${href}`); badWa++; }
            }
            continue;
        }
        if (href === '#' || href === '') { if (isControl) jsControls++; else { console.log(`BROKEN # ${p}`); badInternal++; } continue; }
        if (href.startsWith('#')) {
            const id = href.slice(1);
            if (id && !idsIn(p).has(id)) { console.log(`BAD ANCHOR ${p}: ${href}`); badAnchor++; }
            continue;
        }
        const clean = href.split('#')[0].split('?')[0].replace(/^\.\//, '').replace(/^\//, '');
        if (clean && !fileExists(clean)) { console.log(`BAD INTERNAL ${p}: ${href}`); badInternal++; continue; }
        const hash = href.split('#')[1];
        if (clean && hash && !idsIn(clean).has(hash)) { console.log(`MISSING ANCHOR ${p}: ${href}`); badAnchor++; }
    }
}
console.log(`\nPages: ${pages.length} | anchors: ${anchors} | JS-control # anchors: ${jsControls}`);
console.log(`Bad internal: ${badInternal} | bad anchors: ${badAnchor} | WA links: ${waCount} | bad WA: ${badWa}`);
