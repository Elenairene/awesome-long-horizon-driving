/* Shared pure-HTML renderers used by both the browser (app.js) and the build-time
   prerender script (tools/build_site.js). No DOM access here. */
(function (root) {
  'use strict';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const link = (url, label) => url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>` : '';
  const figure = p => p.figure ? `<img class="paper-figure" src="${esc(p.figure)}" alt="${esc(p.figureAlt)}" loading="lazy">` : '';
  const links = p => `<div class="paper-links">${link(p.paper,'Paper')}${link(p.code,'Official code')}${link(p.project,'Project page')}${link(p.artifacts,'Weights / data')}</div>`;
  const mark = t => t === 'Industry research' ? '◆' : t === 'Benchmark' ? '□' : '○';

  const coreCard = p => `<article class="paper-card"><div class="paper-top"><span>${esc(p.year)}</span><span class="tag">${esc(p.category)}</span></div><h4>${esc(p.title)}</h4><p class="desc">${esc(p.description)}</p>${figure(p)}${links(p)}</article>`;
  const bgItem = p => `<details class="bg-item"><summary><span class="bg-year">${esc(p.year)}</span><span class="bg-title">${esc(p.title)}</span><span class="bg-cat">${esc(p.category)}</span></summary><div class="bg-body"><p>${esc(p.description)}</p>${figure(p)}${links(p)}</div></details>`;
  const benchmarkCard = b => `<article class="bench-card"><span class="tag">${esc(b.tag)}</span><h3>${esc(b.name)}</h3><p>${esc(b.description)}</p>${link(b.url,'Official source')}</article>`;
  const industryCard = i => `<article class="industry-card"><span class="tag">${esc(i.tag)}</span><h4>${esc(i.name)}</h4>${i.basis ? `<p class="basis">${esc(i.basis)}</p>` : ''}<p>${esc(i.description)}</p><div class="paper-links">${i.sources.map(s => link(s.url,s.label)).join('')}</div></article>`;
  const timelineHtml = milestones => {
    const years = [...new Set(milestones.map(m => m.year))].sort();
    return years.map(y => `<li class="timeline-item"><span class="timeline-year">${esc(y)}</span><span class="timeline-marker" aria-hidden="true"></span><div class="timeline-cards">${milestones.filter(m => m.year === y).map(m => `<div class="timeline-content"><span class="timeline-kind">${mark(m.type)} ${esc(m.type)}</span><h3><a href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">${esc(m.title)} ↗</a></h3><p>${esc(m.text)}</p></div>`).join('')}</div></li>`).join('');
  };
  const byYear = a => [...a].sort((x,y) => y.year - x.year);

  const api = { esc, link, figure, links, mark, coreCard, bgItem, benchmarkCard, industryCard, timelineHtml, byYear };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ATLAS_RENDER = api;
})(typeof window !== 'undefined' ? window : globalThis);
