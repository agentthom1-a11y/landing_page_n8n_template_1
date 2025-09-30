import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import Badge from './ui/Badge';
import Button from './ui/Button';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <Badge tone="info" className="mb-6">
            GRATIS TEMPLATE ANALISIS UNTUK PRODUK 6000+ TEMPLATE
          </Badge>

          {/* Headline */}
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Bangun otomasi n8n tanpa ribet &{' '}
            <span className="text-green-600">tanpa coding</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Paket berisi <strong>6000+ template n8n</strong> siap pakai. Hemat waktu, kurangi pekerjaan berulang, 
            dan tingkatkan produktivitas untuk bisnis maupun kebutuhan pribadi.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="primary" size="lg" icon={<ArrowRight size={20} />}>
              Dapatkan 6000+ Template
            </Button>
            <Button variant="ghost" size="lg" icon={<Play size={20} />}>
              Lihat Demo
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Update mingguan
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              Sekali bayar
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              Panduan lengkap
            </span>
          </div>
        </div>

        {/* Hero visual placeholder */}
        <div className="mt-16 lg:mt-20">
          <div className="relative mx-auto max-w-4xl">
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <div className="grid grid-cols-3 gap-4 items-center">
                <div className="bg-blue-100 rounded-lg p-4 text-center">
                  <div className="w-8 h-8 bg-blue-600 rounded mx-auto mb-2"></div>
                  <p className="text-sm font-medium">Trigger</p>
                </div>
                <div className="flex justify-center">
                  <ArrowRight className="text-gray-400" />
                </div>
                <div className="bg-green-100 rounded-lg p-4 text-center">
                  <div className="w-8 h-8 bg-green-600 rounded mx-auto mb-2"></div>
                  <p className="text-sm font-medium">Action</p>
                </div>
              </div>
              <p className="text-center text-gray-600 mt-4 text-sm">
                Contoh: workflow n8n siap pakai dari 6000+ template
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;