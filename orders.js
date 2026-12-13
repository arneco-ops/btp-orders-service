export function indexOrders(records) {
  return records.map(({ id, status, shipping }) => ({
    id,
    status,
    carrier: shipping?.carrier ?? null
  }));
}
