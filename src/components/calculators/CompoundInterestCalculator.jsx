import { useState } from 'react';

function CompoundInterestCalculator({ currency, currencies }) {
  const [principal, setPrincipal] = useState(10000);
  const [rate, setRate] = useState(12);
  const [time, setTime] = useState(10);
  const [compounds, setCompounds] = useState(12);

  const futureValue = principal * Math.pow(1 + (rate / 100) / compounds, compounds * time);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Principal Amount ({currencies[currency]})</label>
          <input 
            type="number" 
            value={principal} 
            onChange={(e) => setPrincipal(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Annual Interest Rate (%)</label>
          <input 
            type="number" 
            value={rate} 
            onChange={(e) => setRate(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Time (Years)</label>
          <input 
            type="number" 
            value={time} 
            onChange={(e) => setTime(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Compounds Per Year</label>
          <input 
            type="number" 
            value={compounds} 
            onChange={(e) => setCompounds(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
      </div>

      <div className="bg-purple-50 dark:bg-gray-800 p-12 rounded-3xl text-center">
        <p className="text-gray-500 dark:text-gray-400">Future Value</p>
        <p className="text-6xl font-bold text-purple-600 mt-4">{currencies[currency]}{futureValue.toFixed(0)}</p>
      </div>
    </div>
  );
}

export default CompoundInterestCalculator;