import React from 'react';

interface BadgeProps {
  tone?: 'success' | 'info' | 'warning';
  children: React.ReactNode;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ tone = 'info', children, className = '' }) => {
  const toneClasses = {
    success: "bg-green-100 text-green-800 border-green-200",
    info: "bg-blue-100 text-blue-800 border-blue-200",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-200"
  };

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${toneClasses[tone]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;