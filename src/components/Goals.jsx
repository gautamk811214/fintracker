import { useState } from 'react';

function Goals() {
  const [goals, setGoals] = useState([
    { id: 1, name: "New Bike", target: 80000, saved: 45000, deadline: "2026-12-31" },
    { id: 2, name: "Emergency Fund", target: 300000, saved: 125000, deadline: "2026-10-01" },
  ]);

  const [newGoal, setNewGoal] = useState({ name: '', target: '', deadline: '' });

  const addGoal = (e) => {
    e.preventDefault();
    if (!newGoal.name || !newGoal.target) return;
    
    setGoals([...goals, {
      id: Date.now(),
      name: newGoal.name,
      target: Number(newGoal.target),
      saved: 0,
      deadline: newGoal.deadline
    }]);
    setNewGoal({ name: '', target: '', deadline: '' });
  };

  const updateSaved = (id, saved) => {
    setGoals(goals.map(goal => goal.id === id ? { ...goal, saved: Number(saved) } : goal));
  };

  return (
    <div>
      <h2 className="text-3xl font-semibold mb-8 text-gray-900 dark:text-white">Savings Goals</h2>

      {/* Add New Goal */}
      <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow mb-10">
        <h3 className="text-xl font-semibold mb-6 dark:text-white">Add New Goal</h3>
        <form onSubmit={addGoal} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input 
            type="text" 
            placeholder="Goal Name" 
            value={newGoal.name} 
            onChange={(e) => setNewGoal({...newGoal, name: e.target.value})}
            className="p-4 border rounded-2xl dark:bg-gray-700 dark:text-white"
            required 
          />
          <input 
            type="number" 
            placeholder="Target Amount" 
            value={newGoal.target} 
            onChange={(e) => setNewGoal({...newGoal, target: e.target.value})}
            className="p-4 border rounded-2xl dark:bg-gray-700 dark:text-white"
            required 
          />
          <input 
            type="date" 
            value={newGoal.deadline} 
            onChange={(e) => setNewGoal({...newGoal, deadline: e.target.value})}
            className="p-4 border rounded-2xl dark:bg-gray-700 dark:text-white"
          />
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-medium">
            Add Goal
          </button>
        </form>
      </div>

      {/* Goals List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {goals.map(goal => {
          const progress = Math.min(Math.round((goal.saved / goal.target) * 100), 100);
          return (
            <div key={goal.id} className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow">
              <div className="flex justify-between mb-4">
                <h3 className="font-semibold text-lg dark:text-white">{goal.name}</h3>
                <span className="text-sm text-gray-500 dark:text-gray-400">{progress}%</span>
              </div>

              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full mb-6 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

              <div className="flex justify-between text-sm mb-4">
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Saved</p>
                  <input 
                    type="number" 
                    value={goal.saved} 
                    onChange={(e) => updateSaved(goal.id, e.target.value)}
                    className="w-32 p-2 border rounded-xl dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div className="text-right">
                  <p className="text-gray-500 dark:text-gray-400">Target</p>
                  <p className="font-semibold">₹{goal.target.toLocaleString()}</p>
                </div>
              </div>

              <p className="text-xs text-gray-500 dark:text-gray-400">Deadline: {goal.deadline}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Goals;