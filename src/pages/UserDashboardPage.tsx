import React from 'react';
import { LayoutDashboard, Briefcase, Calendar, CheckCircle2, TrendingUp, Users, Settings, LogOut, Search, Bell } from 'lucide-react';
import { MOCK_JOBS } from '../constants';

const UserDashboardPage: React.FC = () => {
  const stats = [
    { label: 'Applications', value: '24', icon: <Briefcase size={24} />, color: 'bg-blue-50 text-blue-600' },
    { label: 'Interviews', value: '8', icon: <Calendar size={24} />, color: 'bg-purple-50 text-purple-600' },
    { label: 'Offers', value: '2', icon: <CheckCircle2 size={24} />, color: 'bg-green-50 text-green-600' },
  ];

  const pipeline = [
    { company: 'BuyHub', role: 'Senior Product Designer', status: 'Interview', date: 'Oct 12, 2026' },
    { company: 'TechFlow', role: 'Frontend Engineer', status: 'Applied', date: 'Oct 10, 2026' },
    { company: 'GrowthScale', role: 'Marketing Manager', status: 'Rejected', date: 'Oct 08, 2026' },
    { company: 'DataStream', role: 'Backend Developer', status: 'Offer', date: 'Oct 05, 2026' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-12 lg:flex-row">
        {/* Sidebar */}
        <aside className="hidden w-64 flex-shrink-0 lg:block">
          <div className="sticky top-24 space-y-8">
            <div className="flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-8 text-center">
              <div className="h-20 w-20 overflow-hidden rounded-full border-4 border-blue-50 bg-gray-100">
                <img
                  src="https://picsum.photos/seed/user/200/200"
                  alt="User"
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h2 className="mt-4 text-xl font-bold text-gray-900">Alex Johnson</h2>
              <p className="text-sm font-medium text-gray-500">Product Designer</p>
              <button className="mt-6 w-full rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white transition-all hover:bg-blue-700">
                Edit Profile
              </button>
            </div>

            <nav className="space-y-2">
              <button className="flex w-full items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 text-sm font-bold text-blue-600">
                <LayoutDashboard size={20} />
                Dashboard
              </button>
              <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-gray-500 hover:bg-gray-50 hover:text-blue-600">
                <Briefcase size={20} />
                My Applications
              </button>
              <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-gray-500 hover:bg-gray-50 hover:text-blue-600">
                <Calendar size={20} />
                Interviews
              </button>
              <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-gray-500 hover:bg-gray-50 hover:text-blue-600">
                <Settings size={20} />
                Settings
              </button>
              <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50">
                <LogOut size={20} />
                Sign Out
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">Welcome back, Alex!</h1>
            <div className="flex items-center gap-4">
              <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-gray-400 shadow-sm hover:text-blue-600">
                <Bell size={20} />
              </button>
              <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-gray-400 shadow-sm hover:text-blue-600">
                <Search size={20} />
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* Application Pipeline */}
          <div className="mt-12 rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <div className="flex items-center justify-between border-b border-gray-100 px-8 py-6">
              <h2 className="text-xl font-bold text-gray-900">Application Pipeline</h2>
              <button className="text-sm font-bold text-blue-600 hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-xs font-bold uppercase tracking-wider text-gray-500">
                    <th className="px-8 py-4">Company</th>
                    <th className="px-8 py-4">Role</th>
                    <th className="px-8 py-4">Status</th>
                    <th className="px-8 py-4">Date</th>
                    <th className="px-8 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {pipeline.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 overflow-hidden rounded bg-gray-100">
                            <img
                              src={`https://picsum.photos/seed/${item.company}/100/100`}
                              alt={item.company}
                              className="h-full w-full object-contain"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <span className="text-sm font-bold text-gray-900">{item.company}</span>
                        </div>
                      </td>
                      <td className="px-8 py-4 text-sm text-gray-600">{item.role}</td>
                      <td className="px-8 py-4">
                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                          item.status === 'Interview' ? 'bg-blue-50 text-blue-600' :
                          item.status === 'Applied' ? 'bg-yellow-50 text-yellow-600' :
                          item.status === 'Rejected' ? 'bg-red-50 text-red-600' :
                          'bg-green-50 text-green-600'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-8 py-4 text-sm text-gray-500">{item.date}</td>
                      <td className="px-8 py-4 text-right">
                        <button className="text-sm font-bold text-blue-600 hover:underline">Details</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recommended Jobs */}
          <div className="mt-12">
            <h2 className="text-xl font-bold text-gray-900">Recommended for You</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {MOCK_JOBS.slice(0, 2).map((job) => (
                <div key={job.id} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:border-blue-200 transition-all">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 overflow-hidden rounded bg-gray-100">
                        <img src={job.logo} alt={job.company} className="h-full w-full object-contain" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-gray-900">{job.title}</h4>
                        <p className="text-xs text-gray-500">{job.company} • {job.location}</p>
                      </div>
                    </div>
                    <button className="text-blue-600 hover:text-blue-700">
                      <Briefcase size={18} />
                    </button>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-600">{job.salary}</span>
                    <button className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700">
                      Apply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default UserDashboardPage;
