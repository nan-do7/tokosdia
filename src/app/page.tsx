// src/app/page.tsx
import HeroBanner from '@/components/HeroBanner';
import CategorySection from '@/components/CategorySection';
import TopUpTagihanSection from '@/components/TopUpTagihanSection';
import MainCategories from '@/components/MainCategories';
import ProductGridCarousel from '@/components/ProductGridCarousel';
import RecommendationGrid from '@/components/RecommendationGrid';
import { products } from '../../data/products'; // Hapus Product dari sini


export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* main container akan mengatur padding horizontal untuk semua konten */}
      <main className="container mx-auto px-4 py-8">
        {/* Hero Banner */}
        <HeroBanner />

        {/* Bagian Kategori Pilihan & Top Up & Tagihan */}
        {/* DIUBAH: Tambahkan 'hidden md:grid' untuk menyembunyikan di mobile */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8 items-stretch">
          {/* Kategori Pilihan */}
          <div className="lg:col-span-3 bg-white rounded-lg shadow-md p-6 flex flex-col">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Kategori Pilihan</h2>
            <CategorySection />
          </div>

          {/* Top Up & Tagihan */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6 flex flex-col">
            <TopUpTagihanSection />
          </div>
        </div>

        {/* Bagian Kategori Utama (ikon-ikon) */}
        <MainCategories />

        {/* Bagian Produk Pilihan Untukmu */}
        <ProductGridCarousel title="Berdasarkan pencarianmu" products={products} />

        {/* Bagian Rekomendasi (GRID BARU) */}
        <RecommendationGrid products={products} />

      </main>
    </div>
  );
}