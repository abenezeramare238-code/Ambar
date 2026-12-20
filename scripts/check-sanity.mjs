// Usage: npm run check:sanity   (reads NEXT_PUBLIC_SANITY_PROJECT_ID from .env.local)
import fs from 'node:fs';
import https from 'node:https';
import dns from 'node:dns/promises';

function env(name) {
  if (process.env[name]) return process.env[name];
  for (const f of ['.env.local', '.env']) {
    try {
      const m = fs.readFileSync(f, 'utf8').match(new RegExp(`^${name}=(.*)$`, 'm'));
      if (m && m[1].trim()) return m[1].trim().replace(/^["']|["']$/g, '');
    } catch {}
  }
  return '';
}

const id = process.argv[2] || env('NEXT_PUBLIC_SANITY_PROJECT_ID');
const dataset = env('NEXT_PUBLIC_SANITY_DATASET') || 'production';
if (!id) { console.error('No project ID. Set NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local or pass it as an argument.'); process.exit(1); }

const targets = [
  ['Internet (example.com)', 'example.com', '/'],
  ['Sanity API', `${id}.api.sanity.io`, `/v2024-10-01/data/query/${dataset}?query=*%5B0%5D`],
  ['Sanity CDN API', `${id}.apicdn.sanity.io`, `/v2024-10-01/data/query/${dataset}?query=*%5B0%5D`],
];

function probe(host, p) {
  return new Promise((resolve) => {
    const t0 = Date.now();
    const req = https.get({ host, path: p, timeout: 15000, family: 4 }, (res) => {
      res.resume();
      resolve(`HTTP ${res.statusCode} in ${Date.now() - t0} ms`);
    });
    req.on('timeout', () => { req.destroy(); resolve('TIMEOUT after 15 s'); });
    req.on('error', (e) => resolve(`ERROR ${e.code || e.message}`));
  });
}

console.log(`Node ${process.version} | project ${id} | dataset ${dataset}`);
if (process.env.HTTPS_PROXY || process.env.HTTP_PROXY) console.log(`Proxy env set: ${process.env.HTTPS_PROXY || process.env.HTTP_PROXY} (this test does not use it)`);
for (const [name, host, p] of targets) {
  let ips = '';
  try { ips = (await dns.lookup(host, { all: true })).map((a) => a.address).join(', '); } catch (e) { ips = `DNS failed (${e.code})`; }
  console.log(`\n${name}\n  host: ${host}\n  DNS : ${ips}\n  GET : ${await probe(host, p)}`);
}
console.log('\nHTTP 200 = reachable. HTTP 404/401 still means the host is reachable (check the project ID/dataset).');
console.log('TIMEOUT/ERROR on Sanity but fine on example.com = your network blocks or throttles Sanity from Node.');
