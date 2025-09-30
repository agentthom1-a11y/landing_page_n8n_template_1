import React from 'react';
import { TrendingUp, MessageCircle, Calendar, FileSpreadsheet, Send, BarChart3 } from 'lucide-react';
import Card from './ui/Card';

const UseCases: React.FC = () => {
  const useCases = [
    {
      icon: <TrendingUp className="w-6 h-6 text-blue-600" />,
      title: "Trading & Sinyal",
      desc: "tarik data, filter sinyal, kirim notifikasi"
    },
    {
      icon: <Send className="w-6 h-6 text-green-600" />,
      title: "Konten & Upload",
      desc: "buat, jadwalkan, dan unggah otomatis"
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-purple-600" />,
      title: "Pesan Otomatis",
      desc: "kirim WhatsApp/Telegram/Email berbasis trigger"
    },
    {
      icon: <Calendar className="w-6 h-6 text-yellow-600" />,
      title: "Pengingat Jadwal",
      desc: "follow‑up invoice, tugas, janji temu"
    },
    {
      icon: <FileSpreadsheet className="w-6 h-6 text-orange-600" />,
      title: "Catat Data Harian",
      desc: "log aktivitas ke Google Sheets/DB"
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-indigo-600" />,
      title: "Laporan & Notifikasi",
      desc: "ringkasan harian/mingguan ke channel tim"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white" id="fitur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Contoh Penggunaan Template
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dari komunikasi hingga analisis data—semua kebutuhan otomasi Anda tersedia
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <Card
              key={index}
              icon={useCase.icon}
              title={useCase.title}
              desc={useCase.desc}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;