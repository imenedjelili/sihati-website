import React from 'react';

const FeatureCard = ({ icon, title, description, className }) => {
  return (
    <div className={`text-center p-4 ${className}`}>
      <div className="text-accent-blue text-4xl mb-4 inline-block p-3 border-2 border-accent-blue rounded-full">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-dark-blue mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default FeatureCard;