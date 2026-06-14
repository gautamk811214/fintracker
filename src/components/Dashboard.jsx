import { useState, useEffect } from 'react';

function Dashboard({ currency, currencies }) {
  const [news, setNews] = useState([]);
  const [tweets, setTweets] = useState([]);

  useEffect(() => {
    setNews([
      {
        title: "JPMorgan Chase plans powerful AI agents this year",
        source: "CNBC",
        time: "2h ago",
        link: "https://www.cnbc.com/2026/06/14/jpmorgan-ai-agents.html"
      },
      {
        title: "UK Economy Shrinks 0.1% amid Global Pressures",
        source: "CNBC",
        time: "5h ago",
        link: "https://www.cnbc.com/2026/06/14/uk-gdp-shrinks.html"
      },
      {
        title: "Goldman Sachs & JPMorgan ease office rules for World Cup",
        source: "FT",
        time: "3h ago",
        link: "https://www.ft.com/content/goldman-jpmorgan-world-cup"
      },
      {
        title: "BTS-mania to boost South Korea's economy",
        source: "CNBC",
        time: "1d ago",
        link: "https://www.cnbc.com/2026/06/13/bts-south-korea-economy.html"
      }
    ]);

    setTweets([
      {
        text: "The World Cup could add $17 billion to the U.S. economy. Here are the stocks set to benefit...",
        author: "CNBC",
        time: "Just now",
        link: "https://www.cnbc.com/2026/06/14/world-cup-economic-impact.html"
      },
      {
        text: "What happened when 40 leading minds envisioned U.S. society in 2030 with AI...",
        author: "WSJ",
        time: "Yesterday",
        link: "https://www.wsj.com/articles/ai-future-society-2030"
      },
      {
        text: "Jeff Bezos on AI: It will bring significant productivity and raise living standards.",
        author: "CNBC",
        time: "2d ago",
        link: "https://www.cnbc.com/2026/06/12/jeff-bezos-ai-productivity.html"
      }
    ]);
  }, []);

  return (
    <div className="space-y-10">
      <h2 className="text-4xl font-bold mb-2 dark:text-white">Dashboard</h2>
      <p className="text-gray-500 dark:text-gray-400">Welcome back • Real-time Finance Overview</p>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-lg">
          <p className="text-gray-500 dark:text-gray-400">Total Balance</p>
          <p className="text-4xl font-bold text-green-600 mt-3">{currencies[currency]}12,458.75</p>
        </div>
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-lg">
          <p className="text-gray-500 dark:text-gray-400">Monthly Income</p>
          <p className="text-4xl font-bold text-blue-600 mt-3">{currencies[currency]}4,850</p>
        </div>
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-lg">
          <p className="text-gray-500 dark:text-gray-400">Monthly Expense</p>
          <p className="text-4xl font-bold text-red-600 mt-3">-{currencies[currency]}2,340</p>
        </div>
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-lg">
          <p className="text-gray-500 dark:text-gray-400">Savings Rate</p>
          <p className="text-4xl font-bold text-purple-600 mt-3">52%</p>
        </div>
      </div>

      {/* News & Tweets Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Finance News */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3 dark:text-white">
            <span>📰</span> Latest Finance & Banking News
          </h3>
          <div className="space-y-6">
            {news.map((item, i) => (
              <a 
                key={i} 
                href={item.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block border-b border-gray-200 dark:border-gray-700 pb-6 last:border-0 last:pb-0 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-2xl p-3 -mx-3 transition-colors group"
              >
                <h4 className="font-medium leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 dark:text-white">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  {item.source} • {item.time}
                </p>
              </a>
            ))}
          </div>
        </div>

        {/* Finance Giants Tweets - Now Clickable */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3 dark:text-white">
            <span>🐦</span> Latest from Finance Giants
          </h3>
          <div className="space-y-6">
            {tweets.map((tweet, i) => (
              <a 
                key={i} 
                href={tweet.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block bg-gray-50 dark:bg-gray-800 p-5 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all group"
              >
                <p className="italic text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  "{tweet.text}"
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">- {tweet.author} • {tweet.time}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;