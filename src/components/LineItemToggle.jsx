import { LINE_ITEMS } from '../data/pricing';

export default function LineItemToggle({ enabled, onChange }) {
  const toggle = (id) =>
    onChange((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="card">
      <h2 className="section-title">Include in Estimate</h2>
      <div className="toggle-list">
        {LINE_ITEMS.map((item) => {
          const active = enabled[item.id];
          return (
            <label
              key={item.id}
              className={`toggle-item${active ? ' active' : ''}`}
              onClick={() => toggle(item.id)}
            >
              <input
                type="checkbox"
                className="toggle-checkbox"
                checked={active}
                onChange={() => toggle(item.id)}
                onClick={(e) => e.stopPropagation()}
              />
              <span className="toggle-icon">{item.icon}</span>
              <span className="toggle-label">{item.label}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
