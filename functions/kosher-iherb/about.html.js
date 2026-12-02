// Cloudflare Pages Function: GET /kosher-iherb/about.html (the form internal site links use)
import { injectAboutMeta } from './_lib/about-meta.js';

export async function onRequestGet(context) {
  return injectAboutMeta(context);
}
