import React from 'react';

function InputGroup({ label, icon, value, onChange, type = 'text', placeholder = '', min = '0', error = '' }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label htmlFor={label} className="text-gray-600 font-bold">
          {label}
        </label>
        {error && <span className="text-red-500 text-sm font-bold">{error}</span>}
      </div>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-2xl font-bold">{icon === 'person' ? '👤' : icon}</span>
        <input
          id={label}
          type={type}
          value={value}
          onChange={onChange}
          className={`bg-gray-100 p-2 pl-12 pr-4 rounded-md w-full text-right text-2xl font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 ${error ? 'ring-2 ring-red-500' : ''}`}
          placeholder={placeholder}
          min={min}
          aria-label={label}
        />
      </div>
    </div>
  );
}

export default InputGroup;
