export interface Asset {
  id: string;
  name: string;
  type: 'land' | 'building' | 'infrastructure' | 'energy';
  status: 'verified' | 'pending' | 'rejected';
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  ownership: string;
  value: string;
  lastVerified: string;
  verifiedBy: number; // jumlah node yang verify
  image?: string;
  description: string;
}

export const dummyAssets: Asset[] = [
  {
    id: 'asset-001',
    name: 'Gedung BUMN Tower',
    type: 'building',
    status: 'verified',
    location: {
      lat: -6.2088,
      lng: 106.8456,
      address: 'Jl. Sudirman, Jakarta Pusat'
    },
    ownership: 'BUMN Indonesia',
    value: 'Rp 500 Miliar',
    lastVerified: '2024-11-15',
    verifiedBy: 12,
    description: 'Kantor pusat BUMN dengan 20 lantai, dilengkapi fasilitas modern'
  },
  {
    id: 'asset-002',
    name: 'Tanah Negara Blok A',
    type: 'land',
    status: 'verified',
    location: {
      lat: -6.1751,
      lng: 106.8650,
      address: 'Kelapa Gading, Jakarta Utara'
    },
    ownership: 'Kementerian ATR/BPN',
    value: 'Rp 150 Miliar',
    lastVerified: '2024-11-14',
    verifiedBy: 8,
    description: 'Lahan seluas 5 hektar untuk pembangunan fasilitas publik'
  },
  {
    id: 'asset-003',
    name: 'Jembatan Merah',
    type: 'infrastructure',
    status: 'verified',
    location: {
      lat: -6.1944,
      lng: 106.8229,
      address: 'Kemayoran, Jakarta Pusat'
    },
    ownership: 'Dinas PU Jakarta',
    value: 'Rp 80 Miliar',
    lastVerified: '2024-11-13',
    verifiedBy: 15,
    description: 'Jembatan penghubung dengan panjang 500 meter'
  },
  {
    id: 'asset-004',
    name: 'PLTS Rooftop',
    type: 'energy',
    status: 'pending',
    location: {
      lat: -6.2615,
      lng: 106.7810,
      address: 'Ciputat, Tangerang Selatan'
    },
    ownership: 'PLN',
    value: 'Rp 25 Miliar',
    lastVerified: '2024-11-10',
    verifiedBy: 2,
    description: 'Panel surya dengan kapasitas 2 MW'
  },
  {
    id: 'asset-005',
    name: 'Gedung Pemerintahan Daerah',
    type: 'building',
    status: 'verified',
    location: {
      lat: -6.3002,
      lng: 106.7347,
      address: 'BSD City, Tangerang'
    },
    ownership: 'Pemda Tangerang Selatan',
    value: 'Rp 200 Miliar',
    lastVerified: '2024-11-12',
    verifiedBy: 10,
    description: 'Kantor pelayanan publik 8 lantai'
  },
  {
    id: 'asset-006',
    name: 'Lahan Industri Zona B',
    type: 'land',
    status: 'verified',
    location: {
      lat: -6.4025,
      lng: 106.7942,
      address: 'Serpong, Tangerang Selatan'
    },
    ownership: 'Kementerian Perindustrian',
    value: 'Rp 300 Miliar',
    lastVerified: '2024-11-11',
    verifiedBy: 9,
    description: 'Kawasan industri seluas 10 hektar'
  },
  {
    id: 'asset-007',
    name: 'Jalan Tol Akses',
    type: 'infrastructure',
    status: 'verified',
    location: {
      lat: -6.3361,
      lng: 106.9447,
      address: 'Cibubur, Jakarta Timur'
    },
    ownership: 'Kementerian PUPR',
    value: 'Rp 1.2 Triliun',
    lastVerified: '2024-11-09',
    verifiedBy: 18,
    description: 'Jalan tol sepanjang 15 km'
  },
  {
    id: 'asset-008',
    name: 'Pembangkit Listrik Mini',
    type: 'energy',
    status: 'verified',
    location: {
      lat: -6.1255,
      lng: 106.6533,
      address: 'Tangerang Kota'
    },
    ownership: 'PLN',
    value: 'Rp 50 Miliar',
    lastVerified: '2024-11-08',
    verifiedBy: 7,
    description: 'Pembangkit listrik tenaga gas 5 MW'
  },
  {
    id: 'asset-009',
    name: 'Kantor Pelayanan Terpadu',
    type: 'building',
    status: 'pending',
    location: {
      lat: -6.2297,
      lng: 106.6890,
      address: 'Grogol, Jakarta Barat'
    },
    ownership: 'Pemda DKI Jakarta',
    value: 'Rp 120 Miliar',
    lastVerified: '2024-11-07',
    verifiedBy: 3,
    description: 'Gedung layanan publik 5 lantai (dalam konstruksi)'
  },
  {
    id: 'asset-010',
    name: 'Terminal Bus Terpadu',
    type: 'infrastructure',
    status: 'verified',
    location: {
      lat: -6.1618,
      lng: 106.8994,
      address: 'Pulogadung, Jakarta Timur'
    },
    ownership: 'Dinas Perhubungan DKI',
    value: 'Rp 180 Miliar',
    lastVerified: '2024-11-06',
    verifiedBy: 11,
    description: 'Terminal dengan kapasitas 50 bus'
  },
  {
    id: 'asset-011',
    name: 'Stasiun Pengisian EV',
    type: 'energy',
    status: 'verified',
    location: {
      lat: -6.2276,
      lng: 106.8068,
      address: 'Senayan, Jakarta Selatan'
    },
    ownership: 'PLN',
    value: 'Rp 15 Miliar',
    lastVerified: '2024-11-05',
    verifiedBy: 6,
    description: 'Charging station dengan 20 port'
  },
  {
    id: 'asset-012',
    name: 'Waduk Retensi',
    type: 'infrastructure',
    status: 'verified',
    location: {
      lat: -6.3613,
      lng: 106.8332,
      address: 'Depok, Jawa Barat'
    },
    ownership: 'Kementerian PUPR',
    value: 'Rp 90 Miliar',
    lastVerified: '2024-11-04',
    verifiedBy: 14,
    description: 'Waduk untuk pengendalian banjir kapasitas 2 juta m³'
  }
];
