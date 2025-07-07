// src/components/CategoryPill.tsx
import Image from 'next/image';
import Link from 'next/link';

interface CategoryPillProps {
  name: string; // Tetap diperlukan untuk alt text gambar
  imageUrl: string;
  href: string;
  className?: string; // Menerima className dari parent (misal w-1/4, px-2 py-2)
}

export default function CategoryPill({ name, imageUrl, href, className }: CategoryPillProps) {
  return (
    // Gabungkan className yang diterima dengan styling dasar Link
    // justify-center & items-center untuk memposisikan gambar di tengah link
    // rounded-lg untuk sudut melengkung pada keseluruhan area yang bisa di-hover
    <Link
      href={href}
      className={`flex flex-col items-center justify-center rounded-lg h-full
                 hover:bg-gray-100 transition-colors duration-200 ${className || ''}`}
    >
      {/* Kontainer gambar: w-full akan mengisi lebar yang diberikan oleh parent (w-1/4) */}
      {/* aspect-square untuk proporsi 1:1, mb-0 karena tidak ada teks */}
      <div className="relative w-full aspect-square mb-0">
        <Image
          src={imageUrl}
          alt={name}
          fill // Gambar akan mengisi div parent (relative w-full h-full)
          // Sesuaikan sizes agar Next.js mengoptimalkan gambar yang cocok untuk 25vw
          sizes="(max-width: 640px) 25vw, (max-width: 768px) 25vw, (max-width: 1024px) 25vw, 25vw"
          className="rounded-lg object-cover" // Gambar memiliki sudut melengkung dan mengisi area
        />
      </div>
      {/* Teks nama kategori sudah dihapus dari sini */}
    </Link>
  );
}