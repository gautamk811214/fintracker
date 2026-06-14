function Calculators({ setModal }) {
  const calculators = [
    "Mortgage Calculator", "Loan EMI Calculator", "Retirement Calculator",
    "SIP Calculator", "Inflation Calculator", "Net Worth Calculator",
    "FIRE Calculator", "Debt Snowball Calculator", "Savings Goal Calculator"
  ];

  return (
    <div>
      <h2 className="text-3xl font-semibold mb-8 dark:text-white">Finance Calculators</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {calculators.map((name, i) => (
          <div
            key={i}
            onClick={() => setModal(name)}
            className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow cursor-pointer hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <h3 className="font-semibold text-lg dark:text-white">{name}</h3>
            <p className="text-sm text-gray-500 mt-2">Instant Results</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Calculators;