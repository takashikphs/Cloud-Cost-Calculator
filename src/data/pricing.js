export const VM_SIZES = [
  { id: 'small',  label: 'Small',   specs: '2 vCPU · 4 GB RAM'  },
  { id: 'medium', label: 'Medium',  specs: '4 vCPU · 8 GB RAM'  },
  { id: 'large',  label: 'Large',   specs: '8 vCPU · 16 GB RAM' },
  { id: 'xlarge', label: 'X-Large', specs: '16 vCPU · 32 GB RAM'},
];

export const LINE_ITEMS = [
  { id: 'vm',       label: 'Virtual Machines',   icon: '⚙' },
  { id: 'storage',  label: 'Block Storage',       icon: '💾' },
  { id: 'egress',   label: 'Egress / Bandwidth',  icon: '📤' },
  { id: 'database', label: 'Managed Database',    icon: '🗄' },
];

// Pricing based on public on-demand rates (us-east-1 / East US / us-central1, 2024)
export const PROVIDERS = {
  aws: {
    id: 'aws',
    name: 'AWS',
    fullName: 'Amazon Web Services',
    color: '#FF9900',
    dimColor: 'rgba(255,153,0,0.12)',
    vm: {
      small:  { price: 30.37,  instance: 't3.medium'  },
      medium: { price: 69.12,  instance: 'm5.large'   },
      large:  { price: 138.24, instance: 'm5.xlarge'  },
      xlarge: { price: 276.48, instance: 'm5.2xlarge' },
    },
    storage:  { price: 0.08,  service: 'EBS gp3 (per GB/mo)'          },
    egress:   { price: 0.09,  service: 'EC2 Data Transfer Out (per GB)'},
    database: { base: 49.28,  perGB: 0.115, service: 'RDS db.t3.medium + storage' },
  },
  azure: {
    id: 'azure',
    name: 'Azure',
    fullName: 'Microsoft Azure',
    color: '#0078D4',
    dimColor: 'rgba(0,120,212,0.12)',
    vm: {
      small:  { price: 30.37,  instance: 'B2s'     },
      medium: { price: 70.08,  instance: 'D2s v3'  },
      large:  { price: 140.16, instance: 'D4s v3'  },
      xlarge: { price: 280.32, instance: 'D8s v3'  },
    },
    storage:  { price: 0.10,  service: 'Managed Disk P10 (per GB/mo)'   },
    egress:   { price: 0.087, service: 'Outbound Data Transfer (per GB)' },
    database: { base: 74.19,  perGB: 0.115, service: 'Azure SQL GP 2 vCores + storage' },
  },
  gcp: {
    id: 'gcp',
    name: 'GCP',
    fullName: 'Google Cloud Platform',
    color: '#4285F4',
    dimColor: 'rgba(66,133,244,0.12)',
    vm: {
      small:  { price: 24.27,  instance: 'e2-medium'     },
      medium: { price: 48.54,  instance: 'e2-standard-2' },
      large:  { price: 97.09,  instance: 'e2-standard-4' },
      xlarge: { price: 194.18, instance: 'e2-standard-8' },
    },
    storage:  { price: 0.04,  service: 'Persistent Disk HDD (per GB/mo)' },
    egress:   { price: 0.08,  service: 'Network Egress (per GB)'          },
    database: { base: 46.02,  perGB: 0.17,  service: 'Cloud SQL n1-standard-1 + storage' },
  },
};
