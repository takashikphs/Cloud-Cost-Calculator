import { useState, useMemo } from 'react';
import InputForm from './components/InputForm';
import LineItemToggle from './components/LineItemToggle';
import ComparisonChart from './components/ComparisonChart';
import ProviderCard from './components/ProviderCard';
import { calculateCosts, getCheapestProvider, fmt } from './utils/calculations';
import { PROVIDERS } from './data/pricing';

const DEFAULT_INPUTS = {
  vmCount:   3,
  vmSize:    'medium',
  storageGB: 500,
  egressGB:  100,
  dbSizeGB:  100,
};

const DEFAULT_ENABLED = {
  vm:       true,
  storage:  true,
  egress:   true,
  database: true,
};

export default function App() {
  const [inputs,       setInputs]       = useState(DEFAULT_INPUTS);
  const [enabledItems, setEnabledItems] = useState(DEFAULT_ENABLED);

  const costs    = useMemo(() => calculateCosts(inputs, enabledItems), [inputs, enabledItems]);
  const cheapest = useMemo(() => getCheapestProvider(costs), [costs]);

  const cheapestProvider = PROVIDERS[cheapest];
  const cheapestSavings  = Object.values(costs)
    .map((c) => c.total)
    .reduce((max, t) => Math.max(max, t), 0) - costs[cheapest].total;

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="header-logo">
            <svg className="logo-svg" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 20a6 6 0 01.6-2.6A7 7 0 1022.9 16H23a5 5 0 110 10H7a4 4 0 01-1-7.9z"
                fill="#58a6ff" fillOpacity=".9"/>
            </svg>
            <div>
              <h1 className="header-title">Cloud Cost Calculator</h1>
              <p className="header-subtitle">Compare AWS · Azure · GCP on-demand monthly estimates</p>
            </div>
          </div>
          <div className="header-summary">
            <span className="summary-label">Lowest estimate</span>
            <span className="summary-provider" style={{ color: cheapestProvider.color }}>
              {cheapestProvider.name}
            </span>
            <span className="summary-cost">{fmt(costs[cheapest].total)}<span className="summary-mo">/mo</span></span>
            {cheapestSavings > 0.5 && (
              <span className="summary-savings">saves {fmt(cheapestSavings)}</span>
            )}
          </div>
        </div>
      </header>

      <main className="main">
        <div className="controls-row">
          <InputForm inputs={inputs} onChange={setInputs} />
          <LineItemToggle enabled={enabledItems} onChange={setEnabledItems} />
        </div>

        <section className="card chart-section">
          <h2 className="section-title">Monthly Cost Comparison</h2>
          <ComparisonChart costs={costs} enabledItems={enabledItems} cheapest={cheapest} />
        </section>

        <div className="providers-grid">
          {Object.values(PROVIDERS).map((provider) => (
            <ProviderCard
              key={provider.id}
              provider={provider}
              costs={costs[provider.id]}
              inputs={inputs}
              enabledItems={enabledItems}
              isCheapest={cheapest === provider.id}
            />
          ))}
        </div>
      </main>

      <footer className="footer">
        Prices based on public on-demand rates (us-east-1 / East US / us-central1). No Reserved or Spot pricing applied.
        Estimates only — actual costs may vary. Data reflects 2024 pricing.
      </footer>
    </div>
  );
}
