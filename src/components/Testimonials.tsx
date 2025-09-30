import React from 'react';
import { Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Yang Sudah Merasakan Manfaatnya
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-50 rounded-xl p-6">
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <blockquote className="text-gray-700 mb-4">
              "Template ini menyelamatkan 10+ jam kerja tiap minggu. Sekarang saya bisa fokus pada strategi bisnis."
            </blockquote>
            <cite className="text-sm text-gray-600 font-medium">— Pemilik Toko Online</cite>
          </div>

          <div className="bg-gray-50 rounded-xl p-6">
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <blockquote className="text-gray-700 mb-4">
              "Sebagai freelancer, template ini membantu mengotomasi komunikasi dengan klien dan laporan progress."
            </blockquote>
            <cite className="text-sm text-gray-600 font-medium">— Freelancer Digital</cite>
          </div>

          <div className="bg-gray-50 rounded-xl p-6">
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <blockquote className="text-gray-700 mb-4">
              "Tim kami jadi lebih efisien. Laporan otomatis dan notifikasi berjalan lancar tanpa ribet."
            </blockquote>
            <cite className="text-sm text-gray-600 font-medium">— Manajer Tim Kecil</cite>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;