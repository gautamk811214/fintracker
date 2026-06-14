import { useState } from 'react';

function InflationCalculator({ currency, currencies }) {
  const [amount, setAmount] = useState(1000);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(6);

  const future = amount * Math.pow(1 + rate / 100, years);

  return (
    <div className="space-y-8">
      <div>
        <label className="block text-sm mb-2 dark:text-gray-300">Current Amount ({currencies[currency]})</label>
        <input 
          type="number" 
          value={amount} 
          onChange={(e) => setAmount(Number(e.target.value))} 
          className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Years</label>
          <input 
            type="number" 
            value={years} 
            onChange={(e) => setYears(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Inflation Rate (%)</label>
          <input 
            type="number" 
            step="0.1" 
            value={rate} 
            onChange={(e) => setRate(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
      </div>

      <div className="bg-orange-50 dark:bg-gray-800 p-10 rounded-3xl text-center">
        <p className="text-gray-500 dark:text-gray-400">Future Value After Inflation</p>
        <p className="text-5xl font-bold text-orange-600 mt-3">
          {currencies[currency]}{future.toFixed(0)}
        </p>
      </div>
    </div>
  );
}

export default InflationCalculator;