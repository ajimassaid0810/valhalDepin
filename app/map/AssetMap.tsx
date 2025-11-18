'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Asset } from '../libb/dummy-data';
import Link from 'next/link';
import { FaCheckCircle, FaClock, FaTimesCircle } from 'react-icons/fa';

// Fix Leaflet default icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface AssetMapProps {
  assets: Asset[];
  selectedAsset?: string | null;
}

const getMarkerIcon = (status: Asset['status']) => {
  const iconColors = {
    verified: '#10b981',
    pending: '#f59e0b',
    rejected: '#ef4444'
  };

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${iconColors[status]};
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      "></div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
};

function MapController({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 11);
  }, [center, map]);
  return null;
}

export default function AssetMap({ assets, selectedAsset }: AssetMapProps) {
  const defaultCenter: [number, number] = [-6.2088, 106.8456];
  
  const selectedAssetData = assets.find(a => a.id === selectedAsset);
  const mapCenter: [number, number] = selectedAssetData 
    ? [selectedAssetData.location.lat, selectedAssetData.location.lng]
    : defaultCenter;

  const getStatusIcon = (status: Asset['status']) => {
    switch(status) {
      case 'verified': return <FaCheckCircle className="text-green-500" />;
      case 'pending': return <FaClock className="text-yellow-500" />;
      case 'rejected': return <FaTimesCircle className="text-red-500" />;
    }
  };

  const getStatusText = (status: Asset['status']) => {
    switch(status) {
      case 'verified': return 'Verified';
      case 'pending': return 'Pending';
      case 'rejected': return 'Rejected';
    }
  };

  return (
    <MapContainer
      center={mapCenter}
      zoom={11}
      style={{ height: '100%', width: '100%' }}
      className="rounded-lg"
    >
      <MapController center={mapCenter} />
      
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {assets.map((asset) => (
        <Marker
          key={asset.id}
          position={[asset.location.lat, asset.location.lng]}
          icon={getMarkerIcon(asset.status)}
        >
          <Popup maxWidth={300} className="custom-popup">
            <div className="p-2">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-lg text-gray-900">{asset.name}</h3>
                <div className="flex items-center space-x-1">
                  {getStatusIcon(asset.status)}
                </div>
              </div>
              
              <div className="space-y-2 text-sm text-gray-700">
                <div>
                  <span className="font-semibold">Type:</span> {asset.type}
                </div>
                <div>
                  <span className="font-semibold">Status:</span> {getStatusText(asset.status)}
                </div>
                <div>
                  <span className="font-semibold">Value:</span> {asset.value}
                </div>
                <div>
                  <span className="font-semibold">Verified by:</span> {asset.verifiedBy} nodes
                </div>
                <div>
                  <span className="font-semibold">Owner:</span> {asset.ownership}
                </div>
                <div className="text-xs text-gray-500">
                  {asset.location.address}
                </div>
              </div>

              <Link 
                href={`/asset/${asset.id}`}
                className="mt-3 block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-2 rounded-lg font-semibold transition-colors"
              >
                View Details
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
);
}