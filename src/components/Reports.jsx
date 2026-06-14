import { useState } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

function Reports({ currency, currencies }) {
  const [transactions] = useState([
    { date: "2026-06-10", type: "Income", category: "Salary", amount: 4850, note: "Monthly Salary" },
    { date: "2026-06-12", type: "Expense", category: "Food", amount: 450, note: "Groceries" },
    { date: "2026-06-13", type: "Expense", category: "Transport", amount: 120, note: "Fuel" },
    { date: "2026-06-14", type: "Income", category: "Freelance", amount: 800, note: "Project Payment" },
  ]);

  const totalIncome = transactions.filter(t => t.type === "Income").reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === "Expense").reduce((sum, t) => sum + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("FinTrackr - Monthly Report", 20, 20);

    autoTable(doc, {
      startY: 30,
      head: [['Date', 'Type', 'Category', 'Amount', 'Note']],
      body: transactions.map(t => [
        t.date,
        t.type,
        t.category,
        `${currencies[currency]}${t.amount}`,
        t.note
      ]),
    });

    doc.save("FinTrackr_Report.pdf");
  };

  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(transactions);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Transactions");
    XLSX.writeFile(wb, "FinTrackr_Report.xlsx");
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-semibold dark:text-white">Reports</h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow text-center">
          <p className="text-gray-500 dark:text-gray-400">Total Income</p>
          <p className="text-4xl font-bold text-green-600 mt-3">{currencies[currency]}{totalIncome}</p>
        </div>
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow text-center">
          <p className="text-gray-500 dark:text-gray-400">Total Expense</p>
          <p className="text-4xl font-bold text-red-600 mt-3">-{currencies[currency]}{totalExpense}</p>
        </div>
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow text-center">
          <p className="text-gray-500 dark:text-gray-400">Net Balance</p>
          <p className="text-4xl font-bold text-blue-600 mt-3">{currencies[currency]}{balance}</p>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow overflow-hidden">
        <div className="p-6 border-b dark:border-gray-700 flex justify-between items-center">
          <h3 className="text-xl font-semibold dark:text-white">Recent Transactions</h3>
          <div className="flex gap-4">
            <button 
              onClick={exportPDF}
              className="bg-red-600 text-white px-6 py-3 rounded-2xl hover:bg-red-700 transition"
            >
              Download PDF
            </button>
            <button 
              onClick={exportExcel}
              className="bg-green-600 text-white px-6 py-3 rounded-2xl hover:bg-green-700 transition"
            >
              Download Excel
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="text-left p-5 font-medium dark:text-gray-300">Date</th>
                <th className="text-left p-5 font-medium dark:text-gray-300">Type</th>
                <th className="text-left p-5 font-medium dark:text-gray-300">Category</th>
                <th className="text-right p-5 font-medium dark:text-gray-300">Amount</th>
                <th className="text-left p-5 font-medium dark:text-gray-300">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-gray-700">
              {transactions.map((t, i) => (
                <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                  <td className="p-5">{t.date}</td>
                  <td className="p-5">
                    <span className={`px-3 py-1 rounded-full text-xs ${t.type === 'Income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {t.type}
                    </span>
                  </td>
                  <td className="p-5">{t.category}</td>
                  <td className={`p-5 text-right font-medium ${t.type === 'Income' ? 'text-green-600' : 'text-red-600'}`}>
                    {t.type === 'Income' ? '+' : '-'}{currencies[currency]}{t.amount}
                  </td>
                  <td className="p-5 text-gray-600 dark:text-gray-400">{t.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Reports;