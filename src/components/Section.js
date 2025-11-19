import React from 'react';

const Section = ({ title, subtitle, children, className }) => {
  return (
    <section className={`py-16 ${className}`}>
      <div className="container mx-auto px-4 text-center">
        {title && <h2 className="text-4xl font-bold text-dark-blue mb-3">{title}</h2>}
        {subtitle && <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">{subtitle}</p>}
        <div className="text-left">
          {children}
        </div>
      </div>
    </section>
  );
};

export default Section;