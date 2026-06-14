import { useState } from 'react';

function NetWorthCalculator({ currency, currencies }) {
  const [assets, setAssets] = useState(250000);
  const [liabilities, setLiabilities] = useState(80000);

  const netWorth = assets - liabilities;

  return (
    <div className="space-y-8">
      <div>
        <label className="block text-sm mb-2 dark:text-gray-300">Total Assets ({currencies[currency]})</label>
        <input 
          type="number" 
          value={assets} 
          onChange={(e) => setAssets(Number(e.target.value))} 
          className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
      </div>

      <div>
        <label className="block text-sm mb-2 dark:text-gray-300">Total Liabilities ({currencies[currency]})</label>
        <input 
          type="number" 
          value={liabilities} 
          onChange={(e) => setLiabilities(Number(e.target.value))} 
          className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
      </div>

      <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700 p-12 rounded-3xl text-center">
        <p className="text-gray-500 dark:text-gray-400 text-lg">Your Net Worth</p>
        <p className={`text-6xl font-bold mt-6 ${netWorth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {currencies[currency]}{netWorth.toLocaleString()}
        </p>
      </div>
    </div>
  );
}

export default NetWorthCalculator;