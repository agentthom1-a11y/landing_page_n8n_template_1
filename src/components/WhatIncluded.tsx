import React from 'react';
import { FileText, Folder, BookOpen, RefreshCw } from 'lucide-react';

const WhatIncluded: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Apa Saja di Dalam Paket?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-gray-50 rounded-xl p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-lg mb-4">
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-3">Ribuan file sistem otomatis</h3>
            <p className="text-gray-600 text-sm">siap dipakai</p>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-lg mb-4">
              <Folder className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-3">Dikelompokkan</h3>
            <p className="text-gray-600 text-sm">per fungsi/kategori (komunikasi, data, pengingat, integrasi, konten, laporan)</p>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-lg mb-4">
              <BookOpen className="w-8 h-8 text-yellow-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-3">Panduan penggunaan & cara memakai</h3>
            <p className="text-gray-600 text-sm">template disertakan</p>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-lg mb-4">
              <RefreshCw className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-3">Pembaruan mingguan</h3>
            <p className="text-gray-600 text-sm">dengan akses seumur hidup</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIncluded;