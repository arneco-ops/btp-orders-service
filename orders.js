export function indexOrders(records) {
  return records.map(({ id, status }) => ({ id, status }));
}
