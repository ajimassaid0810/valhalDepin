// libb/dummy-treasury.ts

export type TreasuryAsset = {
  id: string;
  name: string;
  category: 'road' | 'bridge' | 'building' | 'water' | 'energy';
  condition: 'normal' | 'warning' | 'critical';
  healthScore: number;
  lastUpdate: string;
  sensors: {
    traffic?: number;      // kendaraan per jam
    vibration?: number;    // m/s2
    temperature?: number;  // celcius
    humidity?: number;     // %
  };
  location: {
    lat: number;
    lng: number;
    address: string;
  };
};

export const dummyTreasury: TreasuryAsset[] = [
  {
    id: 'TR001',
    name: 'Jalan Raya Sudirman - Segmen 3',
    category: 'road',
    condition: 'normal',
    healthScore: 92,
    lastUpdate: '2025-01-10 14:22',
    sensors: { traffic: 3200, temperature: 34 },
    location: { lat: -6.21462, lng: 106.84513, address: 'Jakarta Pusat' }
  },

  {
    id: 'TR002',
    name: 'Jembatan Cikapundung',
    category: 'bridge',
    condition: 'warning',
    healthScore: 68,
    lastUpdate: '2025-01-10 14:10',
    sensors: { vibration: 4.2, humidity: 78 },
    location: { lat: -6.90389, lng: 107.61861, address: 'Bandung' }
  },

  {
    id: 'TR003',
    name: 'Gedung Arsip Nasional',
    category: 'building',
    condition: 'critical',
    healthScore: 41,
    lastUpdate: '2025-01-10 13:58',
    sensors: { temperature: 39, humidity: 89 },
    location: { lat: -6.17539, lng: 106.82715, address: 'Jakarta' }
  },

  {
    id: 'TR004',
    name: 'PLTS Nusa Penida',
    category: 'energy',
    condition: 'normal',
    healthScore: 95,
    lastUpdate: '2025-01-10 13:40',
    sensors: { temperature: 31 },
    location: { lat: -8.72795, lng: 115.5444, address: 'Bali' }
  }
];
