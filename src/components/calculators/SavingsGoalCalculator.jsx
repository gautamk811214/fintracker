import { useState } from 'react';

function SavingsGoalCalculator({ currency, currencies }) {
  const [target, setTarget] = useState(50000);
  const [current, setCurrent] = useState(12000);
  const [monthly, setMonthly] = useState(800);
  const [rate, setRate] = useState(8);

  const monthlyRate = rate / 1200;
  let months = 0;
  let projected = current;

  while (projected < target && months < 1200) {
    projected = projected * (1 + monthlyRate) + monthly;
    months++;
  }

  const years = (months / 12).toFixed(1);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Target Amount ({currencies[currency]})</label>
          <input 
            type="number" 
            value={target} 
            onChange={(e) => setTarget(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Current Savings ({currencies[currency]})</label>
          <input 
            type="number" 
            value={current} 
            onChange={(e) => setCurrent(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Monthly Contribution ({currencies[currency]})</label>
          <input 
            type="number" 
            value={monthly} 
            onChange={(e) => setMonthly(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Expected Return (%)</label>
          <input 
            type="number" 
            value={rate} 
            onChange={(e) => setRate(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-green-50 dark:from-gray-800 dark:to-gray-700 p-12 rounded-3xl text-center">
        <p className="text-gray-500 dark:text-gray-400">Time to Reach Goal</p>
        <p className="text-6xl font-bold text-blue-600 mt-4">{years} Years</p>
        <p className="text-sm text-gray-500 mt-3">({months} months)</p>
      </div>
    </div>
  );
}

export default SavingsGoalCalculator;