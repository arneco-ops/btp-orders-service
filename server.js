import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';
import { indexOrders } from './orders.js';

export function ordersServer(records) {
  const orders = JSON.stringify(indexOrders(records));
  return createServer((request, response) => {
    const path = new URL(request.url, 'http://localhost').pathname;
    if (request.method === 'GET' && path === '/healthz') {
      response.writeHead(200, { 'content-type': 'text/plain' }).end('ok');
    } else if (request.method === 'GET' && path === '/orders') {
      response.writeHead(200, { 'content-type': 'application/json' }).end(orders);
    } else {
      response.writeHead(404).end();
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const records = JSON.parse(readFileSync(new URL('./data/orders.json', import.meta.url), 'utf8'));
    ordersServer(records).listen(Number(process.env.PORT ?? 8080));
  } catch (error) {
    const releaseFile = new URL('./.release', import.meta.url);
    let release = 'unknown';
    try {
      const candidate = readFileSync(releaseFile, 'utf8').trim();
      if (/^[0-9a-f]{40}$/.test(candidate)) release = candidate;
    } catch (readError) {
      if (readError.code !== 'ENOENT') throw readError;
    }
    const report = { event: 'orders.startup_failed', trace_id: randomUUID(), release, stack: error.stack };
    process.stderr.write(JSON.stringify(report) + '\n', () => process.exit(1));
  }
}
