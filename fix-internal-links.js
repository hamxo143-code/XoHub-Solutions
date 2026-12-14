/** Second pass: fix literal WA tokens, dead product/faq pages, and dead fragments. */
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;

const WA = 'https://wa.me/923477300226';
const WA_MAP = {
    'WA_START':  WA + '?text=I%20want%20to%20start%20my%20web%20development%20project',
    'WA_PROPOSAL': WA + '?text=I%20want%20to%20request%20a%20proposal',
    'WA_CONSULT': WA + '?text=I%20want%20to%20book%20a%20consultation',
};
const FILE_REMAP = {
    'products.html': 'services.html',
    'faqs.html': 'contact.html',
    'support-center.html': 'contact.html',
    'help-center.html': 'contact.html',
};

const idsCache = {};
function idsIn(f) {
    if (!idsCache[f]) {
        const html = fs.readFileSync(path.join(ROOT, f), 'utf8');
        idsCache[f] = new Set([...html.matchAll(/id="([^"]+)"/g)].map(m => m[1]));
    }
    return idsCache[f];
}
function fileExists(f) { return fs.existsSync(path.join(ROOT, f)); }

const pages = fs.readdirSync(ROOT).filter(f => f.endsWith('.html') && !f.startsWith('.'));
let waFixed = 0, fileRemap = 0, fragDropped = 0;

for (const p of pages) {
    const full = path.join(ROOT, p);
    let html = fs.readFileSync(full, 'utf8');

    // 1. Literal WA token hrefs -> full URL with target/rel
    for (const [tok, url] of Object.entries(WA_MAP)) {
        const bad = `href="${tok}"`;
        if (html.includes(bad)) {
            const count = html.split(bad).length - 1;
            html = html.split(bad).join(`href="${url}" target="_blank" rel="noopener noreferrer"`);
            waFixed += count;
        }
    }

    // 2. Dead-file remaps (with or without fragment)
    html = html.replace(/href="(products\.html|faqs\.html|support-center\.html|help-center\.html)(#[^"]*)?"/g, (m, f) => {
        fileRemap++;
        return `href="${FILE_REMAP[f]}"`;
    });

    // 3. Dead fragments on existing files -> drop fragment
    html = html.replace(/href="([a-zA-Z0-9_\-]+\.html)#([^"]+)"/g, (m, file, frag) => {
        if (!fileExists(file)) return m; // unknown file left as-is
        if (idsIn(file).has(frag)) return m;
        fragDropped++;
        return `href="${file}"`;
    });

    fs.writeFileSync(full, html, 'utf8');
}

console.log(`WA token hrefs fixed: ${waFixed}`);
console.log(`Dead-file hrefs remapped: ${fileRemap}`);
console.log(`Dead fragments dropped: ${fragDropped}`);
