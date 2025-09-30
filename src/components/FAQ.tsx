import React from 'react';
import Accordion from './ui/Accordion';

const FAQ: React.FC = () => {
  const faqItems = [
    {
      q: "Butuh skill coding?",
      a: (
        <p>
          Tidak. n8n berbasis <em>low-code</em> dengan antarmuka visual. Template kami sudah siap pakai—tinggal impor dan jalankan.
        </p>
      )
    },
    {
      q: "Apakah bisa dimodifikasi?",
      a: (
        <p>
          Bisa. Semua template <strong>editable</strong>. Anda dapat menyesuaikan sesuai kebutuhan spesifik Anda.
        </p>
      )
    },
    {
      q: "Update seperti apa?",
      a: (
        <p>
          Tambahan template baru & perbaikan tiap minggu. Anda akan mendapat tautan pembaruan otomatis.
        </p>
      )
    },
    {
      q: "Bagaimana cara impor?",
      a: (
        <p>
          Unggah file JSON ke n8n → sesuaikan credential. Panduan lengkap disertakan untuk setiap template.
        </p>
      )
    },
    {
      q: "Apakah ada panduan?",
      a: (
        <p>
          Ya, panduan lengkap disertakan. Mulai dari instalasi n8n hingga penggunaan template spesifik.
        </p>
      )
    },
    {
      q: "Lisensi?",
      a: (
        <p>
          Untuk penggunaan pribadi & bisnis Anda. Detail lengkap tersedia di halaman lisensi.
        </p>
      )
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Pertanyaan yang Sering Ditanyakan
          </h2>
        </div>

        <Accordion items={faqItems} />
      </div>
    </section>
  );
};

export default FAQ;