// src/components/ProductCard.tsx
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Star } from 'lucide-react';

import { Product } from '../../data/products'; // Pastikan path ini benar (../../data/products jika data di root)

interface ProductCardProps {
  product: Product;
  className?: string; // WAJIB: Tambahkan properti className opsional
}

export default function ProductCard({ product, className }: ProductCardProps) { // WAJIB: Terima className di props
  return (
    // WAJIB: Terapkan className yang diterima ke Link terluar
    <Link href={`/products/${product.id}`} className={`block ${className || ''}`}>
      <div className="border border-gray-200 rounded-lg shadow-sm overflow-hidden
                      hover:shadow-md transition-shadow duration-200 cursor-pointer">
        {/* Gambar Produk */}
        <div className="relative w-full aspect-square bg-gray-100">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            // Sesuaikan sizes. Jika di carousel 5 per view, mungkin 20vw per gambar.
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1200px) 20vw, 20vw"
            className="object-cover"
          />
        </div>

        <div className="p-2">
          {/* Nama Produk */}
          <h3 className="text-sm font-normal text-gray-800 mb-0,5 leading-tight line-clamp-2">
            {product.name}
          </h3>

          {/* Harga dan Diskon */}
          <div className="mb-2">
            {product.originalPrice && product.discountPercentage && (
              <div className="flex items-center space-x-2 mb-0,5">
                <p className="text-xs text-gray-500 line-through">
                  Rp{product.originalPrice.toLocaleString('id-ID')}
                </p>
                <span className="bg-red-100 text-red-700 text-xs font-semibold px-1 py-0.5 rounded">
                  {product.discountPercentage}%
                </span>
              </div>
            )}
            <p className="text-sm font-bold text-gray-900">
              Rp{product.price.toLocaleString('id-ID')}
            </p>
          </div>

          {/* Lokasi Penjual */}
          {product.location && (
            <div className="flex items-center text-gray-500 text-xs mb-0,5">
              <MapPin size={12} className="mr-1" />
              <span>{product.location}</span>
            </div>
          )}

          {/* Rating dan Terjual */}
          {(product.rating || product.soldCount) && (
            <div className="flex items-center text-gray-500 text-xs">
              {product.rating && (
                <>
                  <Star size={12} className="text-yellow-400 mr-1" />
                  <span>{product.rating.toFixed(1)}</span>
                  {product.soldCount && <span className="mx-1">|</span>}
                </>
              )}
              {product.soldCount && (
                <span>Terjual {product.soldCount}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}