// Static site generator for Garage Reboot. `npm run build` writes dist/.
// Every page is real HTML at its own URL with its own title, canonical and content,
// so Google can index each one (the old SPA served the home page's HTML everywhere).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { SITE_URL, BIZ, PRICES, CALGARY_DUMP, SERVICES, GUIDES, TOWNS, FAR_AREAS } from './data.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(ROOT, '..');
const OUT = path.join(REPO, 'dist');
const W3F_KEY = process.env.WEB3FORMS_KEY || process.env.VITE_WEB3FORMS_KEY || '';
const BUILD_DATE = new Date().toISOString().slice(0, 10);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const tel = `tel:${BIZ.phoneE164}`;
const sms = `sms:${BIZ.phoneE164}?&body=${encodeURIComponent(BIZ.smsBody)}`;
const url = (p) => `${SITE_URL}${p === '/' ? '/' : p}`;
const bySlug = Object.fromEntries([...SERVICES, ...GUIDES].map((s) => [s.slug, s]));
const townBySlug = Object.fromEntries(TOWNS.map((t) => [t.slug, t]));

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'img'), { recursive: true });

// ---------- images ----------
const SRC_IMG = {
  'garage-before': 'images/hero/before.webp',
  'garage-after': 'images/hero/after.webp',
  'garage-haul': 'images/team/garage-haul.webp',
  'indoor-cleanout': 'images/team/indoor-cleanout.webp',
  'truck-load': 'images/team/truck-load.webp',
};
const WIDTHS = [480, 960, 1400];
for (const [name, rel] of Object.entries(SRC_IMG)) {
  for (const w of WIDTHS) {
    await sharp(path.join(REPO, rel)).resize({ width: w, withoutEnlargement: true }).webp({ quality: 72 }).toFile(path.join(OUT, 'img', `${name}-${w}.webp`));
  }
}
await sharp(path.join(REPO, 'images/logo.png')).resize(160).png().toFile(path.join(OUT, 'img', 'logo-160.png'));
await sharp(path.join(REPO, 'images/logo.png')).resize(512).png().toFile(path.join(OUT, 'img', 'logo-512.png'));
await sharp(path.join(REPO, 'images/hero/after.webp')).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 78 }).toFile(path.join(OUT, 'og.jpg'));
for (const f of ['favicon.ico', 'favicon.png', 'favicon.svg']) fs.copyFileSync(path.join(REPO, 'public', f), path.join(OUT, f));

