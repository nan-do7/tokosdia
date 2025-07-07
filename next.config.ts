// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'via.placeholder.com', // Biarkan ini jika masih dipakai untuk testing
      'myawesomestore.com',  // Tambahkan domain hosting gambar asli Anda
      'res.cloudinary.com',  // Contoh jika pakai Cloudinary
      // ... domain lainnya
    ],
  },
};

module.exports = nextConfig;