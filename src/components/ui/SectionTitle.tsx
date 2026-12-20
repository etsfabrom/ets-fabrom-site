
import React from "react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

const SectionTitle = ({ title, subtitle, centered = false, light = false }: SectionTitleProps) => {
  return (
    <div className={`mb-10 ${centered ? "text-center" : ""}`}>
      <h2 className={`mb-3 ${light ? "text-white" : "text-fabrom-primary"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg ${light ? "text-white/80" : "text-gray-600"}`}>
          {subtitle}
        </p>
      )}
      <div 
        className={`h-1 w-16 mt-4 ${light ? "bg-fabrom-secondary" : "bg-fabrom-secondary"} ${
          centered ? "mx-auto" : ""
        }`}
      ></div>
    </div>
  );
};

export default SectionTitle;