const picture = (name, alt, { sizes = '(min-width: 900px) 50vw, 100vw', eager = false, cls = '' } = {}) =>
  `<img class="${cls}" src="/img/${name}-960.webp" srcset="${WIDTHS.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ')}" sizes="${sizes}" width="1400" height="933" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

// ---------- icons ----------
const ICON = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.57 3.6a1 1 0 0 1-.25 1z"/></svg>',
  chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2zm3 5v2h2V9zm4 0v2h2V9zm4 0v2h2V9z"/></svg>',
  form: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h10l4 4v14H5zm9 1.5V8h3.5zM8 12h8v1.6H8zm0 3.5h8v1.6H8zM8 8.5h4v1.6H8z"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6L20.1 8.4 18.7 7z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 5l7 7-7 7-1.4-1.4 4.6-4.6H4v-2h12.2l-4.6-4.6z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 1 7 7c0 5.2-7 13-7 13S5 14.2 5 9a7 7 0 0 1 7-7zm0 4.5A2.5 2.5 0 1 0 12 11.5 2.5 2.5 0 0 0 12 6.5z"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>',
  power: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8"/><path d="M7 6.3a7.5 7.5 0 1 0 10 0"/></svg>',
  camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6l1.6 2H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.4zm3 4.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z"/></svg>',
  tag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9zm4.5-6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg>',
  truck: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5h12v10h1V8h4l3 4v5h-2a2.5 2.5 0 0 1-5 0H9a2.5 2.5 0 0 1-5 0H2zm15 4.5V12h3l-1.8-2.5zM6.5 16.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zm11 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z"/></svg>',
};

// ---------- shared blocks ----------
const NAV = [
  ['/junk-removal-calgary', 'Junk removal'],
  ['/garage-cleanout-calgary', 'Garage cleanouts'],
  ['/pricing', 'Pricing'],
  ['/service-areas', 'Areas'],
  ['/calgary-dump-guide', 'Dump guide'],
];

const header = (current) => `
<header class="hdr">
  <div class="wrap hdr-in">
    <a class="brand" href="/" aria-label="Garage Reboot home"><img src="/img/logo-160.png" width="46" height="46" alt=""><span class="brand-w"><span class="brand-n">Garage<b>Reboot</b></span><span class="brand-t">Calgary's local choice</span></span></a>
    <nav class="nav" aria-label="Main">${NAV.map(([h, l]) => `<a href="${h}"${current === h ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
    <a class="btn btn-o hdr-cta" href="/#quote" data-ev="quote_jump" data-src="header">Free quote</a>
    <details class="menu"><summary aria-label="Menu"><span></span><span></span><span></span></summary>
      <div class="menu-panel">
        ${[...NAV, ['/services', 'All services'], ['/#quote', 'Free quote']].map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}
        <a class="menu-call" href="${tel}" data-ev="phone_click">Call ${BIZ.phoneDisplay}</a>
      </div>
    </details>
  </div>
</header>`;

const actionBar = `
<div class="abar" role="region" aria-label="Contact Garage Reboot">
  <a href="${tel}" data-ev="phone_click" data-src="sticky_bar">${ICON.phone}<span>Call now<small>${BIZ.phoneDisplay}</small></span></a>
  <a href="${sms}" data-ev="sms_click" data-src="sticky_bar">${ICON.camera}<span>Text a photo<small>For a quote</small></span></a>
</div>`;

const ctaRow = (src) => `
<div class="ctas">
  <a class="btn btn-o" href="${sms}" data-ev="sms_click" data-src="${src}">${ICON.camera}<span>Text a photo for a price</span></a>
  <a class="btn btn-w" href="${tel}" data-ev="phone_click" data-src="${src}">${ICON.phone}<span>Call ${BIZ.phoneDisplay}</span></a>
</div>`;

const strip = `<div class="strip"><ul class="wrap">${['Junk removal from $80', 'Dump fees included', 'Same-day when a crew is free', 'Calgarian owned'].map((t) => `<li>${ICON.star}${t}</li>`).join('')}</ul></div>`;
const accent = (h) => esc(h).replace(/(Calgary)(?![\s\S]*Calgary)/, '<em>$1</em>');

const truckSvg = (fill) => {
  const w = Math.round(118 * fill);
  return `<svg class="truck" viewBox="0 0 200 96" aria-hidden="true">
  <rect x="6" y="10" width="124" height="62" rx="6" fill="none" stroke="currentColor" stroke-width="5"/>
  <rect x="9" y="13" width="${w}" height="56" rx="3" class="truck-fill"/>
  <path d="M136 30h30l22 22v20h-52z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>
  <path d="M146 38h17l12 13h-29z" class="truck-win"/>
  <circle cx="40" cy="80" r="11" fill="var(--navy)" stroke="currentColor" stroke-width="5"/>
  <circle cx="164" cy="80" r="11" fill="var(--navy)" stroke="currentColor" stroke-width="5"/>
</svg>`;
};

const priceCards = () => `
<div class="pgrid">${PRICES.haul.map((p) => `
  <article class="pcard${p.popular ? ' pop' : ''}">
    ${p.popular ? '<p class="pflag">Most booked</p>' : ''}
    ${truckSvg(p.fill)}
    <h3>${p.name}</h3>
    <p class="prange">${p.range}</p>
    <p>${p.desc}</p>
    <p class="pcrew">${p.crew} · dump fees included</p>
  </article>`).join('')}
</div>`;

const quoteForm = (src, preset = '', area = '') => `
<section class="quote" id="quote">
  <div class="wrap quote-in">
    <div class="quote-copy">
      <h2>Get your price in minutes</h2>
      <p>Fastest: text a photo to <a href="${sms}" data-ev="sms_click">${BIZ.phoneDisplay}</a> and we reply with a range. Or fill this in and we will call or text you back.</p>
      <ul class="quote-points"><li>${ICON.check}No cost, no obligation</li><li>${ICON.check}Price confirmed on site before we lift anything</li><li>${ICON.check}${BIZ.hours.map((h) => `${h.days} ${h.time}`).join(', ')}</li></ul>
    </div>
    <form class="qform" action="https://api.web3forms.com/submit" method="POST" data-src="${src}">
      <input type="hidden" name="access_key" value="${W3F_KEY}">
      <input type="hidden" name="subject" value="New Garage Reboot quote request">
      <input type="hidden" name="from_name" value="Garage Reboot website">
      <input type="hidden" name="Page" value="${esc(src)}">
      <input type="hidden" name="redirect" value="${SITE_URL}/thanks">
      <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <label>Your name<input name="Name" required autocomplete="name"></label>
      <label>Phone<input name="Phone" type="tel" required autocomplete="tel" inputmode="tel" placeholder="(403) 555-0123"></label>
      <label>What needs to go?
        <select name="Service" required>
          ${['Junk removal', 'Garage cleanout', 'Furniture or mattress', 'Appliance removal', 'Estate or move-out cleanout', 'Storage unit cleanout', 'Yard waste', 'Commercial', 'Moving help or labour', 'Not sure'].map((o) => `<option${o === preset ? ' selected' : ''}>${o}</option>`).join('')}
        </select></label>
      <label>Town or community<input name="Area" autocomplete="address-level2" value="${esc(area)}" placeholder="e.g. Okotoks, Tuscany"></label>
      <label class="full">Anything we should know? <span>(optional)</span><textarea name="Details" rows="3" placeholder="Rough size, stairs, timing"></textarea></label>
      <label class="full">Email <span>(optional)</span><input name="Email" type="email" autocomplete="email"></label>
      <button class="btn btn-o full" type="submit">Send my quote request ${ICON.arrow}</button>
      <p class="qstatus full" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>`;

const faqBlock = (faqs, heading = 'Questions people ask') => faqs?.length ? `
<section class="sec"><div class="wrap narrow">
  <h2>${heading}</h2>
  <div class="faq">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>` : '';

const relatedBlock = (slugs) => slugs?.length ? `
<section class="sec alt"><div class="wrap">
  <h2>Related</h2>
  <div class="rel">${slugs.map((s) => bySlug[s]).filter(Boolean).map((s) => `<a href="/${s.slug}">${esc(s.short)}${ICON.arrow}</a>`).join('')}</div>
</div></section>` : '';

const footer = () => `
<footer class="ftr">
  <div class="wrap ftr-grid">
    <div>
      <a class="brand" href="/" aria-label="Garage Reboot home"><img src="/img/logo-160.png" width="46" height="46" alt=""><span class="brand-w"><span class="brand-n">Garage<b>Reboot</b></span><span class="brand-t">Calgary's local choice</span></span></a>
      <p>Junk removal, garage cleanouts and small moves in Calgary and the towns around it.</p>
      <p><a href="${tel}" data-ev="phone_click">${BIZ.phoneDisplay}</a><br>${BIZ.hours.map((h) => `${h.days}: ${h.time}`).join('<br>')}</p>
      <p><a href="${BIZ.gbp}" rel="noopener">Google</a> · <a href="${BIZ.facebook}" rel="noopener">Facebook</a> · <a href="${BIZ.reviewLink}" rel="noopener" data-ev="review_click">Leave a review</a></p>
    </div>
    <div><h3>Services</h3>${SERVICES.map((s) => `<a href="/${s.slug}">${s.short}</a>`).join('')}</div>
    <div><h3>Areas</h3><a href="/service-areas">All service areas</a>${TOWNS.map((t) => `<a href="/${t.slug}">${t.name}</a>`).join('')}</div>
    <div><h3>Guides</h3>${GUIDES.map((g) => `<a href="/${g.slug}">${g.short}</a>`).join('')}<a href="/pricing">Pricing</a><a href="/privacy">Privacy</a></div>
  </div>
  <p class="wrap fine">© ${new Date().getFullYear()} Garage Reboot, Calgary, Alberta.</p>
</footer>`;

const crumbs = (items) => `<nav class="crumbs wrap" aria-label="Breadcrumb">${items.map(([h, l], i) => (i < items.length - 1 ? `<a href="${h}">${esc(l)}</a><span>›</span>` : `<span aria-current="page">${esc(l)}</span>`)).join('')}</nav>`;

// ---------- structured data ----------
const BIZ_ID = `${SITE_URL}/#business`;
const bizLd = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
  '@id': BIZ_ID,
  name: BIZ.name,
  url: url('/'),
  telephone: '+1-587-229-0648',
  image: `${SITE_URL}/og.jpg`,
  logo: `${SITE_URL}/img/logo-512.png`,
  priceRange: '$80 to $600',
  description: 'Junk removal, garage cleanouts, estate and move-out cleanouts, and small moves in Calgary and nearby towns.',
  address: { '@type': 'PostalAddress', addressLocality: 'Calgary', addressRegion: 'AB', addressCountry: 'CA' },
  areaServed: [{ '@type': 'City', name: 'Calgary' }, ...TOWNS.map((t) => ({ '@type': 'City', name: t.name }))],
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '07:00', closes: '20:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '09:00', closes: '17:00' },
  ],
  sameAs: [BIZ.facebook, BIZ.gbp],
};
const crumbLd = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([h, l], i) => ({ '@type': 'ListItem', position: i + 1, name: l, item: url(h) })) });
const faqLd = (faqs) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const serviceLd = (name, area, p) => ({ '@context': 'https://schema.org', '@type': 'Service', name, serviceType: name, provider: { '@id': BIZ_ID }, areaServed: { '@type': 'City', name: area }, url: url(p) });

