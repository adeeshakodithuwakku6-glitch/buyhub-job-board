import React, { useState } from 'react';
import { Search, MapPin, Filter, X, ChevronDown } from 'lucide-react';
import { MOCK_JOBS, CATEGORIES, LOCATIONS } from '../constants';
import JobCard from '../components/JobCard';

const JobListingPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredJobs = MOCK_JOBS.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || job.category === selectedCategory;
    const matchesLocation = !selectedLocation || job.location === selectedLocation;
    return matchesSearch && matchesCategory && matchesLocation;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Sidebar Filters */}
        <aside className={`fixed inset-0 z-50 flex flex-col bg-white p-6 lg:static lg:z-0 lg:block lg:w-64 lg:bg-transparent lg:p-0 ${isFilterOpen ? 'block' : 'hidden'}`}>
          <div className="flex items-center justify-between lg:hidden">
            <h2 className="text-xl font-bold">Filters</h2>
            <button onClick={() => setIsFilterOpen(false)} className="text-gray-500 hover:text-gray-900">
              <X size={24} />
            </button>
          </div>

          <div className="mt-8 space-y-8 lg:mt-0">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">Category</h3>
              <div className="mt-4 space-y-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`block w-full text-left text-sm font-medium transition-colors hover:text-blue-600 ${!selectedCategory ? 'text-blue-600' : 'text-gray-500'}`}
                >
                  All Categories
                </button>
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`block w-full text-left text-sm font-medium transition-colors hover:text-blue-600 ${selectedCategory === category ? 'text-blue-600' : 'text-gray-500'}`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">Location</h3>
              <div className="mt-4 space-y-2">
                <button
                  onClick={() => setSelectedLocation(null)}
                  className={`block w-full text-left text-sm font-medium transition-colors hover:text-blue-600 ${!selectedLocation ? 'text-blue-600' : 'text-gray-500'}`}
                >
                  All Locations
                </button>
                {LOCATIONS.map((location) => (
                  <button
                    key={location}
                    onClick={() => setSelectedLocation(location)}
                    className={`block w-full text-left text-sm font-medium transition-colors hover:text-blue-600 ${selectedLocation === location ? 'text-blue-600' : 'text-gray-500'}`}
                  >
                    {location}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">Work Type</h3>
              <div className="mt-4 space-y-2">
                {['Full-time', 'Part-time', 'Contract', 'Internship'].map((type) => (
                  <label key={type} className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-blue-600 cursor-pointer">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      onChange={(e) => {
                        // Simple toggle logic could be added here if needed
                      }}
                    />
                    {type}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-lg">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search jobs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsFilterOpen(true)}
                className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 lg:hidden"
              >
                <Filter size={18} />
                Filters
              </button>
              <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-gray-700">
                Sort by: <span className="text-blue-600">Newest</span>
                <ChevronDown size={16} className="text-gray-400" />
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-bold text-gray-900">
              {filteredJobs.length} {filteredJobs.length === 1 ? 'Job' : 'Jobs'} Found
            </h2>
            <div className="mt-6 space-y-6">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                    <Search size={40} />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-gray-900">No jobs found</h3>
                  <p className="mt-2 text-gray-500">Try adjusting your search or filters to find what you're looking for.</p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory(null);
                      setSelectedLocation(null);
                    }}
                    className="mt-6 text-sm font-bold text-blue-600 hover:underline"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default JobListingPage;
