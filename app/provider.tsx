
// Baris ini PENTING. Ini memberitahu Next.js bahwa komponen ini
// butuh interaksi di browser (seperti klik tombol), bukan cuma render di server.
'use client';

// Impor semua alat yang kita butuhkan dari library yang sudah di-install
import '@rainbow-me/rainbowkit/styles.css';
import { getDefaultConfig, RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { WagmiProvider } from 'wagmi';import { baseSepolia } from 'wagmi/chains'; // Kita akan pakai jaringan testnet Base Sepolia
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Konfigurasi dasar untuk RainbowKit & Wagmi
// Ini seperti ngasih tau, "Hei aplikasi, kita mau pakai jaringan Base Sepolia ya!"
const config = getDefaultConfig({
  appName: 'Valhalla Grid', // Nama aplikasi lu, muncul di pop-up wallet
  projectId:
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID="01994194914349109b9789a3c00f6d4f", // INI PENTING, NANTI KITA ISI
  chains: [baseSepolia],
  ssr: true, // Aktifkan Server-Side Rendering untuk Next.js
});

// Ini cuma alat bantu untuk manajemen data, wajib ada.
const queryClient = new QueryClient();

// Inilah komponen "Provider" utama kita
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // 1. WagmiProvider: Memberi 'otak' Web3 ke aplikasi
    <WagmiProvider config={config}>
      {/* 2. QueryClientProvider: Mengatur cache data blockchain */}
      <QueryClientProvider client={queryClient}>
        {/* 3. RainbowKitProvider: Memberi 'tampilan' (UI) untuk koneksi wallet */}
        <RainbowKitProvider>
          {children} {/* Ini adalah tempat semua halaman lain akan muncul */}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}