import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Briefcase, TrendingUp, Users, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CATEGORIES, MOCK_JOBS } from '../constants';
import JobCard from '../components/JobCard';

const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-blue-600 py-20 lg:py-32">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-white blur-3xl"></div>
          <div className="absolute -right-20 -bottom-20 h-96 w-96 rounded-full bg-white blur-3xl"></div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Find Your Next <span className="text-blue-200">Dream Career</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mx-auto mt-6 max-w-2xl text-lg text-blue-100"
            >
              Connect with top companies hiring for design, engineering, marketing, and more.
              Your future starts here.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mx-auto mt-10 max-w-4xl rounded-2xl bg-white p-2 shadow-2xl"
            >
              <div className="flex flex-col gap-2 md:flex-row md:items-center">
                <div className="flex flex-1 items-center gap-3 px-4 py-3">
                  <Search className="text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Job title, keywords, or company"
                    className="w-full border-none bg-transparent text-gray-900 focus:outline-none focus:ring-0"
                  />
                </div>
                <div className="hidden h-8 w-px bg-gray-200 md:block"></div>
                <div className="flex flex-1 items-center gap-3 px-4 py-3">
                  <MapPin className="text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="City, state, or remote"
                    className="w-full border-none bg-transparent text-gray-900 focus:outline-none focus:ring-0"
                  />
                </div>
                <button className="rounded-xl bg-blue-600 px-8 py-3 text-sm font-bold text-white transition-all hover:bg-blue-700">
                  Search Jobs
                </button>
              </div>
            </motion.div>

            <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-blue-100">
              <span>Popular:</span>
              <Link to="/jobs" className="underline hover:text-white">Product Designer</Link>
              <Link to="/jobs" className="underline hover:text-white">Frontend Engineer</Link>
              <Link to="/jobs" className="underline hover:text-white">Marketing Manager</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Explore by Category</h2>
              <p className="mt-2 text-gray-500">Find the right role in your field of expertise.</p>
            </div>
            <Link to="/jobs" className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:underline">
              View All Categories <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {CATEGORIES.map((category, index) => (
              <Link
                key={category}
                to="/jobs"
                className="group flex flex-col items-center rounded-2xl border border-gray-100 bg-white p-8 text-center transition-all hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <Briefcase size={32} />
                </div>
                <h3 className="mt-6 font-bold text-gray-900">{category}</h3>
                <p className="mt-2 text-sm text-gray-500">120+ Openings</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">Featured Opportunities</h2>
            <p className="mt-4 text-gray-500">Hand-picked roles from top-tier companies.</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {MOCK_JOBS.slice(0, 4).map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-8 py-3 text-sm font-bold text-gray-900 transition-all hover:border-blue-300 hover:text-blue-600"
            >
              Browse All Jobs <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
                <TrendingUp size={32} />
              </div>
              <h3 className="mt-6 text-4xl font-bold text-gray-900">25k+</h3>
              <p className="mt-2 text-gray-500">Active Job Postings</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Users size={32} />
              </div>
              <h3 className="mt-6 text-4xl font-bold text-gray-900">10k+</h3>
              <p className="mt-2 text-gray-500">Top Companies</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-50 text-purple-600">
                <ShieldCheck size={32} />
              </div>
              <h3 className="mt-6 text-4xl font-bold text-gray-900">100%</h3>
              <p className="mt-2 text-gray-500">Verified Employers</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-12 lg:flex-row">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">Ready to take the next step?</h2>
              <p className="mt-4 text-lg text-gray-400">Join thousands of professionals finding their dream jobs on BuyHub-The Job Finder.</p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="/jobs"
                className="rounded-xl bg-blue-600 px-8 py-4 text-center text-sm font-bold text-white transition-all hover:bg-blue-700"
              >
                Get Started Now
              </Link>
              <Link
                to="/employer"
                className="rounded-xl border border-gray-700 bg-transparent px-8 py-4 text-center text-sm font-bold text-white transition-all hover:bg-gray-800"
              >
                Post a Job
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
