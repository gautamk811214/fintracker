import { useState } from 'react';

function InvestmentGrowthCalculator({ currency, currencies }) {
  const [initial, setInitial] = useState(10000);
  const [monthly, setMonthly] = useState(500);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(15);

  const monthlyRate = rate / 1200;
  const months = years * 12;
  const fv = initial * Math.pow(1 + monthlyRate, months) + monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);

  return (
    <div className="space-y-8">
      <div>
        <label className="block text-sm mb-2 dark:text-gray-300">Initial Amount ({currencies[currency]})</label>
        <input 
          type="number" 
          value={initial} 
          onChange={(e) => setInitial(Number(e.target.value))} 
          className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
      </div>

      <div>
        <label className="block text-sm mb-2 dark:text-gray-300">Monthly Investment ({currencies[currency]})</label>
        <input 
          type="number" 
          value={monthly} 
          onChange={(e) => setMonthly(Number(e.target.value))} 
          className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Expected Return (%)</label>
          <input 
            type="number" 
            value={rate} 
            onChange={(e) => setRate(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Years</label>
          <input 
            type="number" 
            value={years} 
            onChange={(e) => setYears(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
      </div>

      <div className="bg-purple-50 dark:bg-gray-800 p-10 rounded-3xl text-center">
        <p className="text-gray-500 dark:text-gray-400">Future Value</p>
        <p className="text-5xl font-bold text-purple-600 mt-3">{currencies[currency]}{fv.toFixed(0)}</p>
      </div>
    </div>
  );
}

export default InvestmentGrowthCalculator;