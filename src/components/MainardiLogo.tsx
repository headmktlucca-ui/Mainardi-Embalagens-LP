import React from 'react';
import logoImg from '../assets/images/regenerated_image_1785374013506.png';

interface MainardiLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
}

export const MainardiLogo: React.FC<MainardiLogoProps> = ({
  className = '',
  size = 'md',
}) => {
  // Size dimensions for height
  const heightClass = {
    sm: 'h-8 sm:h-9',
    md: 'h-11 sm:h-12',
    lg: 'h-14 sm:h-16',
  }[size];

  return (
    <div className={`inline-flex items-center ${className}`}>
      <img
        src={logoImg}
        alt="Logo Mainardi Embalagens"
        style={{ width: '160px', height: '75px' }}
        className="object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-102 max-w-full"
      />
    </div>
  );
};

