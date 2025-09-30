import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import Button from './ui/Button';

const FinalCTA: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
          Waktu Anda terlalu berharga untuk tugas berulang
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Bergabung dengan ribuan pengguna yang sudah menghemat waktu dan meningkatkan produktivitas dengan template n8n kami.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            variant="primary" 
            size="lg" 
            icon={<ArrowRight size={20} />}
            className="bg-green-600 hover:bg-green-700"
          >
            Dapatkan 6000+ Template
          </Button>
          <Button 
            variant="ghost" 
            size="lg" 
            icon={<Play size={20} />}
            className="text-white border-white hover:bg-white hover:text-gray-900"
          >
            Coba Demo
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;