import { useState } from 'react';

function Budget({ addTransaction }) {
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');

  const categories = type === 'income' 
    ? ['Salary', 'Freelance', 'Investment', 'Other'] 
    : ['Food', 'Rent', 'Transport', 'Shopping', 'Bills', 'Other'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !category || !description) {
      alert("Please fill all fields");
      return;
    }
    addTransaction(type, amount, category, description);
    setAmount('');
    setCategory('');
    setDescription('');
  };

  return (
    <div>
      <h2 className="text-3xl font-semibold mb-8 text-gray-900 dark:text-white">Budget Tracker</h2>
      
      <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow max-w-2xl">
        <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Add Transaction</h3>
        
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <select 
            value={type} 
            onChange={(e) => setType(e.target.value)} 
            className="p-4 border rounded-2xl dark:bg-gray-700 dark:text-white"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <input 
            type="number" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
            placeholder="Amount" 
            className="p-4 border rounded-2xl dark:bg-gray-700 dark:text-white" 
            required 
          />

          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)} 
            className="p-4 border rounded-2xl dark:bg-gray-700 dark:text-white" 
            required
          >
            <option value="">Category</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <input 
            type="text" 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder="Description" 
            className="p-4 border rounded-2xl md:col-span-2 dark:bg-gray-700 dark:text-white" 
            required 
          />

          <button 
            type="submit" 
            className="bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-medium"
          >
            Add Transaction
          </button>
        </form>
      </div>
    </div>
  );
}

export default Budget;