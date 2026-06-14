import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';

import Dashboard from './components/Dashboard';
import Budget from './components/Budget';
import Investments from './components/Investments';
import Loans from './components/Loans';
import Goals from './components/Goals';
import Calculators from './components/Calculators';
import Reports from './components/Reports';
import AuthModal from './components/AuthModal';

// Calculator Imports
import MortgageCalculator from './components/calculators/MortgageCalculator';
import LoanEMICalculator from './components/calculators/LoanEMICalculator';
import RetirementCalculator from './components/calculators/RetirementCalculator';
import InvestmentGrowthCalculator from './components/calculators/InvestmentGrowthCalculator';
import InflationCalculator from './components/calculators/InflationCalculator';
import NetWorthCalculator from './components/calculators/NetWorthCalculator';
import FIRECalculator from './components/calculators/FIRECalculator';
import DebtPayoffCalculator from './components/calculators/DebtPayoffCalculator';
import SavingsGoalCalculator from './components/calculators/SavingsGoalCalculator';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [modal, setModal] = useState(null);
  const [authModal, setAuthModal] = useState(true);
  const [pricingModal, setPricingModal] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [currency, setCurrency] = useState('USD');
  const [user, setUser] = useState(null);
  const [showCookieConsent, setShowCookieConsent] = useState(true);

  const currencies = {
    USD: '$', GBP: '£', EUR: '€', INR: '₹', AED: 'د.إ', SAR: '﷼',
    QAR: '﷼', KWD: 'د.ك', OMR: '﷼', BHD: 'د.ب', CNY: '¥'
  };

  // Auto login popup every 20 seconds
  useEffect(() => {
    let interval;
    if (!user) {
      interval = setInterval(() => setAuthModal(true), 20000);
    }
    return () => clearInterval(interval);
  }, [user]);

  const handleLoginSuccess = (u) => {
    setUser(u);
    setAuthModal(false);
  };

  const tabs = ['dashboard', 'budget', 'investments', 'loans', 'goals', 'calculators', 'reports'];

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-8 py-5 flex justify-between items-center">
          <h1 className="text-3xl font-bold">FinTrackr</h1>
          
          <div className="flex items-center gap-4">
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="bg-transparent border px-4 py-2 rounded-xl dark:bg-gray-800">
              {Object.keys(currencies).map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <button onClick={() => setPricingModal(true)} className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-5 py-2.5 rounded-2xl text-sm font-medium">
              Pricing - Minimal
            </button>

            <button onClick={() => setDarkMode(!darkMode)} className="p-3 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800">
              {darkMode ? '☀️' : '🌙'}
            </button>

            <button onClick={() => setAuthModal(true)} className="bg-blue-600 text-white px-6 py-2.5 rounded-2xl text-sm">
              {user ? 'Account' : 'Login'}
            </button>
          </div>
        </div>

        <nav className="max-w-6xl mx-auto px-8 border-t border-gray-200 dark:border-gray-800">
          <div className="flex gap-8 overflow-x-auto pb-1">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-6 border-b-2 text-sm font-medium whitespace-nowrap capitalize ${
                  activeTab === tab ? 'border-blue-600 text-blue-600 dark:text-blue-400' : 'border-transparent hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-8">
        {activeTab === 'dashboard' && <Dashboard currency={currency} currencies={currencies} />}
        {activeTab === 'budget' && <Budget />}
        {activeTab === 'investments' && <Investments currency={currency} currencies={currencies} />}
        {activeTab === 'loans' && <Loans currency={currency} currencies={currencies} />}
        {activeTab === 'goals' && <Goals />}
        {activeTab === 'calculators' && <Calculators setModal={setModal} />}
        {activeTab === 'reports' && <Reports currency={currency} currencies={currencies} />}
      </main>

      {/* Calculator Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100] p-4" onClick={() => setModal(null)}>
          <div className="bg-white dark:bg-gray-900 rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-auto" onClick={e => e.stopPropagation()}>
            <div className="sticky top-0 bg-white dark:bg-gray-900 p-6 border-b flex justify-between items-center">
              <h2 className="text-2xl font-semibold dark:text-white">{modal}</h2>
              <button onClick={() => setModal(null)} className="text-4xl text-gray-400 hover:text-red-500">×</button>
            </div>
            <div className="p-8">
              {modal === 'Mortgage Calculator' && <MortgageCalculator currency={currency} currencies={currencies} />}
              {modal === 'Loan EMI Calculator' && <LoanEMICalculator currency={currency} currencies={currencies} />}
              {modal === 'Retirement Calculator' && <RetirementCalculator currency={currency} currencies={currencies} />}
              {modal === 'SIP Calculator' && <InvestmentGrowthCalculator currency={currency} currencies={currencies} />}
              {modal === 'Inflation Calculator' && <InflationCalculator currency={currency} currencies={currencies} />}
              {modal === 'Net Worth Calculator' && <NetWorthCalculator currency={currency} currencies={currencies} />}
              {modal === 'FIRE Calculator' && <FIRECalculator currency={currency} currencies={currencies} />}
              {modal === 'Debt Snowball Calculator' && <DebtPayoffCalculator />}
              {modal === 'Savings Goal Calculator' && <SavingsGoalCalculator currency={currency} currencies={currencies} />}
              {modal === 'Compound Interest Calculator' && <InvestmentGrowthCalculator currency={currency} currencies={currencies} />}
            </div>
          </div>
        </div>
      )}

      <AuthModal isOpen={authModal} onClose={() => setAuthModal(false)} onSuccess={handleLoginSuccess} />

      {/* Pricing Modal */}
      {pricingModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[200]" onClick={() => setPricingModal(false)}>
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-10 max-w-md text-center" onClick={e => e.stopPropagation()}>
            <h2 className="text-2xl font-bold mb-6 dark:text-white">Pricing - Minimal Plan</h2>
            <p className="text-5xl font-bold mb-2">$1<span className="text-xl font-normal">/week</span></p>
            <p className="text-gray-500 mb-8">First 7 days completely free.<br />Cancel anytime.</p>
            <button className="w-full bg-green-600 text-white py-4 rounded-2xl font-medium mb-4">
              Start 7 Days Free Trial
            </button>
            <button onClick={() => setPricingModal(false)} className="text-gray-500 underline">Close</button>
          </div>
        </div>
      )}

      {/* Cookie Consent - Bottom Right */}
      {showCookieConsent && (
        <div className="fixed bottom-6 right-6 bg-white dark:bg-gray-900 border p-5 rounded-2xl shadow-2xl z-[300] max-w-xs">
          <p className="text-sm mb-4">We use cookies to improve your experience.</p>
          <button onClick={() => setShowCookieConsent(false)} className="bg-blue-600 text-white px-6 py-3 rounded-2xl w-full text-sm">Accept</button>
        </div>
      )}
    </div>
  );
}

export default App;