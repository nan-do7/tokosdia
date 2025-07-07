// src/components/CategorySection.tsx
'use client'; // WAJIB: Ini adalah komponen klien karena menggunakan state dan efek

import { useState, useEffect, useCallback } from 'react'; // Impor useCallback
import { ChevronLeft, ChevronRight } from 'lucide-react'; // Impor ikon panah
import CategoryPill from './CategoryPill';

// Data dummy untuk kategori pilihan. Pastikan Anda punya banyak item untuk menguji scroll.
// URL gambar harus sesuai dengan lokasi file di public/images/ Anda.
const categories = [
  { name: 'Makanan', imageUrl: '/images/makanan.jpg', href: '#' },
  { name: 'Figure', imageUrl: '/images/figur.jpg', href: '#' },
  { name: 'Tas', imageUrl: '/images/tas.jpg', href: '#' },
  { name: 'Sepatu', imageUrl: '/images/sepatu.jpg', href: '#' },
  { name: 'Fashion Pria', imageUrl: '/images/toples.jpg', href: '#' },
  { name: 'Elektronik', imageUrl: '/images/hardisk.jpg', href: '#' },
  { name: 'Mainan', imageUrl: '/images/figur.jpg', href: '#' },
  { name: 'Minuman', imageUrl: '/images/makanan.jpg', href: '#' },
];

const ITEMS_PER_VIEW = 4; // Jumlah item yang terlihat dalam satu frame carousel
const AUTOPLAY_INTERVAL = 4000; // Interval autoplay dalam milidetik (4 detik)

export default function CategorySection() {
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);

  // Hitung total frame/halaman yang bisa di-scroll
  const totalFrames = Math.ceil(categories.length / ITEMS_PER_VIEW);

  // Bungkus nextFrame dengan useCallback untuk stabilitas dependensi
  const nextFrame = useCallback(() => {
    setCurrentFrameIndex((prevIndex) =>
      (prevIndex + 1) % totalFrames // Loop kembali ke awal setelah frame terakhir
    );
  }, [totalFrames]); // totalFrames adalah dependensi

  // Bungkus prevFrame dengan useCallback (juga untuk konsistensi)
  const prevFrame = useCallback(() => {
    setCurrentFrameIndex((prevIndex) =>
      (prevIndex - 1 + totalFrames) % totalFrames // Loop kembali ke akhir setelah frame pertama
    );
  }, [totalFrames]);

  // Autoplay effect
  useEffect(() => {
    const interval = setInterval(nextFrame, AUTOPLAY_INTERVAL);
    return () => clearInterval(interval); // Cleanup interval saat komponen unmount
  }, [nextFrame]); // <-- Hapus AUTOPLAY_INTERVAL dari sini

  return (
    <section className="flex-grow relative"> {/* 'relative' untuk posisi panah absolut */}
      {/* Container utama carousel, 'overflow-hidden' untuk menyembunyikan item yang tidak terlihat */}
      <div className="relative overflow-hidden rounded-lg">
        {/* Carousel track: Ini adalah div 'flex' yang akan digeser ('translateX') */}
        <div
          className="flex transition-transform duration-700 ease-in-out" // Animasi geser
          style={{ transform: `translateX(-${currentFrameIndex * 100}%)` }} // Menggeser berdasarkan frame aktif
        >
          {categories.map((cat) => (
            // w-1/4: setiap item mengambil 25% dari lebar container flex
            // px-2 py-2: padding horizontal dan vertikal di dalam item (untuk jarak antar gambar)
            // flex-shrink-0: penting agar item tidak mengecil
            <CategoryPill
              key={cat.name}
              className="w-1/4 px-2 py-2 flex-shrink-0" // Lebar item 25%, padding internal
              {...cat}
            />
          ))}
        </div>
      </div>

      {/* Navigasi Panah (muncul hanya jika ada lebih dari 1 frame) */}
      {totalFrames > 1 && (
        <>
          {/* Panah Kiri */}
          <button
            onClick={prevFrame} // Menggunakan fungsi prevFrame yang di-useCallback
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white bg-opacity-70 p-2 rounded-full shadow-md text-gray-700 hover:bg-white transition-all z-10"
          >
            <ChevronLeft size={24} />
          </button>
          {/* Panah Kanan */}
          <button
            onClick={nextFrame} // Menggunakan fungsi nextFrame yang di-useCallback
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white bg-opacity-70 p-2 rounded-full shadow-md text-gray-700 hover:bg-white transition-all z-10"
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}
    </section>
  );
}