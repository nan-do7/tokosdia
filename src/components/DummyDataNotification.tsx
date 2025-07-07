// src/components/DummyDataNotification.tsx
'use client';

import React, { useState } from 'react'; // Hapus useEffect dari sini

export default function DummyDataNotification() {
  const [isVisible, setIsVisible] = useState(true);

  // Opsional: Sembunyikan setelah beberapa detik
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setIsVisible(false);
  //   }, 10000); // Sembunyikan setelah 10 detik
  //   return () => clearTimeout(timer);
  // }, []);

  if (!isVisible) return null;

  return (
    <div
      className="
        fixed bottom-4 left-1/2 transform -translate-x-1/2
        bg-gray-800 text-white text-sm text-center
        p-3 rounded-lg shadow-lg z-50
        max-w-xs md:max-w-md
      "
      role="status"
      aria-live="polite"
    >
      <p>
        Ini adalah situs demo. Semua data adalah{' '}
        <span className="font-bold text-yellow-300">data dummy</span> dan bukan informasi nyata.
      </p>
      <button
        onClick={() => setIsVisible(false)}
        className="
          absolute top-1 right-2
          text-gray-400 hover:text-white
          text-lg font-bold
          leading-none
        "
        aria-label="Tutup pemberitahuan"
      >
        &times;
      </button>
    </div>
  );
}