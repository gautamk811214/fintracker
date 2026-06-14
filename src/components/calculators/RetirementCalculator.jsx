import { useState } from 'react';

function RetirementCalculator({ currency, currencies }) {
  const [currentAge, setCurrentAge] = useState(30);
  const [retireAge, setRetireAge] = useState(60);
  const [monthlySave, setMonthlySave] = useState(500);
  const [returnRate, setReturnRate] = useState(10);
  const [inflationRate, setInflationRate] = useState(4);

  const years = retireAge - currentAge;
  const monthlyRate = returnRate / 1200;
  const fv = monthlySave * ((Math.pow(1 + monthlyRate, years * 12) - 1) / monthlyRate);
  const inflationAdjusted = fv / Math.pow(1 + inflationRate/100, years);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Current Age</label>
          <input 
            type="number" 
            value={currentAge} 
            onChange={(e) => setCurrentAge(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Retirement Age</label>
          <input 
            type="number" 
            value={retireAge} 
            onChange={(e) => setRetireAge(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Monthly Savings ({currencies[currency]})</label>
          <input 
            type="number" 
            value={monthlySave} 
            onChange={(e) => setMonthlySave(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Expected Return (%)</label>
          <input 
            type="number" 
            value={returnRate} 
            onChange={(e) => setReturnRate(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
      </div>

      <div>
        <label className="block text-sm mb-2 dark:text-gray-300">Inflation Rate (%)</label>
        <input 
          type="number" 
          step="0.1" 
          value={inflationRate} 
          onChange={(e) => setInflationRate(Number(e.target.value))} 
          className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-purple-50 dark:bg-gray-800 p-8 rounded-3xl text-center">
          <p className="text-gray-500 dark:text-gray-400">Projected Corpus</p>
          <p className="text-5xl font-bold text-purple-600">{currencies[currency]}{fv.toFixed(0)}</p>
        </div>
        <div className="bg-orange-50 dark:bg-gray-800 p-8 rounded-3xl text-center">
          <p className="text-gray-500 dark:text-gray-400">Inflation Adjusted</p>
          <p className="text-5xl font-bold text-orange-600">{currencies[currency]}{inflationAdjusted.toFixed(0)}</p>
        </div>
      </div>
    </div>
  );
}

export default RetirementCalculator;