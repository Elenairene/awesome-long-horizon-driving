(() => {
  'use strict';
  const { papers, benchmarks, industry } = window.ATLAS;
  const R = window.ATLAS_RENDER;
  const $ = id => document.getElementById(id);
  const category = $('category');
  [...new Set(papers.map(p => p.category))].sort().forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; category.append(o); });
  $('paper-count').textContent = papers.length;
  function render() {
    const q = $('search').value.trim().toLowerCase(), c = category.value, r = $('release').value;
    const rows = papers.filter(p => (!q || [p.title,p.year,p.category,p.description,p.scope].join(' ').toLowerCase().includes(q)) && (!c || p.category === c) && (!r || (r === 'code' ? !!p.code : !p.code)));
    $('result-count').textContent = `${rows.length} ${rows.length === 1 ? 'WORK' : 'WORKS'} SHOWN`;
    const core = R.byYear(rows.filter(p => p.scope === 'DIRECT'));
    const rest = R.byYear(rows.filter(p => p.scope !== 'DIRECT'));
    document.querySelector('.core').hidden = !core.length;
    document.querySelector('.background').hidden = !rest.length;
    $('no-results').hidden = rows.length > 0;
    $('core-count').textContent = core.length;
    $('background-count').textContent = rest.length;
    $('core-list').innerHTML = core.map(R.coreCard).join('');
    $('background-list').innerHTML = rest.map(R.bgItem).join('');
  }
  ['search','category','release'].forEach(id => $(id).addEventListener(id === 'search' ? 'input' : 'change',render));
  $('reset').addEventListener('click',() => { $('search').value=''; category.value=''; $('release').value=''; render(); });
  $('timeline-list').innerHTML = R.timelineHtml(window.MILESTONES);
  $('benchmark-list').innerHTML = benchmarks.map(R.benchmarkCard).join('');
  $('industry-core').innerHTML = industry.filter(i => i.direct).map(R.industryCard).join('');
  $('industry-list').innerHTML = industry.filter(i => !i.direct).map(R.industryCard).join('');
  render();
})();
