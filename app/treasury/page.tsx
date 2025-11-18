'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { FaFilter, FaHeartbeat, FaExclamationTriangle, FaSkullCrossbones } from 'react-icons/fa';
import clsx from 'clsx';
import { dummyTreasury, TreasuryAsset } from '../libb/dummy-treasury';

const TreasuryMap = dynamic(
  () => import('../components/TreasuryMap'),
  { ssr: false }
);

export default function TreasuryPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [filterCondition, setFilterCondition] = useState<TreasuryAsset['condition'] | 'all'>('all');
  const [filterCategory, setFilterCategory] = useState<TreasuryAsset['category'] | 'all'>('all');

  const filtered = dummyTreasury.filter((asset) => {
    const cond = filterCondition === 'all' || asset.condition === filterCondition;
    const cat = filterCategory === 'all' || asset.category === filterCategory;
    return cond && cat;
  });

  const stats = {
    total: dummyTreasury.length,
    normal: dummyTreasury.filter(a => a.condition === 'normal').length,
    warning: dummyTreasury.filter(a => a.condition === 'warning').length,
    critical: dummyTreasury.filter(a => a.condition === 'critical').length,
  };

  const icon = (c: TreasuryAsset['condition']) =>
    c === 'normal' ? <FaHeartbeat /> :
    c === 'warning' ? <FaExclamationTriangle /> :
    <FaSkullCrossbones />;

  return (
    <div className="min-h-screen bg-gray-900 text-white">

      {/* 🧱 WRAPPER / CONTAINER BIAR GA MEJET POJOK */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <h1 className="text-4xl font-bold mb-3">Treasury Infrastructure Monitoring</h1>
        <p className="text-gray-400 mb-8">Real-time IoT condition monitoring for public infrastructure</p>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-800 border border-gray-700 p-4 rounded-lg">
            <div className="text-sm text-gray-400 mb-1">Total Assets</div>
            <div className="text-3xl font-bold">{stats.total}</div>
          </div>

          <div className="bg-gray-800 border border-green-500/30 p-4 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-green-400 mb-1">
              <FaHeartbeat /> Normal
            </div>
            <div className="text-3xl font-bold text-green-400">{stats.normal}</div>
          </div>

          <div className="bg-gray-800 border border-yellow-500/30 p-4 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-yellow-400 mb-1">
              <FaExclamationTriangle /> Warning
            </div>
            <div className="text-3xl font-bold text-yellow-400">{stats.warning}</div>
          </div>

          <div className="bg-gray-800 border border-red-500/30 p-4 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-red-400 mb-1">
              <FaSkullCrossbones /> Critical
            </div>
            <div className="text-3xl font-bold text-red-400">{stats.critical}</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <FaFilter className="text-gray-300" />
            <span className="font-semibold">Filters</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Condition</label>
              <div className="flex flex-wrap gap-2">
                {(['all', 'normal', 'warning', 'critical'] as const).map((c) => (
                  <button
                    key={c}
                    onClick={() => setFilterCondition(c)}
                    className={clsx(
                      'px-4 py-2 rounded-lg text-sm capitalize',
                      filterCondition === c
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-2 block">Category</label>
              <div className="flex flex-wrap gap-2">
                {(['all', 'road', 'bridge', 'building', 'water', 'energy'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={clsx(
                      'px-4 py-2 rounded-lg text-sm capitalize',
                      filterCategory === cat
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Map + List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="lg:col-span-2 h-[600px] bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
            <TreasuryMap assets={filtered} selected={selected} />
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-lg h-[600px] overflow-y-auto">
            <div className="p-4 border-b border-gray-700 font-bold">
              Asset List ({filtered.length})
            </div>

            <div className="p-4 space-y-3">
              {filtered.map(asset => (
                <button
                  key={asset.id}
                  onClick={() => setSelected(asset.id)}
                  className={clsx(
                    'w-full text-left p-4 rounded-lg border transition',
                    selected === asset.id
                      ? 'bg-blue-600/20 border-blue-400'
                      : 'bg-gray-700/40 border-gray-600 hover:border-gray-500'
                  )}
                >
                  <div className="flex justify-between mb-1">
                    <div className="font-semibold">{asset.name}</div>
                    <div className={clsx(
                      'text-xs px-2 py-1 rounded flex items-center gap-1',
                      asset.condition === 'normal' && 'bg-green-500/20 text-green-400',
                      asset.condition === 'warning' && 'bg-yellow-500/20 text-yellow-400',
                      asset.condition === 'critical' && 'bg-red-500/20 text-red-400',
                    )}>
                      {icon(asset.condition)}
                    </div>
                  </div>

                  <div className="text-sm text-gray-400">
                    Category: {asset.category}
                  </div>
                  <div className="text-sm text-gray-400">
                    Health Score: {asset.healthScore}%
                  </div>
                  <div className="text-xs text-gray-500">
                    {asset.location.address}
                  </div>
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
      {/* END WRAPPER */}

    </div>
  );
}
