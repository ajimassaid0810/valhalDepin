'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { dummyAssets } from '../libb/dummy-data';
import type { Asset } from '../libb/dummy-data';
import { FaCheckCircle, FaClock, FaTimesCircle, FaFilter } from 'react-icons/fa';
import clsx from 'clsx';

const AssetMap = dynamic(
  () => import('./AssetMap'),
  { 
    ssr: false, 
    loading: () => (
      <div className="h-full w-full bg-gray-800 animate-pulse rounded-lg flex items-center justify-center">
        <span className="text-gray-400">Loading map...</span>
      </div>
    ) 
  }
);

export default function MapPage() {
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<Asset['status'] | 'all'>('all');
  const [filterType, setFilterType] = useState<Asset['type'] | 'all'>('all');

  const filteredAssets = dummyAssets.filter(asset => {
    const matchStatus = filterStatus === 'all' || asset.status === filterStatus;
    const matchType = filterType === 'all' || asset.type === filterType;
    return matchStatus && matchType;
  });

  const stats = {
    total: dummyAssets.length,
    verified: dummyAssets.filter(a => a.status === 'verified').length,
    pending: dummyAssets.filter(a => a.status === 'pending').length,
    rejected: dummyAssets.filter(a => a.status === 'rejected').length,
  };

  const getStatusIcon = (status: Asset['status']) => {
    switch(status) {
      case 'verified': return <FaCheckCircle />;
      case 'pending': return <FaClock />;
      case 'rejected': return <FaTimesCircle />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Public Asset Map</h1>
          <p className="text-gray-400">
            Real-time verified public assets across Indonesia
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
            <div className="text-gray-400 text-sm mb-1">Total Assets</div>
            <div className="text-3xl font-bold">{stats.total}</div>
          </div>
          <div className="bg-gray-800 border border-green-500/30 rounded-lg p-4">
            <div className="text-gray-400 text-sm mb-1 flex items-center gap-1">
              <FaCheckCircle className="text-green-500" /> Verified
            </div>
            <div className="text-3xl font-bold text-green-500">{stats.verified}</div>
          </div>
          <div className="bg-gray-800 border border-yellow-500/30 rounded-lg p-4">
            <div className="text-gray-400 text-sm mb-1 flex items-center gap-1">
              <FaClock className="text-yellow-500" /> Pending
            </div>
            <div className="text-3xl font-bold text-yellow-500">{stats.pending}</div>
          </div>
          <div className="bg-gray-800 border border-red-500/30 rounded-lg p-4">
            <div className="text-gray-400 text-sm mb-1 flex items-center gap-1">
              <FaTimesCircle className="text-red-500" /> Rejected
            </div>
            <div className="text-3xl font-bold text-red-500">{stats.rejected}</div>
          </div>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <FaFilter className="text-gray-400" />
            <span className="font-semibold">Filters</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Status</label>
              <div className="flex flex-wrap gap-2">
                {(['all', 'verified', 'pending', 'rejected'] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={clsx(
                      'px-4 py-2 rounded-lg font-medium transition-colors capitalize',
                      filterStatus === status
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    )}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-2 block">Type</label>
              <div className="flex flex-wrap gap-2">
                {(['all', 'land', 'building', 'infrastructure', 'energy'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={clsx(
                      'px-4 py-2 rounded-lg font-medium transition-colors capitalize',
                      filterType === type
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    )}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-[600px] bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
            <AssetMap assets={filteredAssets} selectedAsset={selectedAsset} />
          </div>

          <div className="h-[600px] overflow-y-auto bg-gray-800 border border-gray-700 rounded-lg">
            <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-4 z-10">
              <h3 className="font-bold text-lg">Asset List ({filteredAssets.length})</h3>
            </div>
            
            <div className="p-4 space-y-3">
              {filteredAssets.map((asset) => (
                <button
                  key={asset.id}
                  onClick={() => setSelectedAsset(asset.id)}
                  className={clsx(
                    'w-full text-left p-4 rounded-lg border transition-all',
                    selectedAsset === asset.id
                      ? 'bg-blue-600/20 border-blue-500'
                      : 'bg-gray-700/50 border-gray-600 hover:border-gray-500'
                  )}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold">{asset.name}</h4>
                    <div className={clsx(
                      'text-xs px-2 py-1 rounded flex items-center',
                      asset.status === 'verified' && 'bg-green-500/20 text-green-400',
                      asset.status === 'pending' && 'bg-yellow-500/20 text-yellow-400',
                      asset.status === 'rejected' && 'bg-red-500/20 text-red-400'
                    )}>
                      {getStatusIcon(asset.status)}
                    </div>
                  </div>
                  
                  <div className="text-sm text-gray-400 space-y-1">
                    <div className="capitalize">{asset.type}</div>
                    <div>{asset.value}</div>
                    <div className="text-xs">{asset.location.address}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}