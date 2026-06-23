import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'red' | 'yellow' | 'gray' | 'dark';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'red',
  className = '',
}) => {
  const baseStyle = "inline-flex items-center px-3 py-1 text-xs font-semibold tracking-widest uppercase rounded font-orbitron";
  
  const variants = {
    red: "bg-brand-red text-white",
    yellow: "bg-brand-yellow text-bg-dark",
    gray: "bg-white/10 text-white border border-white/10",
    dark: "bg-bg-card text-white border border-white/20",
  };

  return (
    <span className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
