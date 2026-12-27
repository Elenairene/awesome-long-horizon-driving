# Long/Drive: long-horizon planning for autonomous driving

A curated overview of research on **long-horizon planning for autonomous driving**: papers, benchmarks and industry progress, organised in one place.

**Website:** https://elenairene.github.io/awesome-long-horizon-driving/

<img src="figures/hero.svg" alt="Three difficulties of long-horizon planning: stay consistent, look further ahead, reach the destination." width="600">

## What is on the site

- **The problem:** why planning beyond the next few seconds is hard.
- **Milestones:** a timeline of academic research, industry research and benchmarks.
- **Research papers:** searchable, split into core work and background reading, with links to papers, code and project pages.
- **Benchmarks and industry:** evaluation protocols and public industry material.

**Core work** means long-duration planning is part of the problem the paper sets out to solve. Other relevant work is listed as background.

## Run locally

No build step or dependencies:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Contributing

Missing a paper or a code link? Please open an issue or a pull request. Add an entry to `papers` in `data.js`:

```js
{year:'2026', title:'Name: Title', category:'Long-horizon method', scope:'DIRECT',
 description:'One sentence on what it does.',
 paper:'https://arxiv.org/abs/...', code:'https://github.com/...', project:'https://...'}
```

`scope` is `DIRECT` for core work (category `Long-horizon method` or `Benchmark & evaluation`), otherwise `RELATED` or `FOUNDATION`. Link official repositories only.

## Notes

This is an independently curated resource, not affiliated with the authors or companies listed. Summaries are mostly based on abstracts and may contain errors or omissions, and the list is not exhaustive. A missing code link does not mean the code is unavailable. Reported results have not been independently verified. Figures in `figures/` are original schematics, not figures from the papers. Third-party works remain subject to their owners' licenses.
