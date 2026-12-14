const fs = require('fs');
const pages = fs.readdirSync('.').filter(f => f.endsWith('.html') && !f.startsWith('.'));
const MEGA = ['#ai-chatbots','#business-automation','#workflow-templates','#ai-integration-tools',
    '#website-templates','#ui-kits','#landing-pages','#design-resources','#seo-toolkit',
    '#marketing-resources','#analytics-tools','#content-planning','#courses','#workshops',
    '#internship-programs','#certifications','#saas-products','#ai-tools','#crm-platform','#beta-access'];
let mega = 0, cf = 0;
for (const p of pages) {
    let h = fs.readFileSync(p, 'utf8');
    for (const frag of MEGA) {
        const needle = `href="${frag}"`;
        if (h.includes(needle)) {
            mega += h.split(needle).length - 1;
            h = h.split(needle).join('href="services.html"');
        }
    }
    const cfNeedle = 'href="contact.html#contact-form"';
    if (h.includes(cfNeedle)) {
        cf += h.split(cfNeedle).length - 1;
        h = h.split(cfNeedle).join('href="contact.html"');
    }
    fs.writeFileSync(p, h, 'utf8');
}
console.log(`Mega-menu fragments -> services.html: ${mega}`);
console.log(`contact-form fragments dropped: ${cf}`);