// ---------- page shell ----------
const CSS = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8').replace(/\s*\n\s*/g, '\n');
const JS = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
fs.writeFileSync(path.join(OUT, 'app.js'), JS);

const pages = [];
function page({ path: p, title, desc, body, ld = [], current, noindex = false, preload, cls = '' }) {
  const html = `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url(p)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#041B4D">
<meta property="og:type" content="website"><meta property="og:site_name" content="Garage Reboot"><meta property="og:locale" content="en_CA">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url(p)}"><meta property="og:image" content="${SITE_URL}/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/img/logo-160.png">
${preload ? `<link rel="preload" as="image" href="/img/${preload}-960.webp" imagesrcset="${WIDTHS.map((w) => `/img/${preload}-${w}.webp ${w}w`).join(', ')}" imagesizes="(min-width: 900px) 52vw, 100vw">` : ''}
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@700&family=Inter:wght@400;600;700;800&display=swap" media="print" onload="this.media='all'">
<style>${CSS}</style>
${[bizLd, ...ld].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
<script async src="https://www.googletagmanager.com/gtag/js?id=${BIZ.ga}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${BIZ.ga}');</script>
</head>
<body${cls ? ` class="${cls}"` : ''}>
<a class="skip" href="#main">Skip to content</a>
${header(current)}
<main id="main">
${body}
</main>
${footer()}
${actionBar}
<script src="/app.js" defer></script>
</body>
</html>`;
  const file = p === '/' ? 'index.html' : `${p.replace(/^\//, '')}.html`;
  fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true });
  fs.writeFileSync(path.join(OUT, file), html);
  if (!noindex) pages.push(p);
}

const svcCards = (list = SERVICES) => `<div class="cards">${list.map((s) => `
  <a class="card" href="/${s.slug}">
    <span class="card-t">${esc(s.short)}</span>${ICON.arrow}
    <span class="card-d">${esc(s.desc.split('. ')[0])}.</span>
  </a>`).join('')}</div>`;

const townChips = () => `<div class="chips">${TOWNS.map((t) => `<a href="/${t.slug}">${ICON.pin}${t.name}<small>${t.drive} min</small></a>`).join('')}</div>`;

// ---------- HOME ----------
const heroImg = (name, alt) => `<img class="hh-img" src="/img/${name}-960.webp" srcset="${WIDTHS.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ')}" sizes="(min-width: 900px) 52vw, 100vw" width="1400" height="933" alt="${esc(alt)}" fetchpriority="high" decoding="async">`;
const MQ = ['Mini load from $80', 'Quarter truck from $150', 'Half truck from $250', 'Full truck from $400', 'Dump fees included', 'Same-day when a crew is free', 'Calgarian owned'];
const mqRun = `<span>${MQ.map((t) => `${t}<i>★</i>`).join('')}</span>`;
const STEP_IMG = { quote: 'images/illustrations/process-quote.png', reboot: 'images/illustrations/process-reboot.png', done: 'images/illustrations/process-complete.png' };
for (const [name, rel] of Object.entries(STEP_IMG)) await sharp(path.join(REPO, rel)).resize({ width: 640 }).webp({ quality: 80 }).toFile(path.join(OUT, 'img', `step-${name}.webp`));

