// Cloudflare Pages Function: GET /kosher-iherb/brand (clean-URL form)
import { injectBrandMeta } from './_lib/brand-meta.js';

export async function onRequestGet(context) {
  return injectBrandMeta(context);
}
