'use client';

import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function DashboardPage() {
  // Sample analytics data
  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue ($)',
        data: [12000, 19000, 15000, 25000, 22000, 30000],
        borderColor: 'rgb(99, 102, 241)',
        backgroundColor: 'rgba(99, 102, 241, 0.2)',
        fill: true,
        tension: 0.4,
        borderWidth: 3,
        pointRadius: 6,
        pointHoverRadius: 8,
        pointBackgroundColor: 'rgb(99, 102, 241)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(99, 102, 241)',
      },
    ],
  };

  const usersData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Active Users',
        data: [450, 520, 380, 690, 510, 820, 750],
        backgroundColor: [
          'rgba(99, 102, 241, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(14, 165, 233, 0.8)',
          'rgba(6, 182, 212, 0.8)',
          'rgba(20, 184, 166, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(34, 197, 94, 0.8)',
        ],
        borderRadius: 8,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.5)',
      },
    ],
  };

  const trafficData = {
    labels: ['Direct', 'Organic', 'Referral', 'Social'],
    datasets: [
      {
        data: [35, 40, 15, 10],
        backgroundColor: [
          'rgba(99, 102, 241, 0.9)',
          'rgba(59, 130, 246, 0.9)',
          'rgba(16, 185, 129, 0.9)',
          'rgba(249, 115, 22, 0.9)',
        ],
        borderWidth: 4,
        borderColor: '#fff',
        hoverOffset: 15,
        hoverBorderColor: '#fff',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          usePointStyle: true,
          padding: 15,
          font: {
            size: 12,
            weight: 'bold' as const,
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        titleFont: {
          size: 14,
          weight: 'bold' as const,
        },
        bodyFont: {
          size: 13,
        },
        usePointStyle: true,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
          },
        },
      },
      y: {
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          font: {
            size: 11,
          },
        },
      },
    },
  };

  return (
    <div className="space-y-8">
      {/* Header with date */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Dashboard Overview</h2>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400 flex items-center gap-2">
            <span className="text-xl">📅</span>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-3">
          <button className="px-6 py-3 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl font-semibold text-gray-700 dark:text-gray-300 hover:border-indigo-500 dark:hover:border-indigo-500 transition-all duration-300 hover:shadow-lg">
            📊 Export Data
          </button>
          <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
            ➕ New Report
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="group relative bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-xl p-6 border border-white/20 backdrop-blur transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer overflow-hidden">
          <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-300"></div>
          <div className="relative flex items-center justify-between">
            <div className="text-white">
              <p className="text-sm font-medium opacity-90 mb-1">Total Revenue</p>
              <p className="text-4xl font-bold mt-2 mb-1">$123,456</p>
              <div className="flex items-center gap-2 mt-3">
                <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-lg text-xs font-bold text-white flex items-center gap-1">
                  <span className="text-sm">↑</span> 12%
                </span>
                <span className="text-xs text-white/80">vs last month</span>
              </div>
            </div>
            <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center transform transition-transform group-hover:rotate-12 group-hover:scale-110 shadow-lg">
              <span className="text-4xl">💰</span>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 to-yellow-200"></div>
        </div>

        <div className="group relative bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl shadow-xl p-6 border border-white/20 backdrop-blur transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer overflow-hidden">
          <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-300"></div>
          <div className="relative flex items-center justify-between">
            <div className="text-white">
              <p className="text-sm font-medium opacity-90 mb-1">Total Users</p>
              <p className="text-4xl font-bold mt-2 mb-1">8,549</p>
              <div className="flex items-center gap-2 mt-3">
                <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-lg text-xs font-bold text-white flex items-center gap-1">
                  <span className="text-sm">↑</span> 8%
                </span>
                <span className="text-xs text-white/80">vs last month</span>
              </div>
            </div>
            <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center transform transition-transform group-hover:rotate-12 group-hover:scale-110 shadow-lg">
              <span className="text-4xl">👥</span>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-200"></div>
        </div>

        <div className="group relative bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-xl p-6 border border-white/20 backdrop-blur transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer overflow-hidden">
          <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-300"></div>
          <div className="relative flex items-center justify-between">
            <div className="text-white">
              <p className="text-sm font-medium opacity-90 mb-1">Orders</p>
              <p className="text-4xl font-bold mt-2 mb-1">2,345</p>
              <div className="flex items-center gap-2 mt-3">
                <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-lg text-xs font-bold text-white flex items-center gap-1">
                  <span className="text-sm">↑</span> 15%
                </span>
                <span className="text-xs text-white/80">vs last month</span>
              </div>
            </div>
            <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center transform transition-transform group-hover:rotate-12 group-hover:scale-110 shadow-lg">
              <span className="text-4xl">🛍️</span>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-green-200"></div>
        </div>

        <div className="group relative bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl shadow-xl p-6 border border-white/20 backdrop-blur transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer overflow-hidden">
          <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-300"></div>
          <div className="relative flex items-center justify-between">
            <div className="text-white">
              <p className="text-sm font-medium opacity-90 mb-1">Conversion Rate</p>
              <p className="text-4xl font-bold mt-2 mb-1">3.24%</p>
              <div className="flex items-center gap-2 mt-3">
                <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-lg text-xs font-bold text-white flex items-center gap-1">
                  <span className="text-sm">↓</span> 2%
                </span>
                <span className="text-xs text-white/80">vs last month</span>
              </div>
            </div>
            <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center transform transition-transform group-hover:rotate-12 group-hover:scale-110 shadow-lg">
              <span className="text-4xl">📈</span>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-400 to-orange-200"></div>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="group bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-xl p-7 border border-gray-200/50 dark:border-gray-700/50 transform transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Revenue Trend</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Last 6 months performance</p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <span className="text-lg">📥</span>
              </button>
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <span className="text-lg">⚙️</span>
              </button>
            </div>
          </div>
          <div className="h-[320px]">
            <Line data={revenueData} options={chartOptions} />
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-indigo-500 rounded-full"></span>
              <span className="text-gray-600 dark:text-gray-400">Avg: <span className="font-bold text-gray-900 dark:text-white">$20,417</span></span>
            </div>
            <div className="text-green-600 dark:text-green-400 font-semibold">+25% Growth</div>
          </div>
        </div>

        <div className="group bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-xl p-7 border border-gray-200/50 dark:border-gray-700/50 transform transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Active Users</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Weekly user activity</p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <span className="text-lg">📥</span>
              </button>
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <span className="text-lg">⚙️</span>
              </button>
            </div>
          </div>
          <div className="h-[320px]">
            <Bar data={usersData} options={chartOptions} />
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
              <span className="text-gray-600 dark:text-gray-400">Peak: <span className="font-bold text-gray-900 dark:text-white">820 users</span></span>
            </div>
            <div className="text-green-600 dark:text-green-400 font-semibold">Saturday</div>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="group bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-xl p-7 border border-gray-200/50 dark:border-gray-700/50 transform transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Traffic Sources</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Visitor distribution</p>
            </div>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <span className="text-lg">⚙️</span>
            </button>
          </div>
          <div className="h-[250px] flex items-center justify-center">
            <Doughnut data={trafficData} options={chartOptions} />
          </div>
          <div className="mt-6 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-indigo-500 rounded"></span>
                <span className="text-gray-600 dark:text-gray-400">Direct</span>
              </div>
              <span className="font-bold text-gray-900 dark:text-white">35%</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-blue-500 rounded"></span>
                <span className="text-gray-600 dark:text-gray-400">Organic</span>
              </div>
              <span className="font-bold text-gray-900 dark:text-white">40%</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-green-500 rounded"></span>
                <span className="text-gray-600 dark:text-gray-400">Referral</span>
              </div>
              <span className="font-bold text-gray-900 dark:text-white">15%</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-orange-500 rounded"></span>
                <span className="text-gray-600 dark:text-gray-400">Social</span>
              </div>
              <span className="font-bold text-gray-900 dark:text-white">10%</span>
            </div>
          </div>
        </div>

        <div className="group bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-xl p-7 border border-gray-200/50 dark:border-gray-700/50 lg:col-span-2 transform transition-all duration-300 hover:shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Recent Activity</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Latest system events</p>
            </div>
            <button className="px-4 py-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors">
              View All →
            </button>
          </div>
          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
            {[
              { action: 'New user registered', description: 'John Doe created an account', time: '2 minutes ago', icon: '👤', color: 'from-blue-500 to-cyan-600' },
              { action: 'Order #12345 completed', description: 'Payment processed successfully', time: '15 minutes ago', icon: '✅', color: 'from-green-500 to-emerald-600' },
              { action: 'Payment received $450', description: 'Transaction ID: TXN-9876', time: '1 hour ago', icon: '💳', color: 'from-indigo-500 to-purple-600' },
              { action: 'New product added', description: 'iPhone 15 Pro Max added', time: '2 hours ago', icon: '🎁', color: 'from-pink-500 to-rose-600' },
              { action: 'User feedback submitted', description: '5-star review from customer', time: '3 hours ago', icon: '💬', color: 'from-orange-500 to-red-600' },
              { action: 'System backup completed', description: 'All data backed up', time: '5 hours ago', icon: '💾', color: 'from-gray-500 to-gray-600' },
            ].map((item, index) => (
              <div key={index} className="group/item flex items-start space-x-4 p-4 bg-gradient-to-r from-gray-50/50 to-gray-100/50 dark:from-gray-700/30 dark:to-gray-600/30 rounded-xl border border-gray-200/50 dark:border-gray-600/50 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-md hover:border-gray-300 dark:hover:border-gray-500 cursor-pointer">
                <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center shadow-lg transform transition-transform group-hover/item:rotate-12`}>
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{item.action}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{item.description}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-2 flex items-center gap-1">
                    <span>🕐</span> {item.time}
                  </p>
                </div>
                <div className="flex-shrink-0 opacity-0 group-hover/item:opacity-100 transition-opacity">
                  <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg">
                    <span>→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
