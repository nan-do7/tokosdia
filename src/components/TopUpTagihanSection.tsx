// src/components/TopUpTagihanSection.tsx
'use client';

import { useState } from 'react';
import { ChevronDown, MoreHorizontal } from 'lucide-react';

export default function TopUpTagihanSection() {
  const [activeTab, setActiveTab] = useState('pulsa');

  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Top Up & Tagihan</h2>
        <a href="#" className="text-green-500 hover:text-green-600 text-sm font-semibold">
          Lihat Semua
        </a>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-4 overflow-x-auto">
        <button
          className={`px-4 py-2 text-sm font-semibold ${activeTab === 'pulsa' ? 'border-b-2 border-green-500 text-green-500' : 'text-gray-600 hover:text-gray-800'}`}
          onClick={() => setActiveTab('pulsa')}
        >
          Pulsa
        </button>
        <button
          className={`px-4 py-2 text-sm font-semibold ${activeTab === 'paketData' ? 'border-b-2 border-green-500 text-green-500' : 'text-gray-600 hover:text-gray-800'}`}
          onClick={() => setActiveTab('paketData')}
        >
          Paket Data
        </button>
        <button
          className={`px-4 py-2 text-sm font-semibold ${activeTab === 'listrikPln' ? 'border-b-2 border-green-500 text-green-500' : 'text-gray-600 hover:text-gray-800'}`}
          onClick={() => setActiveTab('listrikPln')}
        >
          Listrik PLN
        </button>
        <button
          className={`px-4 py-2 text-sm font-semibold ${activeTab === 'roaming' ? 'border-b-2 border-green-500 text-green-500' : 'text-gray-600 hover:text-gray-800'}`}
          onClick={() => setActiveTab('roaming')}
        >
          Roaming
        </button>
        {/* Tombol titik tiga (...) di kanan */}
        <button
          className="ml-auto px-2 py-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
          onClick={() => setActiveTab('lainnya')}
        >
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Content based on activeTab */}
      <div className="mt-4">
        {activeTab === 'pulsa' && (
          <div className="grid grid-cols-3 gap-x-4 gap-y-6 items-end">
            {/* Nomor Telepon */}
            <div className="col-span-1">
              <label htmlFor="nomor-telepon" className="block text-gray-700 text-xs font-medium mb-1"> {/* text-xs untuk label */}
                Nomor Telepon
              </label>
              <input
                type="text"
                id="nomor-telepon"
                placeholder="Masukkan Nomor"
                className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-green-500 focus:border-green-500"
              />
            </div>

            {/* Nominal */}
            <div className="col-span-1 relative">
              <label htmlFor="nominal" className="block text-gray-700 text-xs font-medium mb-1"> {/* text-xs untuk label */}
                Nominal
              </label>
              <select
                id="nominal"
                className="block appearance-none w-full border border-gray-300 rounded-lg p-2 pr-8 text-sm bg-white focus:ring-green-500 focus:border-green-500 cursor-pointer"
              >
                <option value="">Rp 10.000</option> {/* Mengubah placeholder menjadi nilai default */}
                <option value="25000">Rp 25.000</option>
                <option value="50000">Rp 50.000</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 top-0 mt-7">
                <ChevronDown size={16} />
              </div>
            </div>

            {/* Tombol Beli */}
            <div className="col-span-1">
                <button className="w-full bg-gray-100 border border-gray-200 text-gray-600 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm font-semibold h-[42px] mt-7">
                    Beli
                </button>
            </div>
          </div>
        )}
        {activeTab === 'paketData' && (
          <div className="text-gray-600">Form untuk Paket Data akan muncul di sini.</div>
        )}
        {activeTab === 'listrikPln' && (
          <div className="text-gray-600">Form untuk Listrik PLN akan muncul di sini.</div>
        )}
        {activeTab === 'roaming' && (
          <div className="text-gray-600">Form untuk Roaming akan muncul di sini.</div>
        )}
        {activeTab === 'lainnya' && (
          <div className="text-gray-600">Opsi Top Up & Tagihan lainnya akan muncul di sini.</div>
        )}
      </div>
    </section>
  );
}