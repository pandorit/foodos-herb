// Shared handler: injects the real per-brand canonical tag server-side. Same rationale
// as category-meta.js - brand.html only set this via client JS until now.

export async function injectBrandMeta(context) {
  const { request } = context;
  const originResponse = await context.next();

  try {
    const contentType = originResponse.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) return originResponse;

    const url = new URL(request.url);
    const brand = url.searchParams.get('b');
    if (!brand) return originResponse;

    const canonicalUrl = 'https://online.foodos.co.il/kosher-iherb/brand?b=' + encodeURIComponent(brand);

    return new HTMLRewriter()
      .on('link#canonical', { element(el) { el.setAttribute('href', canonicalUrl); } })
      .transform(originResponse);
  } catch (err) {
    console.error('brand-meta injection failed:', err && err.stack || err);
    return originResponse;
  }
}
