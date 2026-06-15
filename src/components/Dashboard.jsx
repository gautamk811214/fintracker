function Dashboard({ currency, currencies }) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">Valoria Finance Dashboard</h2>
        <p className="text-gray-500 dark:text-gray-400">Welcome, Mr Valoria</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow">
          <p className="text-gray-500">Total Balance</p>
          <p className="text-4xl font-bold text-green-600 mt-3">12,458 {currencies[currency]}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow">
          <p className="text-gray-500">Monthly Expense</p>
          <p className="text-4xl font-bold text-red-600 mt-3">-2,340 {currencies[currency]}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow">
          <p className="text-gray-500">Investments</p>
          <p className="text-4xl font-bold text-blue-600 mt-3">28,750 {currencies[currency]}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow">
          <p className="text-gray-500">Savings Goal</p>
          <p className="text-4xl font-bold text-amber-600 mt-3">68%</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow">
        <h3 className="text-xl font-semibold mb-6">Recent Activity</h3>
        <p className="text-gray-500">No recent transactions. Add your first one to get started.</p>
      </div>
    </div>
  );
}

export default Dashboard;