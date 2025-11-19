import React from 'react';

const Button = ({ children, onClick, className, type = 'button', variant = 'primary' }) => {
  const baseStyles = "px-6 py-3 rounded font-medium transition duration-200 shadow-sm";

  const variants = {
    primary: "bg-accent-blue hover:bg-hover-blue text-white",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
    outline: "border border-accent-blue text-accent-blue hover:bg-accent-blue hover:text-white",
    text: "text-accent-blue hover:underline",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;