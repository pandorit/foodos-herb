// Cloudflare Pages Function: GET /kosher-iherb/category (clean-URL form)
import { injectCategoryMeta } from './_lib/category-meta.js';

export async function onRequestGet(context) {
  return injectCategoryMeta(context);
}
