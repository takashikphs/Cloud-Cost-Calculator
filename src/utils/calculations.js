import { PROVIDERS } from '../data/pricing';

export function calculateCosts(inputs, enabledItems) {
  const { vmCount, vmSize, storageGB, egressGB, dbSizeGB } = inputs;
  const results = {};

  for (const [id, provider] of Object.entries(PROVIDERS)) {
    const vm       = enabledItems.vm       ? vmCount * provider.vm[vmSize].price                               : 0;
    const storage  = enabledItems.storage  ? storageGB * provider.storage.price                                : 0;
    const egress   = enabledItems.egress   ? egressGB  * provider.egress.price                                 : 0;
    const database = enabledItems.database && dbSizeGB > 0
      ? provider.database.base + dbSizeGB * provider.database.perGB
      : 0;

    results[id] = { vm, storage, egress, database, total: vm + storage + egress + database };
  }

  return results;
}

export function getCheapestProvider(costs) {
  return Object.entries(costs).reduce(
    (minId, [id, c]) => (c.total < costs[minId].total ? id : minId),
    Object.keys(costs)[0]
  );
}

export function fmt(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
