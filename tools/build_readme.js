// Regenerate README.md from the site data: node tools/build_readme.js
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
global.window={};require(path.join(root,'data.js'));require(path.join(root,'timeline.js'));
const {papers,benchmarks,industry}=window.ATLAS;
const cell=s=>String(s).replace(/\|/g,'\\|');
const links=p=>[['paper','Paper'],['code','Code'],['project','Project'],['artifacts','Weights/Data']].filter(([k])=>p[k]).map(([k,l])=>`[${l}](${p[k]})`).join(' · ');
const byYear=a=>[...a].sort((x,y)=>y.year-x.year);
const table=(a,extra)=>`| Year | Work | ${extra} | Links |\n|---|---|---|---|\n`+byYear(a).map(p=>`| ${p.year} | **${cell(p.title)}**<br>${cell(p.description)} | ${cell(p.category)} | ${links(p)} |`).join('\n');
const core=papers.filter(p=>p.scope==='DIRECT'),rest=papers.filter(p=>p.scope!=='DIRECT');
const co=a=>a.map(i=>`- **${i.name}**: ${i.description} ${i.sources.map(s=>`[${s.label}](${s.url})`).join(' · ')}`).join('\n');
fs.writeFileSync(path.join(root,'README.md'),`# Awesome Long-Horizon Driving

A curated list of **long-horizon planning for autonomous driving**: end-to-end driving, route following, world models, vision-language-action (VLA) models, closed-loop benchmarks and industry progress.

**Website:** https://elenairene.github.io/awesome-long-horizon-driving/

<p>
  <a href="https://elenairene.github.io/awesome-long-horizon-driving/"><img src="https://img.shields.io/badge/Live%20site-Open%20the%20research%20atlas-315f49?style=for-the-badge" alt="Open the interactive site"></a>
  <a href="https://github.com/Elenairene/awesome-long-horizon-driving"><img src="https://img.shields.io/github/stars/Elenairene/awesome-long-horizon-driving?style=for-the-badge&label=Star" alt="Star on GitHub"></a>
</p>

<img src="figures/hero.svg" alt="Three difficulties of long-horizon planning: stay consistent, look further ahead, reach the destination." width="600">

## Contents

- [Why is long-horizon planning hard?](#why-is-long-horizon-planning-hard)
- [Milestones](#milestones)
- [Core work](#core-work)
- [Background reading](#background-reading)
- [Benchmarks](#benchmarks)
- [Industry](#industry)
- [Contributing](#contributing)

## Why is long-horizon planning hard?

The route turns right a few hundred metres ahead. A car that only plans the next few seconds can drive safely in the wrong lane until it is too late to turn.

1. **Stay consistent.** The plan is redone many times a second. It should not flip between choices, and small errors should not pile up.
2. **Look further ahead.** Errors grow as predictions reach further, and other road users may do many different things.
3. **Reach the destination.** Today's lane choice decides which turns are still possible later, so the route must shape the plan early.

## Milestones

| Year | Type | Milestone |
|---|---|---|
${window.MILESTONES.map(m=>`| ${m.year} | ${m.type} | **[${cell(m.title)}](${m.url})**<br>${cell(m.text)} |`).join('\n')}

## Core work

Long-duration planning is part of the problem these works set out to solve.

${table(core,'Type')}

## Background reading

Relevant planners, world models, language-action models and benchmarks that do not centre on long-horizon planning.

${table(rest,'Area')}

## Benchmarks

| Benchmark | Setting | Description |
|---|---|---|
${benchmarks.map(b=>`| [${b.name}](${b.url}) | ${b.tag} | ${cell(b.description)} |`).join('\n')}

## Industry

### Core

${co(industry.filter(i=>i.direct))}

### Related research

${co(industry.filter(i=>!i.direct))}

## Contributing

Missing a paper or a code link? Please open an issue or a pull request. Add an entry to \`papers\` in \`data.js\`, then run \`node tools/build_readme.js\`. Link official repositories only.

To preview the site locally: \`python3 -m http.server 8000\`, then open http://localhost:8000.

## Notes

This is an independently curated resource, not affiliated with the authors or companies listed. Summaries are mostly based on abstracts and may contain errors or omissions, and the list is not exhaustive. A missing code link does not mean the code is unavailable. Reported results have not been independently verified. Figures in \`figures/\` are original schematics, not figures from the papers. Third-party works remain subject to their owners' licenses.
`);
