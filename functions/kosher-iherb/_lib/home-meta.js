// Shared handler: injects a real, server-rendered sample of products into the
// homepage's #product-grid before the response reaches the client. The client's
// own JS renders the full, interactive catalog over this the moment it loads, so
// human visitors never see a difference - this exists purely for crawlers that
// don't run JavaScript (GPTBot, Google-Extended, ClaudeBot, PerplexityBot, and
// Googlebot itself when it judges a page's static content before deciding
// whether to render it), which otherwise saw only empty ".skeleton-card" loading
// placeholders here - plausibly why the homepage kept getting crawled but never
// indexed even after the canonical/sitemap fixes.
//
// Deliberately NOT a pixel-perfect copy of the interactive card (buttons, likes,
// onclick handlers) - that duplicate markup would need to stay in sync with
// index.html's own buildCard() forever. Plain text content is all a crawler
// needs, and it's one simple template to maintain here.
//
// Safe-by-default: any failure (fetch error, parse error) falls back to
// returning the original, unmodified response rather than breaking the page.

const SAMPLE_SIZE = 40;

function extractProducts(jsText) {
  const code = jsText.replace(/^window\.FOODOS_PRODUCTS\s*=\s*/, '').replace(/;\s*$/, '');
  return JSON.parse(code);
}

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildProductSnippet(p) {
  const name = p.nameHe || p.name || '';
  const desc = (p.descNew || p.desc || '').substring(0, 200);
  const price = p.priceILS ? Number(p.priceILS).toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₪' : '';
  // Clean URL forms (no ".html") so these links don't add to the .html/clean-URL
  // duplication Search Console already shows for category pages reached via
  // other, older internal links elsewhere on the site.
  const productUrl = 'product?id=' + p.id;
  // category page already accepts the raw Hebrew category name via ?cat= as a
  // back-compat fallback (alongside the newer English slug), so linking with it
  // directly here needs no duplicate of index.html's slug table.
  const brandUrl = 'brand?b=' + encodeURIComponent(p.brand || '');
  const catUrl = 'category?cat=' + encodeURIComponent(p.cat || '');
  return `<div class="card-body">
    <div class="card-brand-row"><a href="${brandUrl}" class="card-brand-link">${esc(p.brand)}</a><a href="${catUrl}" class="card-cat-link">${esc(p.cat)}</a></div>
    <div class="card-name">${esc(name)}</div>
    ${desc ? `<div class="card-desc-txt">${esc(desc)}</div>` : ''}
    ${price ? `<div class="card-price-row"><span class="card-price">${esc(price)}</span></div>` : ''}
    <div class="card-actions"><a href="${productUrl}" class="card-btn-outline">לדף המוצר המלא ←</a></div>
  </div>`;
}

export async function injectHomeMeta(context) {
  const { request, env } = context;
  const originResponse = await context.next();

  try {
    const contentType = originResponse.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) return originResponse;

    const url = new URL(request.url);
    const [baseRes, overrideRes] = await Promise.all([
      env.ASSETS.fetch(new URL('/kosher-iherb/data/products-data.js', url)),
      env.ASSETS.fetch(new URL('/kosher-iherb/data/products_explained_human_descriptions.json', url)),
    ]);
    if (!baseRes.ok) return originResponse;

    const baseProducts = extractProducts(await baseRes.text());
    const overrideProducts = overrideRes.ok ? JSON.parse(await overrideRes.text()) : [];
    const overrideMap = new Map(overrideProducts.map(p => [String(p.id), p]));
    // Same merge as the client's own initProducts(), so the counts below match
    // exactly what a real visitor's browser would eventually compute itself.
    const allProducts = baseProducts
      .filter(p => !p.suspended)
      .map(p => overrideMap.has(String(p.id)) ? Object.assign({}, p, overrideMap.get(String(p.id))) : p);
    overrideProducts.forEach(p => { if (!allProducts.find(b => String(b.id) === String(p.id))) allProducts.push(p); });

    if (!allProducts.length) return originResponse;

    const products = allProducts.filter(p => p.available !== false).slice(0, SAMPLE_SIZE);
    const html = products.map(buildProductSnippet).join('\n');

    const totalCount = allProducts.length;
    const catCount = new Set(allProducts.map(p => p.cat).filter(Boolean)).size;
    const certCount = new Set(allProducts.map(p => p.cert).filter(c => c && c !== 'כלי מטבח')).size;

    return new HTMLRewriter()
      .on('#product-grid', { element(el) { el.setInnerContent(html, { html: true }); } })
      .on('#stat-products', { element(el) { el.setInnerContent(totalCount + '+'); } })
      .on('#stat-cats', { element(el) { el.setInnerContent(String(catCount)); } })
      .on('#stat-certs', { element(el) { el.setInnerContent(String(certCount)); } })
      .transform(originResponse);
  } catch (err) {
    console.error('home-meta injection failed:', err && err.stack || err);
    return originResponse;
  }
}
