import { useState } from 'react';

function Investments({ currency, currencies }) {
  return (
    <div>
      <h2 className="text-3xl font-semibold mb-8 dark:text-white">Investments</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow">
          <h3 className="text-xl font-semibold mb-6 dark:text-white">Portfolio Breakdown</h3>
          <div className="space-y-4">
            <div className="flex justify-between"><span>Stocks</span><span className="font-medium">58%</span></div>
            <div className="flex justify-between"><span>Mutual Funds</span><span className="font-medium">25%</span></div>
            <div className="flex justify-between"><span>Bonds</span><span className="font-medium">12%</span></div>
            <div className="flex justify-between"><span>Cash</span><span className="font-medium">5%</span></div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow">
          <h3 className="text-xl font-semibold mb-6 dark:text-white">Market Indices</h3>
          <div className="space-y-4 text-sm">
            <div>Dow Jones: +0.8%</div>
            <div>Nasdaq: +1.2%</div>
            <div>S&amp;P 500: +0.6%</div>
            <div>Gold: -0.3%</div>
            <div>Crude Oil: +2.1%</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Investments;