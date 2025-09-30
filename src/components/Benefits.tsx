import React from 'react';
import { CheckCircle, Users, Puzzle, RefreshCw } from 'lucide-react';

const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: <CheckCircle className="w-8 h-8 text-green-600" />,
      title: "Lengkap & terstruktur",
      desc: "pilih, impor, jalan"
    },
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: "Mudah",
      desc: "cocok pemula, tanpa keahlian teknis"
    },
    {
      icon: <Puzzle className="w-8 h-8 text-purple-600" />,
      title: "Fleksibel",
      desc: "personal & bisnis"
    },
    {
      icon: <RefreshCw className="w-8 h-8 text-yellow-600" />,
      title: "Update mingguan",
      desc: "koleksi terus bertambah"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Keunggulan Template n8n Kami
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-xl shadow-sm mb-4">
                {benefit.icon}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600 text-sm">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;