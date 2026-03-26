import React, { useState, useEffect } from 'react';
import InputGroup from './InputGroup';
import TipButton from './TipButton';
import DisplayPanel from './DisplayPanel';

const tipPercentages = [5, 10, 15, 25, 50];

function TipCalculator() {
  const [billAmount, setBillAmount] = useState('');
  const [tipPercentage, setTipPercentage] = useState(0);
  const [numberOfPeople, setNumberOfPeople] = useState('');
  const [customTip, setCustomTip] = useState('');

  const [tipPerPerson, setTipPerPerson] = useState('0.00');
  const [totalPerPerson, setTotalPerPerson] = useState('0.00');

  useEffect(() => {
    if (billAmount > 0 && numberOfPeople > 0) {
      const bill = parseFloat(billAmount);
      const people = parseInt(numberOfPeople);
      const tip = tipPercentage / 100;

      const calculatedTipAmount = bill * tip;
      const totalBillWithTip = bill + calculatedTipAmount;

      setTipPerPerson((calculatedTipAmount / people).toFixed(2));
      setTotalPerPerson((totalBillWithTip / people).toFixed(2));
    } else {
      setTipPerPerson('0.00');
      setTotalPerPerson('0.00');
    }
  }, [billAmount, tipPercentage, numberOfPeople]);

  const handleClear = () => {
    setBillAmount('');
    setTipPercentage(0);
    setNumberOfPeople('');
    setCustomTip('');
    setTipPerPerson('0.00');
    setTotalPerPerson('0.00');
  };

  const handleBillChange = (e) => {
    setBillAmount(e.target.value);
  };

  const handleTipChange = (percent) => {
    setTipPercentage(percent);
    setCustomTip(''); // Clear custom tip if a button is selected
  };

  const handleCustomTipChange = (e) => {
    const value = e.target.value;
    setCustomTip(value);
    if (value) {
      setTipPercentage(parseFloat(value));
    } else {
      setTipPercentage(0);
    }
  };

  const handlePeopleChange = (e) => {
    setNumberOfPeople(e.target.value);
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
      {/* Input Section */}
      <div className="space-y-6">
        <InputGroup
          label="Bill"
          icon="$"
          value={billAmount}
          onChange={handleBillChange}
          type="number"
          min="0"
          placeholder="0"
        />

        <div>
          <h3 className="text-gray-600 font-bold mb-2">Select Tip %</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {tipPercentages.map((percent) => (
              <TipButton
                key={percent}
                percentage={percent}
                onClick={() => handleTipChange(percent)}
                isActive={tipPercentage === percent}
              />
            ))}
            <input
              type="number"
              placeholder="Custom"
              className="bg-gray-100 text-center py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 text-2xl font-bold text-gray-700 w-full"
              value={customTip}
              onChange={handleCustomTipChange}
              min="0"
            />
          </div>
        </div>

        <InputGroup
          label="Number of People"
          icon="person"
          value={numberOfPeople}
          onChange={handlePeopleChange}
          type="number"
          min="1"
          placeholder="0"
          error={numberOfPeople === '0' ? "Can't be zero" : ''}
        />
      </div>

      {/* Display Section */}
      <DisplayPanel
        tipPerPerson={tipPerPerson}
        totalPerPerson={totalPerPerson}
        onClear={handleClear}
      />
    </div>
  );
}

export default TipCalculator;
