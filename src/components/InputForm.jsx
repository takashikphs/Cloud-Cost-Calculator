import { VM_SIZES } from '../data/pricing';

export default function InputForm({ inputs, onChange }) {
  const set = (field) => (e) => {
    const val = field === 'vmSize' ? e.target.value : Math.max(0, Number(e.target.value));
    onChange((prev) => ({ ...prev, [field]: val }));
  };

  const selectedSize = VM_SIZES.find((s) => s.id === inputs.vmSize);

  return (
    <div className="card">
      <h2 className="section-title">Infrastructure Requirements</h2>
      <div className="form-grid">

        <div className="form-group">
          <label className="form-label">Number of VMs</label>
          <input
            type="number"
            className="form-input"
            min={0}
            max={500}
            value={inputs.vmCount}
            onChange={set('vmCount')}
          />
        </div>

        <div className="form-group">
          <label className="form-label">VM Size</label>
          <select className="form-select" value={inputs.vmSize} onChange={set('vmSize')}>
            {VM_SIZES.map((s) => (
              <option key={s.id} value={s.id}>{s.label} — {s.specs}</option>
            ))}
          </select>
          {selectedSize && <span className="form-hint">{selectedSize.specs}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Block Storage (GB)</label>
          <input
            type="number"
            className="form-input"
            min={0}
            step={10}
            value={inputs.storageGB}
            onChange={set('storageGB')}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Egress / Bandwidth (GB)</label>
          <input
            type="number"
            className="form-input"
            min={0}
            step={10}
            value={inputs.egressGB}
            onChange={set('egressGB')}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Database Storage (GB)</label>
          <input
            type="number"
            className="form-input"
            min={0}
            step={10}
            value={inputs.dbSizeGB}
            onChange={set('dbSizeGB')}
          />
          <span className="form-hint">0 = no managed DB</span>
        </div>

      </div>
    </div>
  );
}
