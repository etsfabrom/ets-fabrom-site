
import React from "react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  bgImage?: string;
}

const PageHeader = ({ title, subtitle, bgImage }: PageHeaderProps) => {
  return (
    <div 
      className="relative bg-fabrom-primary py-16 md:py-24"
      style={bgImage ? { backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
    >
      {bgImage && <div className="absolute inset-0 bg-fabrom-primary/80"></div>}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-white mb-3 animate-fade-in">{title}</h1>
          {subtitle && (
            <p className="text-white/80 text-lg md:text-xl font-light animate-slide-up">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PageHeader;
