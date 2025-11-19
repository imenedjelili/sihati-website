import React from 'react';

const Input = ({ label, type, placeholder, value, onChange, rows, required, ...rest }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}{required && <span className="text-red-500">*</span>}</label>
      {type === 'textarea' ? (
        <textarea
          rows={rows || 3}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-accent-blue focus:ring-accent-blue sm:text-sm py-2 px-3 resize-none"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          {...rest}
        ></textarea>
      ) : (
        <input
          type={type}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-accent-blue focus:ring-accent-blue sm:text-sm py-2 px-3"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          {...rest}
        />
      )}
    </div>
  );
};

export default Input;