import React from 'react';

const Card = ({ title, description, icon, children, className }) => {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      {icon && <div className="text-accent-blue text-3xl mb-4">{icon}</div>}
      {title && <h3 className="text-xl font-semibold text-dark-blue mb-3">{title}</h3>}
      {description && <p className="text-gray-600 mb-4">{description}</p>}
      {children}
    </div>
  );
};

export default Card;