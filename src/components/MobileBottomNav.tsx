// src/components/MobileBottomNav.tsx
import Link from 'next/link';
import { Home, ClipboardList, ShoppingCart, User, MessageSquare } from 'lucide-react'; // Impor ikon yang relevan

export default function MobileBottomNav() {
  const navItems = [
    { name: 'Home', icon: Home, href: '/' },
    { name: 'Feed', icon: ClipboardList, href: '#' }, // Menggunakan ClipboardList untuk Feed
    { name: 'Keranjang', icon: ShoppingCart, href: '/cart' },
    { name: 'Chat', icon: MessageSquare, href: '#' }, // Menggunakan MessageSquare untuk Chat
    { name: 'Akun', icon: User, href: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white shadow-lg border-t border-gray-200 
                    flex justify-around items-center py-2 z-50 md:hidden"> {/* md:hidden untuk menyembunyikan di desktop */}
      {navItems.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className="flex flex-col items-center justify-center text-xs text-gray-700 
                     hover:text-green-600 transition-colors duration-200 px-2 py-1"
        >
          <item.icon size={20} className="mb-1" />
          <span>{item.name}</span>
        </Link>
      ))}
    </nav>
  );
}