const truckPicker = `
<div class="tl">
  ${PRICES.haul.map((p, i) => `<input type="radio" name="tl" id="tl${i + 1}"${p.popular ? ' checked' : ''}>`).join('')}
  <div class="tl-tabs">${['Mini', 'Quarter', 'Half', 'Full'].map((l, i) => `<label for="tl${i + 1}">${l}</label>`).join('')}</div>
  <svg class="tl-truck" viewBox="0 0 320 150" aria-hidden="true">
    <rect x="14" y="16" width="196" height="92" class="tl-fill"/>
    <rect x="10" y="12" width="204" height="100" rx="6" fill="none" stroke="currentColor" stroke-width="7"/>
    <path d="M62 16v92M112 16v92M162 16v92" stroke="currentColor" stroke-width="2" stroke-dasharray="3 7" opacity=".35"/>
    <path class="tl-cab" d="M222 46h44c5 0 9 2 12 6l26 32c2 3 3 6 3 9v19h-85z"/>
    <path class="tl-win" d="M234 58h30l22 28h-52z"/>
    <rect x="6" y="110" width="304" height="9" rx="3" fill="currentColor"/>
    <circle cx="66" cy="124" r="19" fill="currentColor"/><circle cx="66" cy="124" r="8" fill="#fff"/>
    <circle cx="262" cy="124" r="19" fill="currentColor"/><circle cx="262" cy="124" r="8" fill="#fff"/>
  </svg>
  ${PRICES.haul.map((p, i) => `<div class="tl-panel tl-p${i + 1}">
    <h3>${p.name}${p.popular ? ', most booked' : ''}</h3>
    <p class="tl-price">${p.range.replace(' to ', '<small>to</small>')}</p>
    <p>${p.desc}</p>
    <p class="tl-crew">${p.crew}, dump fees included</p>
  </div>`).join('')}
  <div class="tl-cta"><a class="btn btn-o" href="${sms}" data-ev="sms_click" data-src="home_truck">${ICON.camera}<span>Text a photo of your pile</span></a></div>
</div>`;

page({
  path: '/',
  cls: 'home',
  title: 'Junk Removal & Garage Cleanouts Calgary | From $80 | Garage Reboot',
  desc: 'Calgary junk removal and garage cleanouts from $80, dump fees included. Two-person crew, same-day when available. Text a photo for a price: (587) 229-0648.',
  preload: 'garage-before',
  current: '/',
  ld: [faqLd([
    ['How much does junk removal cost in Calgary?', 'Garage Reboot prices by truck volume with dump fees included: a mini load is $80 to $120, a quarter truck $150 to $200, a half truck $250 to $350 and a full truck $400 to $600.'],
    ['Do you offer same-day junk removal?', 'Yes, when a crew is free. Call (587) 229-0648 for the fastest answer.'],
    ['What areas do you serve?', `Calgary plus ${TOWNS.map((t) => t.name).join(', ')}, and longer trips across southern Alberta on request.`],
  ])],
  body: `
<section class="hh">
  <div class="hh-top">
    <div class="hh-stage" data-reboot>
      ${heroImg('garage-after', 'The same Calgary garage after a Garage Reboot cleanout: empty floor, swept, shelves in order')}
      <div class="hh-before">${heroImg('garage-before', 'A Calgary garage packed with boxes, bikes and bags before the cleanout')}</div>
      <span class="hh-tag hh-tag-b">Before</span><span class="hh-tag hh-tag-a">After</span>
      <span class="hh-line" aria-hidden="true"></span>
      <span class="hh-knob" aria-hidden="true">${ICON.power}</span>
      <span class="hh-hint" aria-hidden="true">Drag to reboot it</span>
      <input type="range" min="0" max="100" value="100" aria-label="Drag to compare the garage before and after">
    </div>
    <div class="hh-copy wrap">
      <p class="hh-loc">Calgary junk removal and garage cleanouts</p>
      <h1><span class="hh-l1">Reboot</span><span class="hh-l2">your garage.</span></h1>
      <p class="hh-sub">Two of us, one truck, everything gone. <b>From $80, dump fees included.</b> Same-day when a crew is free.</p>
      <div class="hh-ctas">
        <a class="btn btn-o" href="${sms}" data-ev="sms_click" data-src="home_hero">${ICON.camera}<span>Text a photo</span></a>
        <a class="btn btn-w" href="${tel}" data-ev="phone_click" data-src="home_hero">${ICON.phone}<span>Call now</span></a>
      </div>
    </div>
  </div>
  <div class="hh-mq" aria-hidden="true"><div>${mqRun}${mqRun}</div></div>
</section>

<section class="sec">
  <div class="wrap tl-wrap">
    <div class="head rv"><h2>Pay by the <em>truckload</em></h2><p>One price covers the crew, the truck, the loading and the landfill fees. Tap a size to see what it holds, or text a photo and we will tell you which one you are.</p>
    <p class="note">Only need muscle? Labour-only is ${PRICES.labour[0].range} for two hours with two people. <a href="/pricing">See all pricing</a></p></div>
    <div class="rv">${truckPicker}</div>
  </div>
</section>

<section class="sec haul">
  <div class="wrap">
    <div class="head rv"><h2>What we <em>haul</em></h2><p>From one couch to a whole house.</p></div>
    <ul class="haul-list rv">${SERVICES.map((s) => `<li><a href="/${s.slug}"><b>${esc(s.short)}</b><small>${esc(s.desc.split('. ')[0].replace(/\.$/, ''))}.</small>${ICON.arrow}</a></li>`).join('')}</ul>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="head rv"><h2>Three texts. <em>Space back.</em></h2></div>
    <div class="hsteps rv">
      <div class="hstep"><img src="/img/step-quote.webp" width="640" height="512" alt="" loading="lazy"><h3>Send a photo</h3><p>Text a picture of the pile, the garage or the room. A rough description works too.</p></div>
      <div class="hstep"><img src="/img/step-reboot.webp" width="640" height="512" alt="" loading="lazy"><h3>Get your price</h3><p>We reply with a range and the next opening. The price is confirmed on site before we lift anything.</p></div>
      <div class="hstep"><img src="/img/step-done.webp" width="640" height="512" alt="" loading="lazy"><h3>Watch it go</h3><p>We load everything, donate what we can, haul the rest and sweep up. You park inside again.</p></div>
    </div>
  </div>
</section>

<section class="sec alt">
  <div class="wrap split">
    <div class="rv">
      <h2>Calgary and the <em>towns around it</em></h2>
      <p>Every quadrant of Calgary, plus the towns we drive to every week. Longer trips across southern Alberta are quoted with distance included.</p>
      <p><a class="link" href="/service-areas">All service areas ${ICON.arrow}</a></p>
    </div>
    <div class="rv">${townChips()}</div>
  </div>
</section>

<section class="sec">
  <div class="wrap split">
    <div class="rv">
      <h2>Hauling it to the <em>dump yourself?</em></h2>
      <p>Here is what the City of Calgary charges in 2026, where the three landfills are, and what you can drop off for free. Useful whether you book us or not.</p>
      <p><a class="link" href="/calgary-dump-guide">Read the Calgary dump guide ${ICON.arrow}</a></p>
    </div>
    <table class="rates rv"><caption>City of Calgary landfill, residential, 2026</caption><tbody>${CALGARY_DUMP.rates.slice(0, 4).map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table>
  </div>
</section>

${faqBlock([
  ['Do I need to be home?', 'Not always. If the items are outside or in an open garage, we can do the job and send you photos when it is done.'],
  ['Do you donate and recycle?', 'Yes. Good furniture and household items go to donation first, metal and electronics are recycled, and the landfill is the last stop.'],
  ['How do I pay?', 'E-transfer, card or cash when the job is done. The price is confirmed before we start.'],
  ['What can you not take?', 'Paint, chemicals, propane and other hazardous waste. Calgary residents can drop those at a City Eco Centre for free, and we will set them aside for you.'],
])}

${quoteForm('home')}
`,
});


