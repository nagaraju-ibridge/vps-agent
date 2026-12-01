import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

const SRC_ROOT = 'c:/My Web Sites/gehen/gehen.in';
const OUT_ROOT = 'c:/My Web Sites/react-gehen';
const IMG_OUT_DIR = path.join(OUT_ROOT, 'public/assets/images');
const DATA_OUT_DIR = path.join(OUT_ROOT, 'src/data');
const STYLES_OUT_DIR = path.join(OUT_ROOT, 'src/styles');

fs.mkdirSync(IMG_OUT_DIR, { recursive: true });
fs.mkdirSync(DATA_OUT_DIR, { recursive: true });
fs.mkdirSync(STYLES_OUT_DIR, { recursive: true });

const copiedImages = new Map();

function resolveAndCopyImage(rawUrl) {
  if (!rawUrl || rawUrl.startsWith('data:') || rawUrl.startsWith('http')) return null;
  let clean = rawUrl.split('?')[0].split('#')[0];
  clean = clean.replace(/^(\.\.\/)+/, '').replace(/^\/+/, '');
  // Normalize paths that point to cdn/shop/...
  const candidates = [
    path.join(SRC_ROOT, clean),
    path.join(SRC_ROOT, 'cdn/shop/files', path.basename(clean)),
    path.join(SRC_ROOT, 'cdn/shop/collections', path.basename(clean)),
  ];
  let foundPath = null;
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) {
      foundPath = c;
      break;
    }
  }
  if (!foundPath) return null;

  const fileName = path.basename(foundPath);
  if (!copiedImages.has(fileName)) {
    fs.copyFileSync(foundPath, path.join(IMG_OUT_DIR, fileName));
    copiedImages.set(fileName, `/assets/images/${fileName}`);
  }
  return copiedImages.get(fileName);
}

function cleanHref(href) {
  if (!href) return '/';
  if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) {
    return href;
  }
  let clean = href.replace(/^(\.\.\/)+/, '').replace(/\.html$/, '');
  if (!clean.startsWith('/')) clean = '/' + clean;
  if (clean === '/index') return '/';
  return clean;
}

function parsePrice(text) {
  if (!text) return null;
  const match = text.replace(/,/g, '').match(/(\d+(?:\.\d+)?)/);
  return match ? parseFloat(match[1]) : null;
}

function extractProductCard($, el, collectionHandle = null) {
  const $el = $(el);
  const handle = $el.attr('handle') || cleanHref($el.find('a[href*="products/"]').first().attr('href')).replace('/products/', '');
  if (!handle) return null;

  const title =
    $el.find('.product-title').first().text().trim() ||
    $el.find('.product-card__title').first().text().trim() ||
    $el.find('img').first().attr('alt')?.trim() ||
    handle.replace(/-/g, ' ');

  const saleText = $el.find('sale-price').first().text().replace(/Sale price/i, '').trim();
  const compareText = $el.find('compare-at-price').first().text().replace(/Regular price/i, '').trim();
  const regularPriceText = $el.find('.price-list').first().text().replace(/Regular price|Sale price/gi, '').trim();

  const price = parsePrice(saleText) ?? parsePrice(regularPriceText) ?? 1999;
  const compareAtPrice = parsePrice(compareText);

  const imgs = [];
  $el.find('img').each((_, img) => {
    const src = $(img).attr('src') || $(img).attr('data-src');
    const local = resolveAndCopyImage(src);
    if (local && !imgs.includes(local)) imgs.push(local);
  });

  const badge = $el.find('.badge').first().text().trim() || null;

  return {
    handle,
    title,
    price,
    compareAtPrice: compareAtPrice && compareAtPrice > price ? compareAtPrice : null,
    images: imgs,
    badge,
    collectionHandles: collectionHandle ? [collectionHandle] : [],
  };
}

// 1. Load index.html
const indexHtml = fs.readFileSync(path.join(SRC_ROOT, 'index.html'), 'utf8');
const $ = cheerio.load(indexHtml);

