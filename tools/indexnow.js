// Notify Bing (IndexNow) that the site changed. Run AFTER pushing to GitHub Pages:
//   node tools/indexnow.js
// Requires the <key>.txt file in the repo root to be live on the site.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const keyFile = fs.readdirSync(root).find(f => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) { console.error('No IndexNow key file found'); process.exit(1); }
const key = keyFile.replace(/\.txt$/, '');
const host = 'elenairene.github.io';
const url = 'https://elenairene.github.io/awesome-long-horizon-driving/';
(async () => {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation: `https://${host}/awesome-long-horizon-driving/${keyFile}`, urlList: [url] })
  });
  console.log('IndexNow status:', res.status, res.statusText);
})();