// ---------- SERVICES ----------
for (const s of SERVICES) {
  const bc = [['/', 'Home'], ['/services', 'Services'], [`/${s.slug}`, s.short]];
  page({
    path: `/${s.slug}`,
    title: s.title,
    desc: s.desc,
    current: `/${s.slug}`,
    ld: [crumbLd(bc), serviceLd(s.short, 'Calgary', `/${s.slug}`), faqLd(s.faqs)],
    body: `
${crumbs(bc)}
<section class="phero">
  <div class="wrap phero-in">
    <div>
      <h1>${accent(s.h1)}</h1>
      <p class="lede">${esc(s.lead)}</p>
      ${ctaRow(s.slug)}
    </div>
  </div>
</section>
${strip}
${s.body.map(([h, p, list], i) => `
<section class="sec${i % 2 ? ' alt' : ''}"><div class="wrap narrow">
  <h2>${esc(h)}</h2>
  ${p ? `<p>${esc(p)}</p>` : ''}
  ${list ? `<ul class="ticks">${list.map((li) => `<li>${ICON.check}${esc(li)}</li>`).join('')}</ul>` : ''}
</div></section>`).join('')}
<section class="sec"><div class="wrap"><div class="head"><h2>Truck-load pricing</h2><p>Dump fees included in every size.</p></div>${priceCards()}</div></section>
<section class="sec alt"><div class="wrap"><h2>Also near you</h2><p>Same service, same prices, in the towns around Calgary.</p>${townChips()}</div></section>
${faqBlock(s.faqs)}
${relatedBlock(s.related)}
${quoteForm(s.slug, { 'junk-removal-calgary': 'Junk removal', 'garage-cleanout-calgary': 'Garage cleanout', 'furniture-removal-calgary': 'Furniture or mattress', 'mattress-removal-calgary': 'Furniture or mattress', 'appliance-removal-calgary': 'Appliance removal', 'estate-cleanout-calgary': 'Estate or move-out cleanout', 'move-out-cleanout-calgary': 'Estate or move-out cleanout', 'storage-unit-cleanout-calgary': 'Storage unit cleanout', 'yard-waste-removal-calgary': 'Yard waste', 'commercial-junk-removal-calgary': 'Commercial', 'moving-help-calgary': 'Moving help or labour' }[s.slug] || '')}
`,
  });
}

// services hub
page({
  path: '/services',
  title: 'Junk Removal, Cleanout & Moving Services in Calgary | Garage Reboot',
  desc: 'Every Garage Reboot service in one place: junk removal, garage, estate, move-out and storage cleanouts, furniture, appliance and mattress removal, and moving help.',
  current: '/services',
  ld: [crumbLd([['/', 'Home'], ['/services', 'Services']])],
  body: `${crumbs([['/', 'Home'], ['/services', 'Services']])}
<section class="sec"><div class="wrap"><div class="head"><h1>Services</h1><p>Everything is priced by truck volume with dump fees included, or by the hour for labour-only jobs.</p></div>${svcCards()}</div></section>
${quoteForm('services')}`,
});

