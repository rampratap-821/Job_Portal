import React from 'react';
import { Heart, MapPin, Banknote, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { JobData } from '../DummyJson/JobJson';

const JobCard = ({job}) => {

  const jobs = JobData.filter((item)=>item.job == job)

  return (
    <div className=" flex flex-col gap-6">
      {jobs.map((job) => (
        <div 
          key={job.id} 
          className="group w-full max-w-4xl bg-white border-2 border-transparent hover:border-[#28b9da] transition-all duration-300 shadow-sm overflow-hidden"
        >
          {/* Top Section */}
          <div className="p-6 flex items-start gap-4">
            {/* Logo */}
            <div className="w-16 h-16 flex-shrink-0 border rounded-full flex items-center justify-center p-2">
              <img 
                src={job.logo} 
                alt="logo" 
                className="w-full h-full object-contain"
              />
            </div>

            {/* Content */}
            <div className="flex-grow">
              <h3 className="text-xl font-semibold text-gray-800">{job.title}</h3>
              <p className="text-[#28b9da] font-medium mb-3">{job.company}</p>
              
              <div className="flex flex-wrap gap-4 text-sm text-gray-500 font-medium">
                <div className="flex items-center gap-1">
                  <Banknote size={16} className="text-red-400" />
                  <span>{job.salary}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin size={16} className="text-red-400" />
                  <span>{job.location}</span>
                </div>
              </div>
            </div>

            {/* Buttons & Like */}
            <div className="flex flex-col items-center gap-3">
              <button className="p-2 border rounded-md text-gray-300 hover:text-red-500 transition-colors">
                <Heart size={20} fill="currentColor" className="text-gray-200 hover:text-red-400" />
              </button>
              <div className="flex flex-col gap-2">
                <span className={`${job.typeColor} text-white text-[10px] font-bold px-3 py-1.5 rounded text-center uppercase tracking-wider`}>
                  {job.type}
                </span>
                <Link to={`/applyDetails/${job.id}`}>
                <button className="bg-[#ff7675] hover:bg-[#ff6b6b] text-white text-[10px] font-bold px-6 py-1.5 rounded uppercase tracking-wider transition-colors">
                  Apply
                </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Tag Section */}
          <div className="bg-[#fcfcfc] group-hover:bg-[#28b9da] border-t px-6 py-3 flex items-center gap-2 transition-colors duration-300">
            <Tag size={16} className="text-[#28b9da] group-hover:text-white" />
            <div className="flex gap-1 text-sm">
              <span className="text-gray-700 font-medium group-hover:text-white">Tagged as:</span>
              <span className="text-gray-400 group-hover:text-white/90">
               "call center", "design", "developer"
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default JobCard;