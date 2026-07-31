import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => {
  return (
    <div className="text-center mb-10">
      <h2 className="text-4xl md:text-5xl font-bold text-text-main mb-3 relative inline-block">
        {title}
        <span className="absolute -bottom-2 left-0 w-full h-3 bg-accent-1 -z-10 rounded-full opacity-50"></span>
      </h2>
      {subtitle && <p className="text-lg text-gray-600 font-medium mt-2">{subtitle}</p>}
    </div>
  );
};
