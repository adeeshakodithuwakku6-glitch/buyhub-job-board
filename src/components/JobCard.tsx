import React from 'react';
import { Link } from 'react-router-dom';
import { Job } from '../types';
import { MapPin, DollarSign, Clock, Briefcase } from 'lucide-react';

interface JobCardProps {
  job: Job;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
  return (
    <Link
      to={`/jobs/${job.id}`}
      className="group block overflow-hidden rounded-xl border border-gray-200 bg-white p-6 transition-all hover:border-blue-300 hover:shadow-lg"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 overflow-hidden rounded-lg bg-gray-50 p-2">
            <img
              src={job.logo}
              alt={job.company}
              className="h-full w-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600">{job.title}</h3>
            <p className="text-sm font-medium text-gray-500">{job.company}</p>
          </div>
        </div>
        <div className="hidden sm:block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
          {job.type}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:flex sm:items-center sm:gap-6">
        <div className="flex items-center gap-1.5 text-sm text-gray-500">
          <MapPin size={16} className="text-gray-400" />
          {job.location}
        </div>
        <div className="flex items-center gap-1.5 text-sm text-gray-500">
          <DollarSign size={16} className="text-gray-400" />
          {job.salary}
        </div>
        <div className="flex items-center gap-1.5 text-sm text-gray-500">
          <Briefcase size={16} className="text-gray-400" />
          {job.category}
        </div>
        <div className="flex items-center gap-1.5 text-sm text-gray-500">
          <Clock size={16} className="text-gray-400" />
          {job.postedAt}
        </div>
      </div>
    </Link>
  );
};

export default JobCard;