// Extract Prestige CSS tokens (Style Block 1)
const styleBlocks = $('style').map((_, el) => $(el).html() || '').get();
const tokenBlock = styleBlocks.find((s) => s.includes('@font-face') && s.includes('--color-scheme')) || styleBlocks[1] || '';
const cleanedTokens = tokenBlock
  .replace(/url\("cdn\/fonts\//g, 'url("/assets/fonts/')
  .replace(/url\('cdn\/fonts\//g, "url('/assets/fonts/");
fs.writeFileSync(path.join(STYLES_OUT_DIR, 'prestige-tokens.css'), cleanedTokens, 'utf8');

// 2. Navigation & Footer
const announcements = $('.announcement-bar__message, .announcement-bar p')
  .map((_, el) => $(el).text().replace(/\s+/g, ' ').trim())
  .get()
  .filter(Boolean);

const logoImg = resolveAndCopyImage($('header img').first().attr('src'));

const navItems = [];
$('.header__primary-nav > ul > li').each((_, li) => {
  const $li = $(li);
  const topLink = $li.children('a, details').first();
  let label = '';
  let href = '#';
  if (topLink.is('a')) {
    label = topLink.text().replace(/\s+/g, ' ').trim();
    href = cleanHref(topLink.attr('href'));
  } else {
    const summary = topLink.find('summary').first();
    label = summary.text().replace(/\s+/g, ' ').trim();
    const linkInside = summary.find('a').first();
    href = linkInside.length ? cleanHref(linkInside.attr('href')) : '#';
  }
  const children = [];
  $li.find('.mega-menu a, .dropdown-menu a, ul a').each((_, sub) => {
    const subLabel = $(sub).text().replace(/\s+/g, ' ').trim();
    const subHref = cleanHref($(sub).attr('href'));
    if (subLabel && subLabel !== label && !children.some((c) => c.label === subLabel && c.href === subHref)) {
      children.push({ label: subLabel, href: subHref });
    }
  });
  if (label) navItems.push({ label, href, children: children.slice(0, 18) });
});

const footerColumns = [];
$('.footer__block--links').each((_, block) => {
  const heading = $(block).find('.footer__block-title, p.h6, h2, h3').first().text().trim() || 'Explore';
  const links = $(block)
    .find('ul a')
    .map((__, a) => ({
      label: $(a).text().trim(),
      href: cleanHref($(a).attr('href')),
    }))
    .get()
    .filter((l) => l.label);
  footerColumns.push({ heading, links });
});

const footerTextBlock = $('.footer__block--text').first();
const footerAbout = {
  heading: footerTextBlock.find('.h6, h2, h3').first().text().trim() || 'About Gehen',
  text: footerTextBlock.find('.prose, p').last().text().replace(/\s+/g, ' ').trim() || '',
};

fs.writeFileSync(
  path.join(DATA_OUT_DIR, 'navigation.json'),
  JSON.stringify(
    {
      announcements: [...new Set(announcements)],
      logo: logoImg,
      navItems,
      footerColumns,
      footerAbout,
    },
    null,
    2
  ),
  'utf8'
);

// 3. Products & Collections Map
const productsMap = new Map();
const collectionsMap = new Map();

function upsertProduct(p) {
  if (!p || !p.handle) return;
  if (!productsMap.has(p.handle)) {
    productsMap.set(p.handle, p);
  } else {
    const existing = productsMap.get(p.handle);
    for (const img of p.images) {
      if (!existing.images.includes(img)) existing.images.push(img);
    }
    for (const ch of p.collectionHandles) {
      if (!existing.collectionHandles.includes(ch)) existing.collectionHandles.push(ch);
    }
  }
}

// Extract from index.html
$('product-card').each((_, el) => upsertProduct(extractProductCard($, el)));

// Extract collection cards from index.html
$('.collection-card').each((_, el) => {
  const $el = $(el);
  const href = cleanHref($el.attr('href') || $el.find('a').first().attr('href'));
  const handle = href.replace('/collections/', '').split('/')[0];
  if (!handle || handle === '') return;
  const title = $el.find('.collection-card__content, .h4, .h5, .h6, p').first().text().replace(/\s+/g, ' ').trim() || handle.replace(/-/g, ' ');
  const img = resolveAndCopyImage($el.find('img').first().attr('src'));
  if (!collectionsMap.has(handle)) {
    collectionsMap.set(handle, { handle, title, image: img, description: '' });
  }
});

// Parse the 3 mirrored collection HTML files
const mirroredCollections = ['saree', 'pattu-silks-sarees', 'tissue-sarees'];
for (const handle of mirroredCollections) {
  const filePath = path.join(SRC_ROOT, 'collections', `${handle}.html`);
  if (!fs.existsSync(filePath)) continue;
  const cHtml = fs.readFileSync(filePath, 'utf8');
  const $c = cheerio.load(cHtml);

  const title = $c('h1').first().text().trim() || handle.replace(/-/g, ' ');
  const bannerImg = resolveAndCopyImage($c('.collection-banner img, .page-header img').first().attr('src'));
  const desc = $c('.collection-banner__description, .prose').first().text().replace(/\s+/g, ' ').trim();

  const existing = collectionsMap.get(handle) || { handle, title, image: bannerImg, description: desc };
  existing.title = title;
  if (bannerImg) existing.image = bannerImg;
  if (desc) existing.description = desc;
  collectionsMap.set(handle, existing);

  $c('product-card').each((_, el) => upsertProduct(extractProductCard($c, el, handle)));
}

// Ensure all nav/homepage collection handles exist in collectionsMap
for (const nav of navItems) {
  for (const link of [nav, ...nav.children]) {
    if (link.href.startsWith('/collections/')) {
      const h = link.href.replace('/collections/', '').split('/')[0];
      if (h && !collectionsMap.has(h)) {
        collectionsMap.set(h, {
          handle: h,
          title: link.label,
          image: null,
          description: `Explore our curated ${link.label} collection crafted in pure Indian handloom weaves.`,
        });
      }
    }
  }
}

// 4. Homepage Sections Extraction
const slides = [];
$('.slideshow__slide').each((_, el) => {
  const $s = $(el);
  const imgs = $s.find('img').map((__, img) => resolveAndCopyImage($(img).attr('src'))).get().filter(Boolean);
  slides.push({
    desktopImage: imgs[0] || null,
    mobileImage: imgs[1] || imgs[0] || null,
    subheading: $s.find('.subheading, p.h6').first().text().trim(),
    heading: $s.find('.h1, h1, h2, .h0').first().text().trim(),
    ctaLabel: $s.find('a.button, .button').first().text().trim() || 'Shop Now',
    ctaHref: cleanHref($s.find('a').first().attr('href')),
  });
});

const featuredCollections = [];
$('.shopify-section--featured-collections').each((_, sec) => {
  const $sec = $(sec);
  const heading = $sec.find('.section-header h2, .section-header .h2, h2').first().text().trim();
  const subheading = $sec.find('.section-header .subheading').first().text().trim();
  const viewAllHref = cleanHref($sec.find('.section-header a[href*="collections/"]').first().attr('href'));
  const productHandles = $sec
    .find('product-card')
    .map((__, pc) => $(pc).attr('handle'))
    .get()
    .filter(Boolean);
  featuredCollections.push({
    id: $sec.attr('id'),
    heading,
    subheading,
    viewAllHref,
    productHandles: [...new Set(productHandles)],
  });
});

const scrollingItems = $('.shopify-section--scrolling-content')
  .find('p, span')
  .map((_, el) => $(el).text().trim())
  .get()
  .filter((t) => t.length > 2 && t.length < 120);

const collectionListSections = [];
$('.shopify-section--collection-list').each((_, sec) => {
  const $sec = $(sec);
  const heading = $sec.find('.section-header h2, .section-header .h2, h2').first().text().trim();
  const cards = [];
  $sec.find('.collection-card').each((__, card) => {
    const $card = $(card);
    const href = cleanHref($card.attr('href') || $card.find('a').first().attr('href'));
    const title = $card.find('.collection-card__content, .h4, .h5, .h6, p').first().text().replace(/\s+/g, ' ').trim();
    const img = resolveAndCopyImage($card.find('img').first().attr('src'));
    cards.push({ title, href, image: img });
  });
  collectionListSections.push({ id: $sec.attr('id'), heading, cards });
});

const mediaGridItems = [];
$('.shopify-section--media-grid .media-grid__item, .shopify-section--media-grid a').each((_, el) => {
  const $el = $(el);
  const img = resolveAndCopyImage($el.find('img').first().attr('src'));
  if (!img) return;
  const title = $el.find('.h3, .h4, .h5, p').first().text().trim();
  const href = cleanHref($el.attr('href') || $el.find('a').first().attr('href'));
  mediaGridItems.push({ image: img, title, href });
});

const imageWithTextOverlay = (() => {
  const $sec = $('.shopify-section--image-with-text-overlay').first();
  if (!$sec.length) return null;
  const imgs = $sec.find('img').map((_, img) => resolveAndCopyImage($(img).attr('src'))).get().filter(Boolean);
  return {
    desktopImage: imgs[0] || null,
    mobileImage: imgs[1] || imgs[0] || null,
    subheading: $sec.find('.subheading').first().text().trim(),
    heading: $sec.find('h2, .h1, .h2').first().text().trim(),
    text: $sec.find('.prose p').first().text().trim(),
    ctaLabel: $sec.find('a.button, .button').first().text().trim(),
    ctaHref: cleanHref($sec.find('a').first().attr('href')),
  };
})();

const logoList = $('.shopify-section--logo-list img')
  .map((_, img) => ({
    image: resolveAndCopyImage($(img).attr('src')),
    alt: $(img).attr('alt') || 'Featured partner',
  }))
  .get()
  .filter((x) => x.image);

const imagesWithTextScroll = (() => {
  const $sec = $('.shopify-section--images-with-text-scroll').first();
  if (!$sec.length) return null;
  const items = [];
  $sec.find('.images-with-text-scroll__text-item, .prose').each((_, el) => {
    const heading = $(el).find('h2, h3, .h2, .h3').first().text().trim();
    const text = $(el).find('p').last().text().trim();
    if (heading || text) items.push({ heading, text });
  });
  const images = $sec.find('img').map((_, img) => resolveAndCopyImage($(img).attr('src'))).get().filter(Boolean);
  return { images, items };
})();

const shopTheLook = (() => {
  const $sec = $('.shopify-section--shop-the-look').first();
  if (!$sec.length) return null;
  const heading = $sec.find('.section-header h2, h2').first().text().trim() || 'Look of this Week';
  const imgs = $sec.find('img').map((_, img) => resolveAndCopyImage($(img).attr('src'))).get().filter(Boolean);
  const linkedProductHandles = $sec
    .find('a[href*="products/"]')
    .map((_, a) => cleanHref($(a).attr('href')).replace('/products/', ''))
    .get()
    .filter(Boolean);
  return {
    heading,
    lookImage: imgs[0] || null,
    productHandles: [...new Set(linkedProductHandles)],
  };
})();

const textWithIcons = $('.text-with-icons__item')
  .map((_, el) => ({
    heading: $(el).find('.h6, p').first().text().trim(),
    text: $(el).find('.text-subdued, p').last().text().trim(),
  }))
  .get()
  .filter((x) => x.heading);

const footerBanner = (() => {
  const $sec = $('.shopify-section--image-with-text-block').first();
  if (!$sec.length) return null;
  return {
    image: resolveAndCopyImage($sec.find('img').first().attr('src')),
    heading: $sec.find('h2, .h2, .h3').first().text().trim(),
    text: $sec.find('.prose p').first().text().trim(),
    ctaLabel: $sec.find('a.button, .button').first().text().trim(),
    ctaHref: cleanHref($sec.find('a').first().attr('href')),
  };
})();

fs.writeFileSync(
  path.join(DATA_OUT_DIR, 'homepage.json'),
  JSON.stringify(
    {
      slides,
      featuredCollections,
      scrollingItems: [...new Set(scrollingItems)].slice(0, 8),
      collectionListSections,
      mediaGridItems: mediaGridItems.slice(0, 8),
      imageWithTextOverlay,
      logoList,
      imagesWithTextScroll,
      shopTheLook,
      textWithIcons,
      footerBanner,
    },
    null,
    2
  ),
  'utf8'
);

fs.writeFileSync(
  path.join(DATA_OUT_DIR, 'products.json'),
  JSON.stringify([...productsMap.values()], null, 2),
  'utf8'
);

fs.writeFileSync(
  path.join(DATA_OUT_DIR, 'collections.json'),
  JSON.stringify([...collectionsMap.values()], null, 2),
  'utf8'
);

console.log('Extraction complete!');
console.log('  Products:', productsMap.size);
console.log('  Collections:', collectionsMap.size);
console.log('  Copied images:', copiedImages.size);
console.log('  Slides:', slides.length);
console.log('  Featured collection sections:', featuredCollections.length);
console.log('  Collection list sections:', collectionListSections.length);
