function Dashboard({ currency, currencies }) {
  return (
    <div className="space-y-8">
      {/* Valoria Header Image in Dashboard */}
      <div className="flex justify-center mb-8">
        <img 
          src="/header_img.png" 
          alt="Mr Valoria Finance Agent" 
          className="h-24 w-auto drop-shadow-2xl"
        />
      </div>

      <div>
        <h2 className="text-4xl font-bold mb-2 text-gray-900">Valoria Finance Dashboard</h2>
        <p className="text-gray-500">Welcome, Mr Valoria - New User Overview</p>
      </div>

      {/* Stats Cards - Zero for New Users */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-8 rounded-3xl shadow text-center">
          <p className="text-gray-500">Total Balance</p>
          <p className="text-4xl font-bold text-green-600 mt-3">0 {currencies[currency]}</p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow text-center">
          <p className="text-gray-500">Monthly Expense</p>
          <p className="text-4xl font-bold text-red-600 mt-3">0 {currencies[currency]}</p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow text-center">
          <p className="text-gray-500">Investments</p>
          <p className="text-4xl font-bold text-blue-600 mt-3">0 {currencies[currency]}</p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow text-center">
          <p className="text-gray-500">Savings Goal</p>
          <p className="text-4xl font-bold text-amber-600 mt-3">0%</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-8 rounded-3xl shadow">
        <h3 className="text-xl font-semibold mb-6">Recent Activity</h3>
        <div className="text-center py-12 text-gray-400">
          <p>No recent transactions yet</p>
          <p className="text-sm mt-2">Add your first transaction to get started</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;