// ---------- PRICING ----------
page({
  path: '/pricing',
  title: 'Junk Removal Prices Calgary | Truck Loads From $80 | Garage Reboot',
  desc: 'Garage Reboot prices: mini load $80 to $120, quarter truck $150 to $200, half truck $250 to $350, full truck $400 to $600. Dump fees included. Labour from $120.',
  current: '/pricing',
  ld: [crumbLd([['/', 'Home'], ['/pricing', 'Pricing']])],
  body: `${crumbs([['/', 'Home'], ['/pricing', 'Pricing']])}
<section class="sec"><div class="wrap"><div class="head"><h1>Pricing</h1><p>Flat, volume-based prices for junk removal. Crew, truck, loading and dump fees included. Your price is confirmed on site before we lift anything.</p></div>${priceCards()}</div></section>
<section class="sec alt"><div class="wrap two">
  <div><h2>Labour only</h2><p>Two people and the tools. You handle where things go.</p><table class="rates"><tbody>${PRICES.labour.map((l) => `<tr><th scope="row">${l.name}</th><td><b>${l.range}</b><br>${l.desc}</td></tr>`).join('')}</tbody></table></div>
  <div><h2>Moving</h2><p>Truck, crew, blankets and straps.</p><table class="rates"><tbody>${PRICES.moving.map((l) => `<tr><th scope="row">${l.name}</th><td><b>${l.range}</b><br>${l.desc}</td></tr>`).join('')}</tbody></table></div>
</div></section>
<section class="sec"><div class="wrap narrow"><h2>What changes the price</h2><ul class="ticks">${['Volume: how much of the truck your items fill', 'Very heavy loads such as soil, concrete or shingles, quoted by weight', 'Hot tubs and items that need cutting or disassembly', 'Distance for towns more than about an hour away'].map((li) => `<li>${ICON.check}${li}</li>`).join('')}</ul><p>Want the full breakdown against bin rentals and a DIY dump run? Read <a href="/junk-removal-cost-calgary">what junk removal costs in Calgary</a>.</p></div></section>
${quoteForm('pricing')}`,
});

// ---------- GUIDES ----------
const dumpGuideBody = `
${crumbs([['/', 'Home'], ['/calgary-dump-guide', 'Calgary dump guide']])}
<article class="sec"><div class="wrap narrow prose">
  <h1>${GUIDES[0].h1}</h1>
  <p class="lede">Calgary has three City landfills, each with an Eco Centre for recycling and free drop-offs. Here is where they are, when they are open, and what a load costs in 2026, straight from the City's own pages.</p>
  <p class="updated">Checked against calgary.ca on ${BUILD_DATE}. Hours change by season and on holidays, so confirm on the <a href="${CALGARY_DUMP.sources[0]}" rel="noopener">City's landfill page</a> before you drive.</p>
  <h2>Landfill locations and hours</h2>
  <div class="sites">${CALGARY_DUMP.sites.map((s) => `<div class="site"><h3>${s.name}</h3><p>${ICON.pin}${s.address} <small>(${s.area})</small></p><p>${s.hours}</p></div>`).join('')}</div>
  <p>Industrial waste is only accepted at Shepard, Monday to Friday 8 am to 4 pm, and may need a permit or appointment. All loads must be tarped and secured, and every load can be inspected.</p>
  <h2>2026 residential rates</h2>
  <table class="rates"><tbody>${CALGARY_DUMP.rates.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table>
  <p>If you bring a mix of free and paid items in one load, you pay for the whole load. No GST is charged on landfill rates. Card, debit and cash are accepted. Source: <a href="${CALGARY_DUMP.sources[1]}" rel="noopener">City of Calgary residential rates</a>.</p>
  <h2>What you can drop off for free</h2>
  <ul class="ticks">${['Electronics', 'Household hazardous waste such as paint, chemicals and propane', 'Clothing, shoes and textiles', 'Tires', 'Foam packaging', 'Yard waste and Christmas trees on seasonal drop-off dates'].map((li) => `<li>${ICON.check}${li}</li>`).join('')}</ul>
  <h2>Which landfill is closest?</h2>
  <p>Northwest communities and anyone coming from Airdrie, Cochrane or Crossfield are usually closest to Spyhill. East and northeast Calgary and Chestermere are closest to East Calgary. Deep south communities like Mahogany, Auburn Bay, Cranston and Seton are closest to Shepard. Okotoks and High River use the separately run Foothills Regional Landfill instead.</p>
  <h2>When a dump run stops making sense</h2>
  <p>For a few bags in your own vehicle, the $25 flat rate is hard to beat. Once you need a truck or trailer, more than one trip, a fridge surcharge, or the $275 hard-to-handle charge for a bulky load, a crew that loads it for you is often close in price and saves the day. Our prices start at $80 with dump fees included. <a href="/junk-removal-cost-calgary">Compare the costs side by side</a>.</p>
</div></article>
<section class="sec band"><div class="wrap center"><h2>Rather not make the trip?</h2><p>Text a photo and get a price in minutes.</p>${ctaRow('dump_guide')}</div></section>
${quoteForm('calgary-dump-guide')}`;
page({ path: '/calgary-dump-guide', title: GUIDES[0].title, desc: GUIDES[0].desc, current: '/calgary-dump-guide', ld: [crumbLd([['/', 'Home'], ['/calgary-dump-guide', 'Calgary dump guide']]), { '@context': 'https://schema.org', '@type': 'Article', headline: GUIDES[0].h1, dateModified: BUILD_DATE, author: { '@id': BIZ_ID }, publisher: { '@id': BIZ_ID } }], body: dumpGuideBody });

