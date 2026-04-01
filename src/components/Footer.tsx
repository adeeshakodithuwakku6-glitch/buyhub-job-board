import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Twitter, Linkedin, Facebook, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-gray-200 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Briefcase size={20} />
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">BuyHub-The Job Finder</span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed">
              The world's leading job board platform for tech professionals and employers.
              Find your dream role or hire top talent today.
            </p>
            <div className="mt-6 flex items-center gap-4 text-gray-400">
              <Twitter size={20} className="hover:text-blue-400 cursor-pointer" />
              <Linkedin size={20} className="hover:text-blue-700 cursor-pointer" />
              <Facebook size={20} className="hover:text-blue-600 cursor-pointer" />
              <Instagram size={20} className="hover:text-pink-600 cursor-pointer" />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">For Job Seekers</h3>
            <ul className="mt-4 space-y-3">
              <li><Link to="/jobs" className="text-sm text-gray-500 hover:text-blue-600">Browse Jobs</Link></li>
              <li><Link to="/dashboard" className="text-sm text-gray-500 hover:text-blue-600">User Dashboard</Link></li>
              <li><Link to="/jobs" className="text-sm text-gray-500 hover:text-blue-600">Job Alerts</Link></li>
              <li><Link to="/jobs" className="text-sm text-gray-500 hover:text-blue-600">Career Advice</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">For Employers</h3>
            <ul className="mt-4 space-y-3">
              <li><Link to="/employer" className="text-sm text-gray-500 hover:text-blue-600">Post a Job</Link></li>
              <li><Link to="/employer" className="text-sm text-gray-500 hover:text-blue-600">Employer Dashboard</Link></li>
              <li><Link to="/employer" className="text-sm text-gray-500 hover:text-blue-600">Pricing Plans</Link></li>
              <li><Link to="/employer" className="text-sm text-gray-500 hover:text-blue-600">Hiring Solutions</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">Company</h3>
            <ul className="mt-4 space-y-3">
              <li><Link to="/" className="text-sm text-gray-500 hover:text-blue-600">About Us</Link></li>
              <li><Link to="/" className="text-sm text-gray-500 hover:text-blue-600">Contact Support</Link></li>
              <li><Link to="/" className="text-sm text-gray-500 hover:text-blue-600">Privacy Policy</Link></li>
              <li><Link to="/" className="text-sm text-gray-500 hover:text-blue-600">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-100 pt-8 text-center text-sm text-gray-400">
          <p>© 2026 ADEESHA-THE SOFTWARE MASTER. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
