import React from 'react';

function TipButton({ percentage, onClick, isActive }) {
  return (
    <button
      className={`py-2 rounded-md text-white text-xl font-bold transition-colors
        ${isActive ? 'bg-teal-500' : 'bg-teal-700 hover:bg-teal-400'}`}
      onClick={onClick}
    >
      {percentage}%
    </button>
  );
}

export default TipButton;
