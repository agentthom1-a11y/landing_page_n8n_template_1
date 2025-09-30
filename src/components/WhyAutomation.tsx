import React from 'react';
import { Clock, TrendingUp, Zap } from 'lucide-react';

const WhyAutomation: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Kerjaan berulang habis waktu—otomasi ambil alih
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Banyak tugas harian yang bisa diotomasi: kirim pesan, rekap data, pengingat, hingga publikasi konten. 
            Dengan n8n, Anda tidak perlu coding untuk menghubungkan layanan dan membuat alur kerja pintar.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-lg mb-4">
              <Clock className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Waktu Terbuang</h3>
            <p className="text-gray-600">
              Tugas berulang seperti input data, kirim laporan, dan follow-up menghabiskan 20+ jam per minggu.
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-lg mb-4">
              <TrendingUp className="w-8 h-8 text-yellow-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Peluang Hilang</h3>
            <p className="text-gray-600">
              Fokus pada pekerjaan manual mengurangi waktu untuk strategi dan pengembangan bisnis.
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-lg mb-4">
              <Zap className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Solusi Otomasi</h3>
            <p className="text-gray-600">
              Template n8n siap pakai memungkinkan Anda mengotomasi tugas dalam hitungan menit, bukan jam.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyAutomation;