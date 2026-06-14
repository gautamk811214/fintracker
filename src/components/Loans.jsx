import LoanEMICalculator from './calculators/LoanEMICalculator';

function Loans({ currency, currencies }) {
  return (
    <div>
      <h2 className="text-3xl font-semibold mb-8 text-gray-900 dark:text-white">Loans</h2>
      
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow">
          <h3 className="text-xl font-semibold mb-6 dark:text-white">Loan EMI Calculator</h3>
          <LoanEMICalculator currency={currency} currencies={currencies} />
        </div>
      </div>

      <div className="mt-8 text-center text-gray-500 dark:text-gray-400 text-sm">
        More loan tools (Mortgage, Refinance, etc.) coming soon in Calculators tab.
      </div>
    </div>
  );
}

export default Loans;