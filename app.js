(() => {
  'use strict';
  const { papers, benchmarks, industry } = window.ATLAS;
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const link = (url, label) => url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>` : '';
  const category = $('category');
  [...new Set(papers.map(p => p.category))].sort().forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; category.append(o); });
  $('paper-count').textContent = papers.length;
  function render() {
    const q = $('search').value.trim().toLowerCase(), c = category.value, r = $('release').value;
    const rows = papers.filter(p => (!q || [p.title,p.year,p.category,p.description,p.scope].join(' ').toLowerCase().includes(q)) && (!c || p.category === c) && (!r || (r === 'code' ? !!p.code : !p.code)));
    $('result-count').textContent = `${rows.length} ${rows.length === 1 ? 'WORK' : 'WORKS'} SHOWN`;
    const core = rows.filter(p => p.scope === 'DIRECT').sort((x,y) => y.year - x.year);
    const rest = rows.filter(p => p.scope !== 'DIRECT').sort((x,y) => y.year - x.year);
    const links = p => `<div class="paper-links">${link(p.paper,'Paper')}${link(p.code,'Official code')}${link(p.project,'Project page')}${link(p.artifacts,'Weights / data')}</div>`;
    document.querySelector('.core').hidden = !core.length;
    document.querySelector('.background').hidden = !rest.length;
    $('no-results').hidden = rows.length > 0;
    const figure = p => p.figure ? `<img class="paper-figure" src="${esc(p.figure)}" alt="${esc(p.figureAlt)}" loading="lazy">` : '';
    $('core-count').textContent = core.length;
    $('background-count').textContent = rest.length;
    $('core-list').innerHTML = core.map(p => `<article class="paper-card"><div class="paper-top"><span>${esc(p.year)}</span><span class="tag">${esc(p.category)}</span></div><h4>${esc(p.title)}</h4><p class="desc">${esc(p.description)}</p>${figure(p)}${links(p)}</article>`).join('');
    $('background-list').innerHTML = rest.map(p => `<details class="bg-item"><summary><span class="bg-year">${esc(p.year)}</span><span class="bg-title">${esc(p.title)}</span><span class="bg-cat">${esc(p.category)}</span></summary><div class="bg-body"><p>${esc(p.description)}</p>${figure(p)}${links(p)}</div></details>`).join('');
  }
  ['search','category','release'].forEach(id => $(id).addEventListener(id === 'search' ? 'input' : 'change',render));
  $('reset').addEventListener('click',() => { $('search').value=''; category.value=''; $('release').value=''; render(); });
  const mark = t => t === 'Industry research' ? '◆' : t === 'Benchmark' ? '□' : '○';
  const years = [...new Set(window.MILESTONES.map(m => m.year))].sort();
  $('timeline-list').innerHTML = years.map(y => `<li class="timeline-item"><span class="timeline-year">${esc(y)}</span><span class="timeline-marker" aria-hidden="true"></span><div class="timeline-cards">${window.MILESTONES.filter(m => m.year === y).map(m => `<div class="timeline-content"><span class="timeline-kind">${mark(m.type)} ${esc(m.type)}</span><h3><a href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">${esc(m.title)} ↗</a></h3><p>${esc(m.text)}</p></div>`).join('')}</div></li>`).join('');
  $('benchmark-list').innerHTML = benchmarks.map(b => `<article class="bench-card"><span class="tag">${esc(b.tag)}</span><h3>${esc(b.name)}</h3><p>${esc(b.description)}</p>${link(b.url,'Official source')}</article>`).join('');
  const company = i => `<article class="industry-card"><span class="tag">${esc(i.tag)}</span><h4>${esc(i.name)}</h4>${i.basis ? `<p class="basis">${esc(i.basis)}</p>` : ''}<p>${esc(i.description)}</p><div class="paper-links">${i.sources.map(s => link(s.url,s.label)).join('')}</div></article>`;
  $('industry-core').innerHTML = industry.filter(i => i.direct).map(company).join('');
  $('industry-list').innerHTML = industry.filter(i => !i.direct).map(company).join('');
  render();
})();
