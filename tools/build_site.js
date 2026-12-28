// Pre-render the site content into index.html so crawlers (Bing etc.) see real text
// without executing JavaScript. Run: node tools/build_site.js
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
global.window = {};
require(path.join(root, 'data.js'));
require(path.join(root, 'timeline.js'));
const R = require(path.join(root, 'render.js'));
const { papers, benchmarks, industry } = window.ATLAS;
const milestones = window.MILESTONES;

const core = R.byYear(papers.filter(p => p.scope === 'DIRECT'));
const rest = R.byYear(papers.filter(p => p.scope !== 'DIRECT'));
const categories = [...new Set(papers.map(p => p.category))].sort();
const options = '<option value="">All research areas</option>' + categories.map(c => `<option value="${R.esc(c)}">${R.esc(c)}</option>`).join('');

const slots = {
  'paper-count': String(papers.length),
  'result-count': `${papers.length} WORKS SHOWN`,
  'category-options': options,
  'core-count': String(core.length),
  'background-count': String(rest.length),
  'timeline-list': R.timelineHtml(milestones),
  'core-list': core.map(R.coreCard).join(''),
  'background-list': rest.map(R.bgItem).join(''),
  'benchmark-list': benchmarks.map(R.benchmarkCard).join(''),
  'industry-core': industry.filter(i => i.direct).map(R.industryCard).join(''),
  'industry-list': industry.filter(i => !i.direct).map(R.industryCard).join(''),
};

const file = path.join(root, 'index.html');
let html = fs.readFileSync(file, 'utf8');
let missing = [];
for (const [name, content] of Object.entries(slots)) {
  const re = new RegExp(`(<!-- prerender:${name} -->)[\\s\\S]*?(<!-- /prerender:${name} -->)`);
  if (!re.test(html)) { missing.push(name); continue; }
  html = html.replace(re, `$1${content}$2`);
}
if (missing.length) { console.error('Missing prerender markers:', missing.join(', ')); process.exit(1); }
fs.writeFileSync(file, html);
console.log(`Prerendered ${papers.length} papers, ${benchmarks.length} benchmarks, ${industry.length} industry entries, ${milestones.length} milestones into index.html`);
