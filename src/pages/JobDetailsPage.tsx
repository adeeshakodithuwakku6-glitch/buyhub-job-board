import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, DollarSign, Clock, Briefcase, ChevronLeft, Share2, Bookmark, CheckCircle2, ArrowRight } from 'lucide-react';
import { MOCK_JOBS } from '../constants';

const JobDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const job = MOCK_JOBS.find((j) => j.id === id);

  if (!job) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Job not found</h2>
        <Link to="/jobs" className="mt-4 text-blue-600 hover:underline">Back to all jobs</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link to="/jobs" className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:underline">
        <ChevronLeft size={18} />
        Back to all jobs
      </Link>

      <div className="mt-8 flex flex-col gap-12 lg:flex-row">
        {/* Main Content */}
        <main className="flex-1">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-6">
              <div className="h-20 w-20 overflow-hidden rounded-2xl bg-gray-50 p-4 shadow-sm">
                <img
                  src={job.logo}
                  alt={job.company}
                  className="h-full w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-sm font-medium text-gray-500">
                  <span className="text-blue-600">{job.company}</span>
                  <span className="h-1 w-1 rounded-full bg-gray-300"></span>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={16} className="text-gray-400" />
                    {job.location}
                  </div>
                  <span className="h-1 w-1 rounded-full bg-gray-300"></span>
                  <div className="flex items-center gap-1.5">
                    <Clock size={16} className="text-gray-400" />
                    Posted {job.postedAt}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-blue-600">
                <Share2 size={20} />
              </button>
              <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-blue-600">
                <Bookmark size={20} />
              </button>
              <button className="rounded-xl bg-blue-600 px-8 py-3 text-sm font-bold text-white transition-all hover:bg-blue-700">
                Apply Now
              </button>
            </div>
          </div>

          <div className="mt-12 space-y-12">
            <section>
              <h2 className="text-xl font-bold text-gray-900">About the Role</h2>
              <p className="mt-4 text-lg leading-relaxed text-gray-600">{job.description}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900">Requirements</h2>
              <ul className="mt-4 space-y-4">
                {job.requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-3 text-lg text-gray-600">
                    <CheckCircle2 size={24} className="mt-0.5 flex-shrink-0 text-green-500" />
                    {req}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-blue-50 p-8">
              <h2 className="text-xl font-bold text-blue-900">Ready to apply?</h2>
              <p className="mt-2 text-blue-800">Submit your application today and our team will review it shortly.</p>
              <button className="mt-6 rounded-xl bg-blue-600 px-8 py-3 text-sm font-bold text-white transition-all hover:bg-blue-700">
                Submit Application
              </button>
            </section>
          </div>
        </main>

        {/* Sidebar */}
        <aside className="w-full lg:w-80">
          <div className="sticky top-24 space-y-8">
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-gray-900">Job Overview</h3>
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <DollarSign size={16} />
                    Salary
                  </div>
                  <span className="text-sm font-bold text-gray-900">{job.salary}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Briefcase size={16} />
                    Job Type
                  </div>
                  <span className="text-sm font-bold text-gray-900">{job.type}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <MapPin size={16} />
                    Location
                  </div>
                  <span className="text-sm font-bold text-gray-900">{job.location}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-gray-900">Similar Jobs</h3>
              <div className="mt-6 space-y-6">
                {MOCK_JOBS.filter((j) => j.id !== job.id).slice(0, 3).map((similarJob) => (
                  <Link key={similarJob.id} to={`/jobs/${similarJob.id}`} className="group block">
                    <h4 className="text-sm font-bold text-gray-900 group-hover:text-blue-600">{similarJob.title}</h4>
                    <p className="mt-1 text-xs text-gray-500">{similarJob.company} • {similarJob.location}</p>
                  </Link>
                ))}
              </div>
              <Link to="/jobs" className="mt-6 flex items-center gap-2 text-sm font-bold text-blue-600 hover:underline">
                View All Jobs <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default JobDetailsPage;
