// src/components/RecommendationGrid.tsx
import Link from 'next/link';
import ProductCard from './ProductCard'; // Impor ProductCard
import { Product } from '../../data/products'; // Pastikan path ini benar

interface RecommendationGridProps {
  products: Product[]; // Daftar produk yang akan ditampilkan
}

export default function RecommendationGrid({ products }: RecommendationGridProps) {
  return (
    <section className="mb-8 mt-12"> {/* mt-12 untuk jarak dari bagian atas */}
      <div className="flex justify-between items-baseline mb-6 px-4 md:px-0"> {/* px-4 untuk mobile, md:px-0 karena parent sudah ada padding */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Rekomendasi</h2>
        <Link href="/all-recommendations" className="text-green-600 hover:text-green-700 font-semibold text-base">
          Lihat Semua
        </Link>
      </div>

      {/* Grid untuk menampilkan produk-produk rekomendasi */}
      {/* Grid ini akan menampilkan semua produk dalam baris dan kolom yang responsif */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 px-4 md:px-0"> {/* px-4 untuk mobile, md:px-0 */}
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Tombol "Muat Lebih Banyak" */}
      <div className="flex justify-center mt-8"> {/* Container untuk memusatkan tombol */}
        <button className="muat-lebih-banyak-button">
          Muat Lebih Banyak
        </button>
      </div>
    </section>
  );
}