// src/components/ProductGridCarousel.tsx
'use client';

import { useState, useEffect, useRef, useCallback } from 'react'; // Impor useCallback dan useRef
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { Product } from '../../data/products';

interface ProductGridCarouselProps {
  products: Product[];
  title?: string;
}

const AUTOPLAY_INTERVAL = 5000;

export default function ProductGridCarousel({ products, title }: ProductGridCarouselProps) {
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null); // Tambahkan useRef untuk referensi DOM

  const totalFrames = Math.ceil(products.length / 5);

  // Bungkus nextFrame dengan useCallback
  const nextFrame = useCallback(() => {
    setCurrentFrameIndex((prevIndex) =>
      (prevIndex + 1) % totalFrames
    );
  }, [totalFrames]); // totalFrames adalah dependensi

  // Bungkus prevFrame dengan useCallback (jika digunakan)
  const prevFrame = useCallback(() => {
    setCurrentFrameIndex((prevIndex) =>
      (prevIndex - 1 + totalFrames) % totalFrames
    );
  }, [totalFrames]);

  // Autoplay effect
  useEffect(() => {
    if (totalFrames > 1) {
      const interval = setInterval(nextFrame, AUTOPLAY_INTERVAL);
      return () => clearInterval(interval);
    }
    return () => {};
  }, [nextFrame, totalFrames]); // nextFrame sekarang adalah dependensi yang stabil

  // Tambahkan effect untuk scrolling visual (jika carousel geser dengan scrollLeft)
  useEffect(() => {
    if (carouselRef.current) {
      // Asumsi setiap "frame" adalah satu card penuh di mobile atau 5 card di desktop.
      // Untuk carousel ini yang translateX, tidak perlu scrollLeft secara eksplisit di sini
      // karena transform translateX sudah menanganinya.
      // Tapi jika Anda punya mekanisme scroll lainnya, sesuaikan di sini.
    }
  }, [currentFrameIndex]);


  return (
    <section className="relative mb-8">
      {title && <h2 className="text-2xl font-bold text-gray-800 mb-6 mt-8 px-4">{title}</h2>}

      <div className="relative overflow-hidden rounded-lg md:px-4">
        <div
          ref={carouselRef} // Kaitkan ref ke elemen yang digeser
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentFrameIndex * 100}%)` }}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              className="px-2 flex-shrink-0
                         w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5"
            />
          ))}
        </div>
      </div>

      {totalFrames > 1 && (
        <>
          <button
            onClick={prevFrame}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 p-2 rounded-full shadow-md text-gray-700 hover:bg-gray-100 transition-all z-10 hidden md:block"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextFrame}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 p-2 rounded-full shadow-md text-gray-700 hover:bg-gray-100 transition-all z-10 hidden md:block"
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}
    </section>
  );
}