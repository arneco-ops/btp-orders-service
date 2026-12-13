import assert from 'node:assert/strict';
import test from 'node:test';
import { indexOrders } from './orders.js';

test("Returns null for a pending order without shipping", () => {
  const orders = indexOrders([{ id: "SO-1043", status: 'pending' }]);
  assert.deepEqual(orders, [{ id: "SO-1043", status: 'pending', carrier: null }]);
});
