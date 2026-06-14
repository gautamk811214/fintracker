import { useState } from 'react';

function LoanEMICalculator({ currency, currencies }) {
  const [principal, setPrincipal] = useState(500000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(5);

  const monthlyRate = rate / 1200;
  const months = years * 12;
  const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Loan Amount ({currencies[currency]})</label>
          <input 
            type="number" 
            value={principal} 
            onChange={(e) => setPrincipal(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Interest Rate (%)</label>
          <input 
            type="number" 
            step="0.1" 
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

      <div className="bg-blue-50 dark:bg-gray-800 p-8 rounded-3xl text-center">
        <p className="text-gray-500 dark:text-gray-400">Monthly EMI</p>
        <p className="text-5xl font-bold text-blue-600 mt-3">
          {currencies[currency]}{emi.toFixed(2)}
        </p>
      </div>
    </div>
  );
}

export default LoanEMICalculator;