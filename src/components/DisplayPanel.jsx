import React from 'react';

function DisplayPanel({ tipPerPerson, totalPerPerson, onClear }) {
  const ResultItem = ({ label, value }) => (
    <div className="flex justify-between items-center mb-4">
      <div>
        <p className="text-white text-lg">{label}</p>
        <p className="text-gray-400 text-sm">/ person</p>
      </div>
      <p className="text-teal-400 text-4xl font-bold">${value}</p>
    </div>
  );

  return (
    <div className="bg-teal-800 rounded-xl p-6 flex flex-col justify-between">
      <div>
        <ResultItem label="Tip Amount" value={tipPerPerson} />
        <ResultItem label="Total" value={totalPerPerson} />
      </div>
      <button
        className="bg-teal-500 text-teal-800 font-bold py-3 mt-8 rounded-md hover:bg-teal-300 transition-colors"
        onClick={onClear}
      >
        Clear All
      </button>
    </div>
  );
}

export default DisplayPanel;
