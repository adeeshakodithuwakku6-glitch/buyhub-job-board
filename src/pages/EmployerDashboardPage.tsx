import React from 'react';
import { LayoutDashboard, Briefcase, Users, Calendar, Plus, Search, Bell, MoreVertical, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const EmployerDashboardPage: React.FC = () => {
  const stats = [
    { label: 'Active Listings', value: '12', change: '+2', trend: 'up', icon: <Briefcase size={24} />, color: 'bg-blue-50 text-blue-600' },
    { label: 'Total Applicants', value: '458', change: '+12%', trend: 'up', icon: <Users size={24} />, color: 'bg-purple-50 text-purple-600' },
    { label: 'Interviews Scheduled', value: '24', change: '-5%', trend: 'down', icon: <Calendar size={24} />, color: 'bg-green-50 text-green-600' },
  ];

  const recentListings = [
    { title: 'Senior Product Designer', applicants: 45, status: 'Active', posted: '2 days ago' },
    { title: 'Frontend Engineer (React)', applicants: 128, status: 'Active', posted: '1 day ago' },
    { title: 'Marketing Manager', applicants: 32, status: 'Paused', posted: '5 days ago' },
    { title: 'Backend Developer', applicants: 89, status: 'Active', posted: '1 week ago' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-12 lg:flex-row">
        {/* Sidebar */}
        <aside className="hidden w-64 flex-shrink-0 lg:block">
          <div className="sticky top-24 space-y-8">
            <div className="flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-8 text-center">
              <div className="h-20 w-20 overflow-hidden rounded-2xl bg-blue-50 p-4">
                <img
                  src="https://picsum.photos/seed/buyhub/200/200"
                  alt="Company Logo"
                  className="h-full w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h2 className="mt-4 text-xl font-bold text-gray-900">BuyHub Inc.</h2>
              <p className="text-sm font-medium text-gray-500">Premium Employer</p>
              <button className="mt-6 w-full rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white transition-all hover:bg-blue-700">
                Manage Company
              </button>
            </div>

            <nav className="space-y-2">
              <button className="flex w-full items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 text-sm font-bold text-blue-600">
                <LayoutDashboard size={20} />
                Command Center
              </button>
              <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-gray-500 hover:bg-gray-50 hover:text-blue-600">
                <Briefcase size={20} />
                Job Listings
              </button>
              <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-gray-500 hover:bg-gray-50 hover:text-blue-600">
                <Users size={20} />
                Applicants
              </button>
              <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-gray-500 hover:bg-gray-50 hover:text-blue-600">
                <Calendar size={20} />
                Schedules
              </button>
              <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-gray-500 hover:bg-gray-50 hover:text-blue-600">
                <TrendingUp size={20} />
                Analytics
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Employer Command Center</h1>
              <p className="mt-1 text-gray-500">Manage your hiring pipeline and job listings.</p>
            </div>
            <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-blue-700">
              <Plus size={20} />
              Post a New Job
            </button>
          </div>

          {/* Stats Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}>
                    {stat.icon}
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-bold ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {stat.change}
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Listings Table */}
          <div className="mt-12 rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <div className="flex items-center justify-between border-b border-gray-100 px-8 py-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Listings</h2>
              <div className="flex items-center gap-4">
                <div className="relative hidden sm:block">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="text"
                    placeholder="Search listings..."
                    className="rounded-lg border border-gray-200 py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <button className="text-sm font-bold text-blue-600 hover:underline">View All</button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-xs font-bold uppercase tracking-wider text-gray-500">
                    <th className="px-8 py-4">Job Title</th>
                    <th className="px-8 py-4">Applicants</th>
                    <th className="px-8 py-4">Status</th>
                    <th className="px-8 py-4">Posted</th>
                    <th className="px-8 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recentListings.map((listing, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-8 py-4">
                        <span className="text-sm font-bold text-gray-900">{listing.title}</span>
                      </td>
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-2">
                          <div className="flex -space-x-2">
                            {[1, 2, 3].map((i) => (
                              <div key={i} className="h-6 w-6 overflow-hidden rounded-full border-2 border-white bg-gray-100">
                                <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                              </div>
                            ))}
                          </div>
                          <span className="text-xs font-medium text-gray-500">+{listing.applicants - 3} more</span>
                        </div>
                      </td>
                      <td className="px-8 py-4">
                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                          listing.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'
                        }`}>
                          {listing.status}
                        </span>
                      </td>
                      <td className="px-8 py-4 text-sm text-gray-500">{listing.posted}</td>
                      <td className="px-8 py-4 text-right">
                        <button className="text-gray-400 hover:text-gray-600">
                          <MoreVertical size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Hiring Insights */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900">Hiring Insights</h3>
              <p className="mt-1 text-sm text-gray-500">Your application volume over the last 30 days.</p>
              <div className="mt-8 flex h-48 items-end justify-between gap-2">
                {[40, 65, 45, 90, 75, 55, 80, 60, 95, 70, 85, 50].map((height, i) => (
                  <div key={i} className="w-full rounded-t-lg bg-blue-100 transition-all hover:bg-blue-600" style={{ height: `${height}%` }}></div>
                ))}
              </div>
              <div className="mt-4 flex justify-between text-xs font-medium text-gray-400">
                <span>Sep 01</span>
                <span>Sep 15</span>
                <span>Sep 30</span>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900">Top Talent Sources</h3>
              <p className="mt-1 text-sm text-gray-500">Where your best candidates are coming from.</p>
              <div className="mt-8 space-y-6">
                {[
                  { source: 'Direct Search', value: 45, color: 'bg-blue-600' },
                  { source: 'Referrals', value: 30, color: 'bg-purple-600' },
                  { source: 'Social Media', value: 15, color: 'bg-green-600' },
                  { source: 'Other', value: 10, color: 'bg-gray-400' },
                ].map((item) => (
                  <div key={item.source}>
                    <div className="flex items-center justify-between text-sm font-medium">
                      <span className="text-gray-700">{item.source}</span>
                      <span className="text-gray-900">{item.value}%</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-gray-100">
                      <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.value}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default EmployerDashboardPage;
