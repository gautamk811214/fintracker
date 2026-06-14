import { useState } from 'react';

function DebtPayoffCalculator() {
  const [debts, setDebts] = useState([
    { id: 1, name: "Credit Card", balance: 8500, rate: 24, minPayment: 250 },
    { id: 2, name: "Personal Loan", balance: 14500, rate: 14, minPayment: 380 },
    { id: 3, name: "Car Loan", balance: 6200, rate: 9, minPayment: 180 }
  ]);
  const [extraPayment, setExtraPayment] = useState(500);
  const [method, setMethod] = useState('snowball');

  const totalDebt = debts.reduce((sum, d) => sum + d.balance, 0);
  const totalMinPayment = debts.reduce((sum, d) => sum + d.minPayment, 0);
  const estimatedMonths = Math.ceil(totalDebt / (totalMinPayment + extraPayment));

  const addDebt = () => {
    const newDebt = { id: Date.now(), name: "New Debt", balance: 5000, rate: 12, minPayment: 150 };
    setDebts([...debts, newDebt]);
  };

  const updateDebt = (id, field, value) => {
    setDebts(debts.map(debt => 
      debt.id === id ? { ...debt, [field]: field === 'name' ? value : Number(value) } : debt
    ));
  };

  const removeDebt = (id) => {
    setDebts(debts.filter(debt => debt.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-semibold dark:text-white">Debt Snowball / Avalanche Calculator</h3>
        <button onClick={addDebt} className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-medium">+ Add Debt</button>
      </div>

      <div className="space-y-4">
        {debts.map(debt => (
          <div key={debt.id} className="bg-gray-50 dark:bg-gray-800 p-6 rounded-3xl grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            <div className="md:col-span-2">
              <input 
                type="text" 
                value={debt.name} 
                onChange={(e) => updateDebt(debt.id, 'name', e.target.value)} 
                className="w-full p-3 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
            </div>
            <div>
              <input 
                type="number" 
                value={debt.balance} 
                onChange={(e) => updateDebt(debt.id, 'balance', e.target.value)} 
                className="w-full p-3 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
            </div>
            <div>
              <input 
                type="number" 
                step="0.1" 
                value={debt.rate} 
                onChange={(e) => updateDebt(debt.id, 'rate', e.target.value)} 
                className="w-full p-3 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
            </div>
            <div>
              <input 
                type="number" 
                value={debt.minPayment} 
                onChange={(e) => updateDebt(debt.id, 'minPayment', e.target.value)} 
                className="w-full p-3 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
            </div>
            <button onClick={() => removeDebt(debt.id)} className="text-red-500 hover:text-red-600 text-xl">✕</button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm mb-2 dark:text-gray-300">Extra Monthly Payment</label>
          <input 
            type="number" 
            value={extraPayment} 
            onChange={(e) => setExtraPayment(Number(e.target.value))} 
            className="w-full p-4 border rounded-2xl dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-xl" 
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm mb-2 dark:text-gray-300">Payoff Method</label>
          <div className="flex gap-3">
            <button 
              onClick={() => setMethod('snowball')} 
              className={`flex-1 py-4 rounded-2xl font-medium ${method === 'snowball' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 dark:text-white'}`}
            >
              Snowball (Smallest First)
            </button>
            <button 
              onClick={() => setMethod('avalanche')} 
              className={`flex-1 py-4 rounded-2xl font-medium ${method === 'avalanche' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 dark:text-white'}`}
            >
              Avalanche (Highest Interest First)
            </button>
          </div>
        </div>
      </div>

      <div className="bg-green-50 dark:bg-gray-800 p-10 rounded-3xl text-center">
        <p className="text-gray-500 dark:text-gray-400">Estimated Time to Debt Free</p>
        <p className="text-6xl font-bold text-green-600 mt-4">{estimatedMonths} Months</p>
      </div>
    </div>
  );
}

export default DebtPayoffCalculator;