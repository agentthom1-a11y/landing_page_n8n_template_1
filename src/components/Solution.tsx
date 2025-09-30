import React from 'react';
import { Download, Settings, Play } from 'lucide-react';

const Solution: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Semua yang Anda butuhkan untuk mulai otomatisasi—sekarang
          </h2>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
              <Download className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">6000+ workflow n8n</h3>
            <p className="text-gray-600 text-sm">format JSON</p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
              <Play className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Siap pakai</h3>
            <p className="text-gray-600 text-sm">tinggal impor & sesuaikan</p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mb-4">
              <Settings className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Panduan penggunaan</h3>
            <p className="text-gray-600 text-sm">langkah demi langkah</p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
              <div className="w-6 h-6 bg-purple-600 rounded"></div>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Update rutin mingguan</h3>
            <p className="text-gray-600 text-sm">akses via tautan pembaruan</p>
          </div>
        </div>

        {/* 3 Steps */}
        <div className="bg-gray-50 rounded-2xl p-8 lg:p-12">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            3 Langkah Mulai
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-600 text-white rounded-full font-bold text-lg mb-4">
                1
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Impor template</h4>
              <p className="text-gray-600 text-sm">Upload file JSON ke n8n workspace Anda</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-600 text-white rounded-full font-bold text-lg mb-4">
                2
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Sambungkan akun/credential</h4>
              <p className="text-gray-600 text-sm">Hubungkan dengan layanan yang ingin digunakan</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-600 text-white rounded-full font-bold text-lg mb-4">
                3
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Jalankan & atur jadwal</h4>
              <p className="text-gray-600 text-sm">Aktifkan workflow dan nikmati otomasi</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;