import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import Button from './ui/Button';

const Pricing: React.FC = () => {
  const features = [
    "6000+ template n8n format JSON",
    "Panduan penggunaan lengkap",
    "Update mingguan seumur hidup",
    "Kategori lengkap (komunikasi, data, laporan, dll)",
    "Support via email",
    "Lisensi penggunaan pribadi & bisnis"
  ];

  return (
    <section className="py-16 lg:py-24 bg-white" id="harga">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Harga & Promo Terbatas
          </h2>
          <p className="text-xl text-gray-600">
            Sekali bayar → akses 6000+ template + update mingguan selamanya
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 border border-green-200">
            {/* Promo badge */}
            <div className="text-center mb-6">
              <span className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                🔥 Promo Perkenalan
              </span>
            </div>

            {/* Price */}
            <div className="text-center mb-8">
              <div className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
                Rp 99.000
              </div>
              <div className="text-gray-600">
                <span className="line-through text-gray-400">Rp 299.000</span>
                <span className="ml-2 text-green-600 font-medium">Hemat 67%</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Sekali bayar • Update mingguan selamanya
              </p>
            </div>

            {/* Features */}
            <div className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Button 
              variant="primary" 
              size="lg" 
              className="w-full justify-center"
              icon={<ArrowRight size={20} />}
            >
              Mulai Otomasi Hari Ini
            </Button>

            <p className="text-center text-xs text-gray-500 mt-4">
              Template tidak menyimpan kredensial Anda. Semuanya tersimpan di n8n lokal/server Anda.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;