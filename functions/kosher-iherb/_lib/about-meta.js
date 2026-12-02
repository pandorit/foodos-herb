// Shared handler: injects the real "about" page text server-side, before the response
// reaches the client. Needed because about.html's body is normally filled entirely by
// client JavaScript (fetch of about_content.json) — a crawler that doesn't run JS
// (GPTBot, Google-Extended, ClaudeBot, PerplexityBot, and plain-HTTP tools in general)
// sees only "טוען תוכן..." and never the actual story, kashrus explanation, or the
// paragraph that identifies this site as a FOODOS community project. Mirrors exactly
// what the page's own client-side renderAbout() builds, so there is no mismatch once
// the client JS re-renders on top of it.
//
// Safe-by-default: any failure (fetch error, parse error, missing field) falls back to
// returning the original, unmodified response rather than breaking the page.

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildAboutHtml(data) {
  let html = '';
  (data.sections || []).forEach(sec => {
    html += `<h2>${esc(sec.heading)}</h2>`;
    (sec.body || []).forEach(p => { html += `<p>${esc(p)}</p>`; });
  });

  if (data.iherb_info) {
    html += `<div class="community-box">
      <h2>${esc(data.iherb_info.heading)}</h2>
      <p>${esc(data.iherb_info.body)}</p>
      <a href="${esc(data.iherb_info.link)}" class="community-btn">${esc(data.iherb_info.cta)}</a>
    </div>`;
  }

  html += `<p class="signoff">${esc(data.signoff.text)}<span class="name">${esc(data.signoff.name)}</span></p>`;

  if (data.community) {
    html += `<div class="community-box">
      <h2>${esc(data.community.heading)}</h2>
      <p>${esc(data.community.body)}</p>
      <div class="community-links">
        ${(data.community.links || []).map(l =>
          `<a href="${esc(l.url)}" target="_blank" rel="noopener" class="community-btn">${esc(l.label)}</a>`
        ).join('')}
      </div>
    </div>`;
  }

  return html;
}

export async function injectAboutMeta(context) {
  const { request, env } = context;
  const originResponse = await context.next();

  try {
    const contentType = originResponse.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) return originResponse;

    const url = new URL(request.url);
    const dataRes = await env.ASSETS.fetch(new URL('/kosher-iherb/data/about_content.json', url));
    if (!dataRes.ok) return originResponse;

    const data = await dataRes.json();
    const bodyHtml = buildAboutHtml(data);

    return new HTMLRewriter()
      .on('#about-title', { element(el) { el.setInnerContent(data.hero.title); } })
      .on('#about-subtitle', { element(el) { el.setInnerContent(data.hero.subtitle); } })
      .on('#about-container', { element(el) { el.setInnerContent(bodyHtml, { html: true }); } })
      .transform(originResponse);
  } catch (err) {
    console.error('about-meta injection failed:', err && err.stack || err);
    return originResponse;
  }
}