const costBody = `
${crumbs([['/', 'Home'], ['/junk-removal-cost-calgary', 'Junk removal cost']])}
<article class="sec"><div class="wrap narrow prose">
  <h1>${GUIDES[1].h1}</h1>
  <p class="lede">There are three ways to get rid of a pile in Calgary: haul it yourself, rent a bin, or hire a crew. Here is what each really costs in 2026 so you can pick the cheapest one for your job.</p>
  <h2>Option 1: Haul it to the landfill yourself</h2>
  <p>The City charges $25 for a load under 250 kg. Above that you pay by weight, $113 per tonne for garbage in 2026. Fridges and freezers add $17 each, and a bulky, awkward load can be hit with a $275 hard-to-handle surcharge. If you have a truck and a free afternoon, this is the cheapest way for small loads. Add a truck or trailer rental and two people's time for anything bigger. Details in our <a href="/calgary-dump-guide">Calgary dump guide</a>.</p>
  <h2>Option 2: Rent a bin</h2>
  <p>A bin is good for renovation projects that create waste over several days. You still do all the loading, the bin sits on your driveway, and a bin on the street usually needs a permit. Prices vary by size and company, so get two quotes and ask what the weight limit is and what overage costs.</p>
  <h2>Option 3: A junk removal crew</h2>
  <p>You pay for the space your items take in the truck. Loading, hauling and landfill fees are included. Our prices:</p>
  <table class="rates"><tbody>${PRICES.haul.map((p) => `<tr><th scope="row">${p.name}</th><td><b>${p.range}</b><br>${p.desc}</td></tr>`).join('')}</tbody></table>
  <h2>Quick answer</h2>
  <ul class="ticks">${['A few bags and you own a truck: drive it to the landfill yourself.', 'A one-time garage, basement or yard cleanup: a crew is usually close in price and done in a few hours.', 'A multi-day renovation: rent a bin, then call a crew for the bulky leftovers.', 'Just need hands, no disposal: book labour only from $120 for two hours.'].map((li) => `<li>${ICON.check}${li}</li>`).join('')}</ul>
</div></article>
<section class="sec band"><div class="wrap center"><h2>Want an exact number for your pile?</h2><p>Text a photo. It takes a minute.</p>${ctaRow('cost_guide')}</div></section>
${quoteForm('junk-removal-cost-calgary')}`;
page({ path: '/junk-removal-cost-calgary', title: GUIDES[1].title, desc: GUIDES[1].desc, current: '/junk-removal-cost-calgary', ld: [crumbLd([['/', 'Home'], ['/junk-removal-cost-calgary', 'Junk removal cost']]), { '@context': 'https://schema.org', '@type': 'Article', headline: GUIDES[1].h1, dateModified: BUILD_DATE, author: { '@id': BIZ_ID }, publisher: { '@id': BIZ_ID } }], body: costBody });

// ---------- TOWNS ----------
for (const t of TOWNS) {
  const bc = [['/', 'Home'], ['/service-areas', 'Service areas'], [`/${t.slug}`, t.name]];
  const faqs = [
    [`How much is junk removal in ${t.name}?`, `The same truck-load prices as Calgary: $80 to $120 for a mini load up to $400 to $600 for a full truck, dump fees included.${t.drive > 45 ? ' Jobs this far out are easiest to book a day or two ahead so we can pair them with other jobs nearby.' : ''}`],
    [`Can you come same day to ${t.name}?`, `Often, when a crew is free. ${t.name} is about ${t.drive} minutes from Calgary ${t.dir}. Call ${BIZ.phoneDisplay} for the fastest answer.`],
    [`Do you do moving help in ${t.name}?`, 'Yes. Labour-only starts at $120 for two hours with two people, and small moves with our truck start at $200.'],
  ];
  page({
    path: `/${t.slug}`,
    title: t.title || `Junk Removal & Cleanouts in ${t.name}, AB | Garage Reboot`,
    desc: `Junk removal, garage cleanouts and moving help in ${t.name}, about ${t.drive} min from Calgary. Same prices as Calgary, dump fees included. Plus local dump info.`,
    current: '/service-areas',
    ld: [crumbLd(bc), serviceLd('Junk removal', t.name, `/${t.slug}`), faqLd(faqs)],
    body: `
${crumbs(bc)}
<section class="phero">
  <div class="wrap phero-in">
    <div>
      <p class="kicker">${ICON.pin} ${t.drive} min from Calgary, ${esc(t.dir)}</p>
      <h1>Junk removal and cleanouts in <em>${t.name}</em></h1>
      <p class="lede">${esc(t.intro)}</p>
      ${ctaRow(`town_${t.slug}`)}
    </div>
  </div>
</section>
${strip}
<section class="sec"><div class="wrap narrow">
  <h2>${esc(t.disposal.title)}</h2>
  <p>${esc(t.disposal.text)}</p>
  <p class="src">Sources: ${t.disposal.links.map(([l, h]) => `<a href="${h}" rel="noopener">${esc(l)}</a>`).join(' · ')}. Hours change by season, so check before you go.</p>
  <div class="callout"><p><b>Too big for a car trip?</b> We load it, haul it and pay the fees. ${t.name} jobs use the same truck-load prices as Calgary.</p><a class="btn btn-o" href="${sms}" data-ev="sms_click" data-src="town_${t.slug}_callout">${ICON.camera}<span>Text a photo</span></a></div>
</div></section>
<section class="sec alt"><div class="wrap narrow">
  <h2>What people in ${t.name} book us for</h2>
  <ul class="ticks">${t.jobs.map((j) => `<li>${ICON.check}${esc(j)}</li>`).join('')}</ul>
  <p>See every service: ${SERVICES.slice(0, 6).map((s) => `<a href="/${s.slug}">${esc(s.short.toLowerCase())}</a>`).join(', ')}.</p>
</div></section>
<section class="sec"><div class="wrap"><div class="head"><h2>Prices in ${t.name}</h2><p>Same as Calgary. Dump fees included.</p></div>${priceCards()}</div></section>
${faqBlock(faqs)}
<section class="sec alt"><div class="wrap"><h2>Nearby</h2><div class="rel">${t.neighbours.map((n) => townBySlug[n]).filter(Boolean).map((n) => `<a href="/${n.slug}">${n.name}${ICON.arrow}</a>`).join('')}<a href="/junk-removal-calgary">Calgary${ICON.arrow}</a></div></div></section>
${quoteForm(`town_${t.slug}`, '', t.name)}
`,
  });
}

