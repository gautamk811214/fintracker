import { useState } from 'react';

function MortgageCalculator({ currency, currencies }) {
  const [loanAmount, setLoanAmount] = useState(300000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);

  const monthlyRate = interestRate / 1200;
  const numPayments = loanTerm * 12;
  const emi = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments) / (Math.pow(1 + monthlyRate, numPayments) - 1);
  const totalPayment = emi * numPayments;
  const totalInterest = totalPayment - loanAmount;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Loan Amount ({currencies[currency]})</label>
          <input 
            type="number" 
            value={loanAmount} 
            onChange={(e) => setLoanAmount(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Interest Rate (%)</label>
          <input 
            type="number" 
            step="0.1" 
            value={interestRate} 
            onChange={(e) => setInterestRate(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Loan Term (Years)</label>
          <input 
            type="number" 
            value={loanTerm} 
            onChange={(e) => setLoanTerm(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <div className="bg-blue-50 dark:bg-gray-800 p-6 rounded-3xl">
          <p className="text-gray-500 dark:text-gray-400">Monthly EMI</p>
          <p className="text-4xl font-bold text-blue-600">{currencies[currency]}{emi.toFixed(2)}</p>
        </div>
        <div className="bg-red-50 dark:bg-gray-800 p-6 rounded-3xl">
          <p className="text-gray-500 dark:text-gray-400">Total Interest</p>
          <p className="text-4xl font-bold text-red-600">{currencies[currency]}{totalInterest.toFixed(0)}</p>
        </div>
        <div className="bg-green-50 dark:bg-gray-800 p-6 rounded-3xl">
          <p className="text-gray-500 dark:text-gray-400">Total Payment</p>
          <p className="text-4xl font-bold text-green-600">{currencies[currency]}{totalPayment.toFixed(0)}</p>
        </div>
      </div>
    </div>
  );
}

export default MortgageCalculator;