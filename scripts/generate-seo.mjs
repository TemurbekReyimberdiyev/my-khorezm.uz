import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_NAME, SITE_URL, STATIC_ROUTES_SEO, DEFAULT_OG_IMAGE } from '../src/data/seo.js';
import { getDistricts } from '../src/data/districts.js';
import { getAttractions } from '../src/data/attractions.js';
import { getPersonalities } from '../src/data/personalities.js';
import { getRecipes } from '../src/data/recipes.js';
import { getArticles } from '../src/data/articles.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const TODAY = new Date().toISOString().slice(0, 10);

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeHtmlAttr(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function toAbsoluteUrl(assetPath) {
  if (!assetPath) return `${SITE_URL}${DEFAULT_OG_IMAGE}`;
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  return `${SITE_URL}${assetPath.startsWith('/') ? assetPath : `/${assetPath}`}`;
}

function collectAllPages() {
  const pages = [];

  for (const [routePath, config] of Object.entries(STATIC_ROUTES_SEO)) {
    if (config.noindex) continue;
    const uzMeta = config.meta.uz;
    pages.push({
      path: routePath,
      title: uzMeta.title,
      description: uzMeta.description,
      keywords: uzMeta.keywords,
      image: config.image || DEFAULT_OG_IMAGE,
      priority: config.priority || '0.8',
      changefreq: config.changefreq || 'weekly',
      lastmod: TODAY,
    });
  }

  for (const d of getDistricts('uz')) {
    pages.push({
      path: `/tumanlar/${d.slug}`,
      title: `${d.name} — aholisi, maydoni va ma'lumotlari | ${SITE_NAME}`,
      description: `${d.name} (${d.center}) — aholisi ${d.population}, maydoni ${d.area}. ${d.description || ''}`.slice(0, 160),
      keywords: `${d.name}, ${d.center}, Xorazm tumanlari, Xorazm viloyati, my-khorezm.uz`,
      image: d.photo || DEFAULT_OG_IMAGE,
      priority: '0.9',
      changefreq: 'monthly',
      lastmod: TODAY,
    });
  }

  for (const a of getAttractions('uz')) {
    pages.push({
      path: `/turizm/${a.slug}`,
      title: `${a.name} — ${a.location} | ${SITE_NAME}`,
      description: (a.description || `${a.name} — ${a.location}`).slice(0, 160),
      keywords: `${a.name}, ${a.location}, ${a.category}, Xorazm turizmi, Xiva`,
      image: a.photo || DEFAULT_OG_IMAGE,
      priority: '0.85',
      changefreq: 'monthly',
      lastmod: TODAY,
    });
  }

  for (const p of getPersonalities('uz')) {
    pages.push({
      path: `/shaxslar/${p.slug}`,
      title: `${p.name} (${p.years}) — ${p.role} | ${SITE_NAME}`,
      description: (p.shortBio || p.fullBio || `${p.name} — ${p.role}`).slice(0, 160),
      keywords: `${p.name}, ${p.fullName || ''}, ${p.role}, Xorazm allomalari`,
      image: p.photo || DEFAULT_OG_IMAGE,
      priority: '0.8',
      changefreq: 'monthly',
      lastmod: TODAY,
    });
  }

  for (const r of getRecipes('uz')) {
    pages.push({
      path: `/taomlar/${r.slug}`,
      title: `${r.name} — Xorazm milliy taomi retsepti | ${SITE_NAME}`,
      description: (r.description || `${r.name} — Xorazm milliy taomi`).slice(0, 160),
      keywords: `${r.name}, Xorazm taomlari, ${r.category}, Xorazm oshxonasi`,
      image: r.photo || DEFAULT_OG_IMAGE,
      priority: '0.75',
      changefreq: 'monthly',
      lastmod: TODAY,
    });
  }

  for (const art of getArticles('uz')) {
    pages.push({
      path: `/yangiliklar/${art.slug}`,
      title: `${art.title} | ${SITE_NAME}`,
      description: (art.excerpt || art.content || art.title).slice(0, 160),
      keywords: `${art.category}, Xorazm yangiliklari, ${SITE_NAME}`,
      image: art.photo || DEFAULT_OG_IMAGE,
      priority: '0.8',
      changefreq: 'monthly',
      lastmod: /^\d{4}-\d{2}-\d{2}$/.test(art.date || '') ? art.date : TODAY,
    });
  }

  return pages;
}

function buildSitemapXml(pages) {
  const urlEntries = pages
    .map((page) => {
      const loc = `${SITE_URL}${page.path === '/' ? '/' : page.path}`;
      const imageUrl = toAbsoluteUrl(page.image);
      return [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${escapeXml(page.lastmod)}</lastmod>`,
        `    <changefreq>${escapeXml(page.changefreq)}</changefreq>`,
        `    <priority>${escapeXml(page.priority)}</priority>`,
        '    <image:image>',
        `      <image:loc>${escapeXml(imageUrl)}</image:loc>`,
        `      <image:title>${escapeXml(page.title)}</image:title>`,
        '    </image:image>',
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    urlEntries,
    '</urlset>',
    '',
  ].join('\n');
}

function injectRouteHead(baseHtml, page) {
  const canonical = `${SITE_URL}${page.path === '/' ? '/' : page.path}`;
  const imageUrl = toAbsoluteUrl(page.image);
  const safeTitle = escapeHtmlAttr(page.title);
  const safeDesc = escapeHtmlAttr(page.description);
  const safeKeywords = escapeHtmlAttr(page.keywords);
  const safeImage = escapeHtmlAttr(imageUrl);
  const safeUrl = escapeHtmlAttr(canonical);

  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="keywords"[\s\S]*?\/>/,
    `<meta name="keywords" content="${safeKeywords}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${safeUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${safeUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/,
    `<meta property="og:image" content="${safeImage}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"[\s\S]*?\/>/,
    `<meta property="og:image:alt" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/,
    `<meta name="twitter:image" content="${safeImage}" />`
  );

  return html;
}

const pages = collectAllPages();
const sitemapXml = buildSitemapXml(pages);

fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

if (fs.existsSync(DIST_DIR) && fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  const baseDistHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');

  let prerenderedCount = 0;
  for (const page of pages) {
    if (page.path === '/') continue;
    const cleanRel = page.path.replace(/^\/+/, '');
    const targetDir = path.join(DIST_DIR, cleanRel);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), injectRouteHead(baseDistHtml, page), 'utf8');
    prerenderedCount++;
  }

  console.log(`Generated sitemap.xml (${pages.length} URLs) and pre-rendered ${prerenderedCount} route HTML shells.`);
} else {
  console.log(`Generated public/sitemap.xml (${pages.length} URLs).`);
}
