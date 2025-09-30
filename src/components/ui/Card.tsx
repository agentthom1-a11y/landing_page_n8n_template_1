import React from 'react';

interface CardProps {
  title: string;
  desc?: string;
  icon?: React.ReactNode;
  href?: string;
  className?: string;
}

const Card: React.FC<CardProps> = ({ title, desc, icon, href, className = '' }) => {
  const CardContent = () => (
    <div className={`bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 ${className}`}>
      {icon && (
        <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-50 rounded-lg mb-4">
          {icon}
        </div>
      )}
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      {desc && <p className="text-gray-600 text-sm">{desc}</p>}
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block">
        <CardContent />
      </a>
    );
  }

  return <CardContent />;
};

export default Card;