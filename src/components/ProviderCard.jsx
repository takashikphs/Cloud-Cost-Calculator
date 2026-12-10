import { PROVIDERS, LINE_ITEMS } from '../data/pricing';
import { fmt } from '../utils/calculations';

function lineItemDetail(provider, item, inputs) {
  switch (item.id) {
    case 'vm':
      return `${inputs.vmCount} × ${provider.vm[inputs.vmSize].instance} @ ${fmt(provider.vm[inputs.vmSize].price)}/mo`;
    case 'storage':
      return `${inputs.storageGB} GB × $${provider.storage.price}/GB`;
    case 'egress':
      return `${inputs.egressGB} GB × $${provider.egress.price}/GB`;
    case 'database':
      return inputs.dbSizeGB > 0
        ? `Base ${fmt(provider.database.base)} + ${inputs.dbSizeGB} GB × $${provider.database.perGB}`
        : 'No database';
    default:
      return '';
  }
}

export default function ProviderCard({ provider, costs, inputs, enabledItems, isCheapest }) {
  const savings = isCheapest ? null : null; // only show badge on cheapest

  return (
    <div className="provider-card" style={{ borderTopColor: provider.color, borderTopWidth: 3 }}>
      <div className="provider-header" style={{ background: provider.dimColor }}>
        <div>
          <div className="provider-name" style={{ color: provider.color }}>{provider.name}</div>
          <div className="provider-fullname">{provider.fullName}</div>
        </div>
        {isCheapest && <span className="cheapest-badge">Lowest Cost</span>}
      </div>

      <table className="breakdown-table">
        <tbody>
          {LINE_ITEMS.map((item) => {
            const active = enabledItems[item.id];
            const cost   = costs[item.id];
            return (
              <tr key={item.id} className={`breakdown-row${active ? '' : ' row-disabled'}`}>
                <td className="item-cell">
                  <span className="item-icon">{item.icon}</span>
                  <div>
                    <span className="item-name">{item.label}</span>
                    {active && (
                      <span className="item-sub">
                        {lineItemDetail(provider, item, inputs)}
                      </span>
                    )}
                  </div>
                </td>
                <td className="item-cost-cell">
                  {active ? (
                    <span className="item-cost">{fmt(cost)}</span>
                  ) : (
                    <span className="item-cost disabled">—</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="total-row">
            <td className="total-label">Monthly Total</td>
            <td className="total-cost" style={{ color: provider.color }}>{fmt(costs.total)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
