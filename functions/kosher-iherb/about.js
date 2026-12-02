// Cloudflare Pages Function: GET /kosher-iherb/about (clean-URL form)
import { injectAboutMeta } from './_lib/about-meta.js';

export async function onRequestGet(context) {
  return injectAboutMeta(context);
}