// service areas hub
page({
  path: '/service-areas',
  title: 'Service Areas: Calgary, Airdrie, Okotoks, Cochrane & More | Garage Reboot',
  desc: `Garage Reboot serves all of Calgary plus ${TOWNS.slice(0, 6).map((t) => t.name).join(', ')} and more. Longer trips across southern Alberta on request.`,
  current: '/service-areas',
  ld: [crumbLd([['/', 'Home'], ['/service-areas', 'Service areas']])],
  body: `${crumbs([['/', 'Home'], ['/service-areas', 'Service areas']])}
<section class="sec"><div class="wrap">
  <div class="head"><h1>Where we work</h1><p>All four quadrants of Calgary, the towns below at Calgary prices, and longer trips across southern Alberta with the distance built into the quote.</p></div>
  <h2>Calgary</h2>
  <p>NW, NE, SW and SE, from Tuscany and Panorama Hills to Mahogany, Auburn Bay and the Beltline. Start with <a href="/junk-removal-calgary">junk removal in Calgary</a> or the <a href="/calgary-dump-guide">Calgary dump guide</a>.</p>
  <h2>Towns we drive to every week</h2>
  ${townChips()}
  <h2 id="long-distance">Longer trips</h2>
  <p>We also take bigger jobs farther out when the schedule allows. Call or text with the town and a photo and we will quote it with travel included.</p>
  <table class="rates"><tbody>${FAR_AREAS.map(([d, l]) => `<tr><th scope="row">${d}</th><td>${l}</td></tr>`).join('')}</tbody></table>
</div></section>
${quoteForm('service-areas')}`,
});

// thanks, privacy, 404
page({ path: '/thanks', title: 'Thanks, we got your request | Garage Reboot', desc: 'Your quote request is in.', noindex: true, body: `<section class="sec"><div class="wrap narrow center thanks" data-lead><h1>Got it. We will be in touch shortly.</h1><p>We reply as soon as a crew member is off the truck. Want it faster? Text a photo to <a href="${sms}" data-ev="sms_click">${BIZ.phoneDisplay}</a>.</p><p><a class="btn btn-o" href="/">Back to home</a></p></div></section>` });
page({ path: '/privacy', title: 'Privacy | Garage Reboot', desc: 'How Garage Reboot handles the information you send us.', body: `<section class="sec"><div class="wrap narrow prose"><h1>Privacy</h1><p>When you send a quote request, we receive your name, phone, optional email, town and any details you add. We use it only to reply to you about your job. We do not sell or share it. The form is delivered by Web3Forms. We use Google Analytics to count visits and button taps, without collecting your name or contact details. To have your information deleted, call or text ${BIZ.phoneDisplay}.</p></div></section>` });
page({ path: '/404', title: 'Page not found | Garage Reboot', desc: 'This page moved.', noindex: true, body: `<section class="sec"><div class="wrap narrow center"><h1>That page moved</h1><p>Try <a href="/services">our services</a>, <a href="/service-areas">service areas</a> or <a href="/">the home page</a>.</p>${ctaRow('404')}</div></section>` });

// ---------- sitemap, robots, llms ----------
const priority = (p) => (p === '/' ? '1.0' : SERVICES.some((s) => `/${s.slug}` === p) ? '0.9' : '0.7');
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${url(p)}</loc><lastmod>${BUILD_DATE}</lastmod><priority>${priority(p)}</priority></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /thanks\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, 'llms.txt'), `# Garage Reboot\n\n> Junk removal, garage cleanouts, estate and move-out cleanouts, and small moves in Calgary, Alberta and nearby towns. Phone ${BIZ.phoneDisplay}. Prices by truck volume with dump fees included: mini load $80 to $120, quarter $150 to $200, half $250 to $350, full $400 to $600.\n\n## Services\n${SERVICES.map((s) => `- [${s.short}](${url('/' + s.slug)}): ${s.desc}`).join('\n')}\n\n## Guides\n${GUIDES.map((g) => `- [${g.short}](${url('/' + g.slug)}): ${g.desc}`).join('\n')}\n\n## Areas\n${TOWNS.map((t) => `- [${t.name}](${url('/' + t.slug)})`).join('\n')}\n`);

console.log(`Built ${pages.length} indexable pages to dist/ (form key ${W3F_KEY ? 'set' : 'MISSING'})`);
