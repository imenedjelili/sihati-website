import React from 'react';

const ProcessStep = ({ stepNumber, title, description, className }) => {
  return (
    <div className={`relative text-center p-4 ${className}`}>
      <div className="flex items-center justify-center mb-4">
        <div className="w-12 h-12 rounded-full bg-accent-blue text-white flex items-center justify-center text-xl font-bold">
          {stepNumber}
        </div>
      </div>
      <h4 className="text-lg font-semibold text-dark-blue mb-2">{title}</h4>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
};

export default ProcessStep;