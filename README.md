# Cloud Cost Calculator

A frontend-only React app that estimates and compares monthly cloud infrastructure costs across **AWS**, **Azure**, and **GCP** side by side.

## Features

- Input virtual machine count and size, block storage, egress, and managed database size
- Hardcoded but realistic on-demand pricing for all three providers
- Stacked bar chart (Recharts) comparing total monthly costs
- Toggle individual line items (VMs, Storage, Egress, Database) on/off
- Per-provider cost breakdown table with instance/service details
- Dark theme, fully client-side — no backend required

## Pricing data

| | AWS | Azure | GCP |
|---|---|---|---|
| Small VM (2 vCPU / 4 GB) | t3.medium – $30.37/mo | B2s – $30.37/mo | e2-medium – $24.27/mo |
| Medium VM (4 vCPU / 8 GB) | m5.large – $69.12/mo | D2s v3 – $70.08/mo | e2-standard-2 – $48.54/mo |
| Large VM (8 vCPU / 16 GB) | m5.xlarge – $138.24/mo | D4s v3 – $140.16/mo | e2-standard-4 – $97.09/mo |
| X-Large VM (16 vCPU / 32 GB) | m5.2xlarge – $276.48/mo | D8s v3 – $280.32/mo | e2-standard-8 – $194.18/mo |
| Block Storage | EBS gp3 $0.08/GB | Managed Disk $0.10/GB | Persistent Disk $0.04/GB |
| Egress | $0.09/GB | $0.087/GB | $0.08/GB |
| Managed DB | RDS db.t3.medium $49.28 + $0.115/GB | Azure SQL GP 2vC $74.19 + $0.115/GB | Cloud SQL n1-std-1 $46.02 + $0.17/GB |

> Prices reflect 2024 public on-demand rates: us-east-1 / East US / us-central1.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Production build

```bash
npm run build        # outputs to dist/
npm run preview      # serves dist/ on port 3000
```

## Docker

### Build and run

```bash
docker build -t cloud-cost-calc .
docker run -p 3000:3000 cloud-cost-calc
```

Open [http://localhost:3000](http://localhost:3000).

### docker compose (optional)

```yaml
services:
  app:
    build: .
    ports:
      - "3000:3000"
    restart: unless-stopped
```

## Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Build tool / dev server |
| Recharts 2 | Bar chart visualisation |
| Nginx 1.27 | Serves the built app in Docker |

## Updating prices

Edit `src/data/pricing.js`. All calculations derive automatically from the `PROVIDERS` constant — no other files need changing.
