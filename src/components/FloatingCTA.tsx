import React from 'react';
import { ArrowRight } from 'lucide-react';

const FloatingCTA: React.FC = () => {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      setIsVisible(scrollPercentage > 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
      <div className="bg-green-600 text-white rounded-lg shadow-lg p-4 flex items-center justify-between">
        <div>
          <p className="font-semibold text-sm">6000+ Template n8n</p>
          <p className="text-xs opacity-90">Sekali bayar, update selamanya</p>
        </div>
        <button className="bg-white text-green-600 px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 hover:bg-gray-50 transition-colors">
          Beli <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default FloatingCTA;