import { useState } from 'react';

function FIRECalculator({ currency, currencies }) {
  const [currentSavings, setCurrentSavings] = useState(50000);
  const [monthlyContribution, setMonthlyContribution] = useState(1500);
  const [annualReturn, setAnnualReturn] = useState(7);
  const [fireNumber, setFireNumber] = useState(1000000);

  const yearsToFIRE = Math.log(fireNumber / currentSavings) / Math.log(1 + (annualReturn / 100)) || 0;

  return (
    <div className="space-y-8">
      <div>
        <label className="block text-sm mb-2 dark:text-gray-300">Current Savings ({currencies[currency]})</label>
        <input 
          type="number" 
          value={currentSavings} 
          onChange={(e) => setCurrentSavings(Number(e.target.value))} 
          className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
      </div>

      <div>
        <label className="block text-sm mb-2 dark:text-gray-300">Monthly Contribution ({currencies[currency]})</label>
        <input 
          type="number" 
          value={monthlyContribution} 
          onChange={(e) => setMonthlyContribution(Number(e.target.value))} 
          className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Annual Return (%)</label>
          <input 
            type="number" 
            value={annualReturn} 
            onChange={(e) => setAnnualReturn(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">FIRE Number ({currencies[currency]})</label>
          <input 
            type="number" 
            value={fireNumber} 
            onChange={(e) => setFireNumber(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
      </div>

      <div className="bg-green-50 dark:bg-gray-800 p-12 rounded-3xl text-center">
        <p className="text-gray-500 dark:text-gray-400">Years to Financial Independence</p>
        <p className="text-6xl font-bold text-green-600 mt-4">
          {Math.max(0, Math.ceil(yearsToFIRE))} Years
        </p>
      </div>
    </div>
  );
}

export default FIRECalculator;