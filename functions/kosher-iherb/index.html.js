// Cloudflare Pages Function: GET /kosher-iherb/index.html (the form internal site links use)
import { injectHomeMeta } from './_lib/home-meta.js';

export async function onRequestGet(context) {
  return injectHomeMeta(context);
}
