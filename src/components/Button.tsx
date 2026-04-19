import React, { type ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary';

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  href?: string;
  onClick?: () => void;
}

export function Button({ children, variant = 'primary', className = '', href, onClick }: ButtonProps) {
  
  const baseClasses = "inline-flex items-center px-6 py-3.5 rounded-full font-medium transition-all duration-300 text-[15px]";
  
  let variantClasses = "";
  
  if (variant === 'primary') {
    variantClasses = `
      bg-[#051A24] text-white 
      hover:bg-[#0D212C] 
      shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_2px_4px_rgba(0,0,0,0.1),0_8px_16px_rgba(5,26,36,0.1)]
      hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_4px_8px_rgba(0,0,0,0.15),0_12px_24px_rgba(5,26,36,0.15)]
      hover:-translate-y-0.5
    `;
  } else if (variant === 'secondary') {
    variantClasses = `
      bg-white text-[#051A24] border border-gray-100
      hover:bg-gray-50
      shadow-[0_2px_8px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.02)]
      hover:shadow-[0_4px_12px_rgba(0,0,0,0.06),0_12px_32px_rgba(0,0,0,0.04)]
      hover:-translate-y-0.5
    `;
  } else if (variant === 'tertiary') {
    variantClasses = `
      bg-white text-[#051A24]
      hover:bg-slate-50
      shadow-[0_2px_4px_rgba(0,0,0,0.04)]
      hover:shadow-[0_4px_8px_rgba(0,0,0,0.08)]
    `;
  }

  const Tag = href ? 'a' : 'button';

  return (
    <Tag 
      href={href}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {children}
    </Tag>
  );
}
