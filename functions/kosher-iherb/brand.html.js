// Cloudflare Pages Function: GET /kosher-iherb/brand.html (the form internal site links used)
import { injectBrandMeta } from './_lib/brand-meta.js';

export async function onRequestGet(context) {
  return injectBrandMeta(context);
}
