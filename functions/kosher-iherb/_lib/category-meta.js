// Shared handler: injects the real per-category canonical tag server-side, before the
// response reaches the client. category.html only set this via client JS until now, so
// a non-JS crawler (or Googlebot's own static-content pass) saw the same placeholder
// canonical on every category - plausibly part of why Search Console's Pages report
// showed a "duplicate without user-selected canonical" bucket.
//
// No product data fetch needed: the canonical URL is fully determined by the request's
// own query string, so this is pure URL rewriting - safe-by-default, any failure falls
// back to the original response.

export async function injectCategoryMeta(context) {
  const { request } = context;
  const originResponse = await context.next();

  try {
    const contentType = originResponse.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) return originResponse;

    const url = new URL(request.url);
    const cat = url.searchParams.get('cat');
    if (!cat) return originResponse;

    const canonicalUrl = 'https://online.foodos.co.il/kosher-iherb/category?cat=' + encodeURIComponent(cat);

    return new HTMLRewriter()
      .on('link#canonical', { element(el) { el.setAttribute('href', canonicalUrl); } })
      .transform(originResponse);
  } catch (err) {
    console.error('category-meta injection failed:', err && err.stack || err);
    return originResponse;
  }
}
