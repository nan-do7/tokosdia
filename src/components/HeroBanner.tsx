// src/components/HeroBanner.tsx
'use client'; // Penting karena ada state dan interaktivitas

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const banners = [
  { id: 1, imageUrl: '/images/banner.jpg', alt: 'Back to School Diskon' }, // Pastikan nama file ini ada
  { id: 2, imageUrl: '/images/banner-1.jpg', alt: 'Tokopedia Fashion' },   // Pastikan nama file ini ada
  // Tambahkan lebih banyak banner di sini jika Anda punya gambar lain
  // { id: 3, imageUrl: '/images/banner-elektronik.jpg', alt: 'Promo Elektronik' },
];

const AUTOPLAY_INTERVAL = 5000; // Interval autoplay dalam milidetik (5 detik)

export default function HeroBanner() {
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);

  const nextBanner = () => {
    setCurrentBannerIndex((prevIndex) =>
      prevIndex === banners.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevBanner = () => {
    setCurrentBannerIndex((prevIndex) =>
      prevIndex === 0 ? banners.length - 1 : prevIndex - 1
    );
  };

  // Autoplay effect
  useEffect(() => {
    const interval = setInterval(nextBanner, AUTOPLAY_INTERVAL);
    return () => clearInterval(interval);
  }, [currentBannerIndex]); // currentBannerIndex sebagai dependency agar interval di-reset saat manual nav

  return (
    <section className="relative w-full overflow-hidden rounded-lg shadow-md mb-8">
      {/* Container untuk semua gambar banner */}
      {/* DIV ini memiliki posisi relatif, aspek rasio, dan menyembunyikan overflow */}
      <div className="relative w-full aspect-[3/1] md:aspect-[4/1] lg:aspect-[5/1] xl:aspect-[6/1] overflow-hidden rounded-lg">
        {/* DIV ini adalah track carousel yang akan digeser (translateX) */}
        {/* H-full penting agar semua gambar anak bisa mengisi tinggi parentnya */}
        <div
          className="flex transition-transform duration-700 ease-in-out h-full"
          style={{ transform: `translateX(-${currentBannerIndex * 100}%)` }}
        >
          {banners.map((banner) => (
            // Setiap DIV ini adalah 'slide' individual dalam carousel
            // h-full penting agar Image fill di dalamnya bisa bekerja
            <div key={banner.id} className="relative w-full h-full flex-shrink-0">
              <Image
                src={banner.imageUrl}
                alt={banner.alt}
                fill // Gambar akan mengisi seluruh div parent (w-full h-full)
                priority // Penting untuk memuat gambar pertama kali dengan cepat
                sizes="100vw" // Memberi tahu Next.js ukuran gambar akan 100% dari viewport
                className="object-cover" // Memastikan gambar menutupi area tanpa terdistorsi
              />
            </div>
          ))}
        </div>

        {/* Overlay "Lihat Promo Lainnya" (posisi absolut di pojok kanan bawah) */}
        {/* EDIT: Tambahkan 'hidden md:block' untuk menyembunyikan di mobile */}
        <div className="absolute bottom-4 right-4 bg-white text-gray-700 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer opacity-80 hover:opacity-100 transition-opacity z-10 hidden md:block"> {/* EDIT: hidden md:block */}
          Lihat Promo Lainnya
        </div>
      </div> {/* PENUTUP DIV ASPEK RASIO INI HARUS ADA DAN BENAR */}

      {/* Navigasi Panah Kiri */}
      {/* EDIT: Tambahkan 'hidden md:block' untuk menyembunyikan di mobile */}
      <button
        onClick={prevBanner}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-70 p-2 rounded-full shadow-md text-gray-700 hover:bg-opacity-90 transition-all z-20 hidden md:block" // EDIT: hidden md:block
      >
        <ChevronLeft size={24} />
      </button>

      {/* Navigasi Panah Kanan */}
      {/* EDIT: Tambahkan 'hidden md:block' untuk menyembunyikan di mobile */}
      <button
        onClick={nextBanner}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-70 p-2 rounded-full shadow-md text-gray-700 hover:bg-opacity-90 transition-all z-20 hidden md:block" // EDIT: hidden md:block
      >
        <ChevronRight size={24} />
      </button>

      {/* Indikator Dot (posisi absolut di pojok kiri bawah) */}
      <div className="absolute bottom-4 left-4 flex space-x-2 z-20">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentBannerIndex(index)}
            className={`w-2 h-2 rounded-full transition-colors duration-300 ${
              index === currentBannerIndex ? 'bg-white' : 'bg-gray-400 bg-opacity-70'
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
}