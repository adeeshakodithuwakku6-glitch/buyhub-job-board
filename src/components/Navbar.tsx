import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, User, LayoutDashboard, Search, Bell, Menu } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();

  const navLinks = [
    { name: 'Find Jobs', path: '/jobs', icon: <Search size={18} /> },
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { name: 'Employer', path: '/employer', icon: <Briefcase size={18} /> },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Briefcase size={20} />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">BuyHub-The Job Finder</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-blue-600 ${
                  location.pathname === link.path ? 'text-blue-600' : 'text-gray-600'
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100">
            <Bell size={20} />
          </button>
          <Link
            to="/dashboard"
            className="flex items-center gap-2 rounded-full border border-gray-200 bg-white p-1 pr-3 hover:bg-gray-50"
          >
            <div className="h-7 w-7 overflow-hidden rounded-full bg-gray-100">
              <img
                src="https://picsum.photos/seed/user/100/100"
                alt="User"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-sm font-medium text-gray-700">Profile</span>
          </Link>
          <button className="md:hidden text-gray-600">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
