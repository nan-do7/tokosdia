// src/components/MainCategories.tsx
import Link from 'next/link';
import {
  LayoutGrid,
  Smartphone,
  CreditCard,
  Headphones,
  PawPrint,
  Landmark,
  Laptop,
  LucideIcon
} from 'lucide-react';

interface MainCategory {
  name: string;
  icon: LucideIcon;
  href: string;
  colorClass: string; // Properti untuk warna ikon
}

const mainCategories: MainCategory[] = [
  { name: 'Kategori', icon: LayoutGrid, href: '#', colorClass: 'text-green-600' },
  { name: 'Handphone & Tablet', icon: Smartphone, href: '#', colorClass: 'text-blue-600' },
  { name: 'Top-Up & Tagihan', icon: CreditCard, href: '#', colorClass: 'text-sky-600' },
  { name: 'Elektronik', icon: Headphones, href: '#', colorClass: 'text-red-600' },
  { name: 'Perawatan Hewan', icon: PawPrint, href: '#', colorClass: 'text-yellow-600' },
  { name: 'Keuangan', icon: Landmark, href: '#', colorClass: 'text-purple-600' },
  { name: 'Komputer & Laptop', icon: Laptop, href: '#', colorClass: 'text-teal-600' },
  // Tambahkan lebih banyak kategori jika Anda ingin efek scroll
  // { name: 'Olahraga', icon: LayoutGrid, href: '#', colorClass: 'text-pink-600' },
  // { name: 'Buku', icon: Smartphone, href: '#', colorClass: 'text-indigo-600' },
];

export default function MainCategories() {
  return (
    <section className="bg-white rounded-lg shadow-md p-4">
      <div className="flex flex-row overflow-x-auto whitespace-nowrap scrollbar-hide py-2">
        {mainCategories.map((cat) => (
          <Link
            key={cat.name}
            href={cat.href}
            className="flex items-center justify-center
                       px-4 py-2 mr-2 rounded-full border border-gray-200
                       bg-white text-gray-700 text-sm font-semibold
                       flex-shrink-0 cursor-pointer
                       hover:bg-gray-50 transition-colors duration-200"
          >
            <cat.icon size={18} className={`${cat.colorClass} mr-2`} />
            <span className="text-sm">{cat.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}