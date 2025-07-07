// src/components/Footer.tsx
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react'; // Impor ikon sosial media

export default function Footer() {
  const footerLinks = [
    {
      title: 'Beli',
      links: [
        { name: 'Belanja', href: '#' },
        { name: 'Pembayaran', href: '#' },
        { name: 'Pengembalian Dana', href: '#' },
        { name: 'Garansi', href: '#' },
        { name: 'Cicilan', href: '#' },
      ],
    },
    {
      title: 'Jual',
      links: [
        { name: 'Pusat Penjual', href: '#' },
        { name: 'Daftar Penjual', href: '#' },
        { name: 'Syarat & Ketentuan', href: '#' },
        { name: 'Komunitas Penjual', href: '#' },
      ],
    },
    {
      title: 'Tentang Tokosdia',
      links: [
        { name: 'Tentang Kami', href: '#' },
        { name: 'Hak Cipta', href: '#' },
        { name: 'Karir', href: '#' },
        { name: 'Blog', href: '#' },
        { name: 'Media Kit', href: '#' },
      ],
    },
    {
      title: 'Lainnya',
      links: [
        { name: 'Mitra', href: '#' },
        { name: 'Pusat Bantuan', href: '#' },
        { name: 'Kebijakan Privasi', href: '#' },
        { name: 'Promo', href: '#' },
        { name: 'Review', href: '#' },
      ],
    },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
    { name: 'YouTube', icon: Youtube, href: '#' },
  ];

  return (
    <footer className="bg-gray-800 text-gray-300 py-10 px-4 md:px-8">
      <div className="container mx-auto">
        {/* Bagian Atas: Tautan Kolom */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-8 border-b border-gray-700 pb-8">
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-semibold mb-4 text-lg">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-gray-400 hover:text-green-500 text-sm transition-colors duration-200">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Kolom untuk Unduh Aplikasi (opsional) */}
          <div className="col-span-2 md:col-span-1 lg:col-span-1"> {/* Menyesuaikan span kolom */}
            <h4 className="text-white font-semibold mb-4 text-lg">Unduh Aplikasi</h4>
            <div className="flex flex-col space-y-4">
              {/* Ganti dengan logo App Store/Google Play Store Anda */}
              <Link href="#" aria-label="Download on Google Play">
                <Image src="/images/aplikasi.png" alt="Google Play" width={120} height={36} />              </Link>
            </div>
          </div>
        </div>

        {/* Bagian Tengah: Sosial Media & Logo Mitra (opsional) */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 border-b border-gray-700 pb-8">
          {/* Logo Tokopedia di footer */}
          <div className="mb-4 md:mb-0">
            <Link href="/" aria-label="Tokopedia Home">
              <Image src="/images/logo.jpg" alt="Tokopedia Logo" width={120} height={36} />            </Link>
          </div>

          {/* Ikon Sosial Media */}
          <div className="flex space-x-6">
            {socialLinks.map((social) => (
              <Link key={social.name} href={social.href} aria-label={social.name} className="text-gray-400 hover:text-green-500 transition-colors duration-200">
                <social.icon size={24} />
              </Link>
            ))}
          </div>
        </div>

        {/* Bagian Bawah: Hak Cipta & Informasi Legal */}
        <div className="text-center md:text-left text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Tokosdia. All Rights Reserved.</p>
          <p className="mt-2">Tokosdia. Gedung Karet Semanggi, Jakarta Selatan.</p>
          {/* Anda bisa menambahkan tautan legal lainnya di sini */}
        </div>
      </div>
    </footer>
  );
}