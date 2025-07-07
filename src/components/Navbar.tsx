// src/components/Navbar.tsx
import Link from 'next/link';
import Image from 'next/image';
// Hapus User dan ImageIcon dari sini
import { Search, ShoppingCart, Bell, MessageSquare } from 'lucide-react'; 

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-3 px-4 md:px-8 sticky top-0 z-50">
      <div className="container mx-auto">

        {/* --- STRUKTUR UNTUK MOBILE SAJA (md:hidden) --- */}
        <div className="flex w-full md:hidden items-center space-x-2">
          {/* Search Bar (Mobile) - Fills available space */}
          <div className="relative flex-1">
            <div className="relative flex items-center border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-green-500 transition-all duration-200">
              <div className="absolute left-3 text-gray-400">
                <Search size={20} />
              </div>
              <input
                type="text"
                placeholder="Cari di Tokopedia"
                className="w-full py-2 pl-10 pr-10 text-sm focus:outline-none rounded-lg"
              />
              <button className="absolute right-0 top-0 h-full px-3 text-gray-500 hover:text-green-600 transition-colors">
                <Search size={20} />
              </button>
            </div>
          </div>

          {/* Kanan: Ikon Keranjang, Notifikasi, Chat (Mobile) */}
          <div className="flex space-x-3 flex-shrink-0">
            <button className="text-gray-600 hover:text-green-600 transition-colors">
              <ShoppingCart size={22} />
            </button>
            <button className="text-gray-600 hover:text-green-600 transition-colors">
              <Bell size={22} />
            </button>
            <button className="text-gray-600 hover:text-green-600 transition-colors">
              <MessageSquare size={22} />
            </button>
          </div>
        </div>

        {/* --- STRUKTUR UNTUK DESKTOP SAJA (hidden md:flex) --- */}
        <div className="hidden md:flex w-full md:flex-row items-center justify-between">
          {/* Bagian Kiri Desktop: Logo & Kategori */}
          <div className="flex items-center">
            <Link href="/">
              <Image
                src="/images/logo.jpg"
                alt="Tokopedia Logo"
                width={100}
                height={30}
                priority
              />
            </Link>
          </div>

          {/* Search Bar Desktop (Tengah) */}
          <div className="flex-1 max-w-lg mx-4">
            <div className="relative flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-green-500 transition-all duration-200">
              <input
                type="text"
                placeholder="Cari di Tokopedia"
                className="w-full py-2 pl-4 pr-10 text-sm focus:outline-none"
              />
              <button className="absolute right-0 top-0 h-full px-3 bg-white text-gray-500 hover:text-green-600 transition-colors">
                <Search size={20} />
              </button>
            </div>
          </div>

          {/* Bagian Kanan Desktop: Ikon, Divider, Login/Daftar */}
          <div className="flex items-center space-x-5">
            <button className="text-gray-600 hover:text-green-600 transition-colors">
              <ShoppingCart size={22} />
            </button>
            <button className="text-gray-600 hover:text-green-600 transition-colors">
              <Bell size={22} />
            </button>
            <button className="text-gray-600 hover:text-green-600 transition-colors">
              <MessageSquare size={22} />
            </button>
            <div className="w-px h-6 bg-gray-300 mx-2"></div>
            <Link href="/login" className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg text-sm font-semibold transition-colors">
              Login
            </Link>
            <Link href="/register" className="border border-green-500 text-green-500 hover:bg-green-50 text-sm py-2 px-4 rounded-lg font-semibold transition-colors">
              Daftar
            </Link>
          </div>
        </div>

      </div>
    </nav>
  );
}