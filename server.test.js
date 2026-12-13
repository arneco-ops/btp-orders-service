import assert from 'node:assert/strict';
import { once } from 'node:events';
import test from 'node:test';
import { ordersServer } from './server.js';

test('returns health and indexed orders for a confirmed order', async (context) => {
  const server = ordersServer([{ id: 'SO-1042', status: 'confirmed', shipping: { carrier: 'DHL' } }]);
  server.listen(0, '127.0.0.1');
  context.after(() => server.close());
  await once(server, 'listening');
  const origin = 'http://127.0.0.1:' + server.address().port;
  const health = await fetch(origin + '/healthz');
  assert.equal(health.status, 200);
  assert.equal(await health.text(), 'ok');
  const orders = await fetch(origin + '/orders');
  assert.equal(orders.status, 200);
  const [order] = await orders.json();
  assert.equal(order.id, 'SO-1042');
  assert.equal(order.status, 'confirmed');
});
