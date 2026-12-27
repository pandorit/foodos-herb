// Cloudflare Pages Function: GET /kosher-iherb/category.html (the form internal site links used)
import { injectCategoryMeta } from './_lib/category-meta.js';

export async function onRequestGet(context) {
  return injectCategoryMeta(context);
}
