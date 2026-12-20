// Cloudflare Pages Function: GET /kosher-iherb/ (the homepage/directory root)
import { injectHomeMeta } from './_lib/home-meta.js';

export async function onRequestGet(context) {
  return injectHomeMeta(context);
}
