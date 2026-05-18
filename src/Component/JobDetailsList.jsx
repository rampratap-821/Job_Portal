import React, { useContext, useState } from 'react';
import { FaMapMarkerAlt, FaMoneyBillWave, FaHeart, FaTag } from 'react-icons/fa';
// Aapka JSON path
import { JobData } from '../DummyJson/JobJson';
import AppContext from '../Context/AppContext';
import { Link } from 'react-router-dom';

const JobList = ({ match }) => {
  const{datas,show,datas2} = useContext(AppContext)
  console.log("match",datas2)

  const filteredJobs = datas.filter((item)=> item.match === match)

  // Initial render mein sirf 10 cards dikhenge, button click par saare (19+

  return (
    <>
  {
    show === false ?(
        <div className="min-h-screen ">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex justify-between items-center bg-white p-4 mb-6 md:mb-8 border border-gray-200 shadow-sm rounded-lg">
          <select className="border border-gray-200 text-sm text-gray-500 p-2 outline-none focus:border-cyan-400 cursor-pointer rounded">
            <option>Default Order</option>
            <option>Latest First</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
          <div className="flex gap-1">
            <div className="p-2 border border-gray-200 text-gray-400 cursor-pointer hover:text-cyan-500 rounded">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
              </svg>
            </div>
            <div className="p-2 bg-cyan-400 text-white cursor-pointer shadow-sm rounded">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </div>
          </div>
        </div>

        {/* Jobs Grid - Fully Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2  gap-4 md:gap-6 lg:gap-8">
          {filteredJobs.map((job) => (
            <div 
              key={job.id} 
              className="bg-white border border-gray-200 shadow-sm overflow-hidden group hover:border-cyan-400 hover:shadow-lg transition-all duration-300 flex flex-col h-full rounded-lg"
            >
              <div className="p-4 md:p-6 flex gap-4 md:gap-5 flex-1">
                {/* Logo */}
                <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0">
                  <img 
                    src={job.logo} 
                    alt={job.company} 
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h3 className="text-sm md:text-base lg:text-lg text-[#333] font-semibold leading-tight hover:text-cyan-500 cursor-pointer transition-colors line-clamp-2">
                    {job.title}
                  </h3>
                  <p className="text-cyan-500 text-[11px] md:text-[13px] font-medium mt-1 mb-3 md:mb-4">
                    {job.company}
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-gray-600 text-xs md:text-sm gap-2">
                      <FaMoneyBillWave className="text-red-400 text-xs md:text-sm" />
                      <span className="font-bold truncate">{job.price}</span>
                    </div>
                    <div className="flex items-start text-gray-400 text-[10px] md:text-[12px] gap-2 leading-relaxed">
                      <FaMapMarkerAlt className="mt-1 text-red-400 flex-shrink-0" />
                      <span className="line-clamp-2">{job.location}</span>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="mt-4 md:mt-6 flex items-center gap-2 flex-wrap">
                    <Link to={`/applyDetails/${job.id}`}>
                      <button className="bg-[#ff6a6a] hover:bg-red-500 text-white text-[9px] md:text-[10px] font-bold py-1.5 md:py-2 px-3 md:px-5 rounded uppercase transition-colors tracking-wider">
                        Apply
                      </button>
                    </Link>
                    {/* Badge Logic */}
                    {job.recent ? (
                       <button className="bg-[#2a303b] text-white text-[9px] md:text-[10px] font-bold py-1.5 md:py-2 px-2 md:px-4 rounded uppercase">
                        Freelance
                       </button>
                    ) : job.partTime ? (
                      <button className="bg-[#1abc9c] text-white text-[9px] md:text-[10px] font-bold py-1.5 md:py-2 px-2 md:px-4 rounded uppercase">
                        Part Time
                      </button>
                    ) : (
                      <button className="bg-[#1abc9c] text-white text-[9px] md:text-[10px] font-bold py-1.5 md:py-2 px-2 md:px-4 rounded uppercase">
                        Internship
                      </button>
                    )}

                    <button className="ml-auto border border-gray-100 p-2 rounded hover:bg-red-50 hover:border-red-200 transition-colors">
                      <FaHeart className="text-red-300 text-xs md:text-sm" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Hover Footer */}
              <div className="bg-gray-50 px-4 md:px-6 py-2 md:py-3 border-t border-gray-100 flex items-center gap-2 group-hover:bg-cyan-500 transition-all duration-300">
                <FaTag className="text-cyan-500 text-[8px] md:text-[10px] group-hover:text-white" />
                <span className="text-gray-500 text-[9px] md:text-[11px] font-medium group-hover:text-white transition-colors truncate">
                  Tagged as: <span className="capitalize">{job.job}, it company, Jobs</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredJobs.length === 0 && (
          <div className="text-center py-12 md:py-20">
            <p className="text-gray-500 text-lg">No jobs found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
    )
    :
    (
        <div className="min-h-screen px-4 md:px-6 lg:px-8 py-4 md:py-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex justify-between items-center bg-white p-4 mb-6 md:mb-8 border border-gray-200 shadow-sm rounded-lg">
          <select className="border border-gray-200 text-sm text-gray-500 p-2 outline-none focus:border-cyan-400 cursor-pointer rounded">
            <option>Default Order</option>
            <option>Latest First</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
          <div className="flex gap-1">
            <div className="p-2 border border-gray-200 text-gray-400 cursor-pointer hover:text-cyan-500 rounded">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
              </svg>
            </div>
            <div className="p-2 bg-cyan-400 text-white cursor-pointer shadow-sm rounded">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </div>
          </div>
        </div>

        {/* Jobs Grid - Fully Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2  gap-4 md:gap-6 lg:gap-8">
          {datas.map((job) => (
            <div 
              key={job.id} 
              className="bg-white border border-gray-200 shadow-sm overflow-hidden group hover:border-cyan-400 hover:shadow-lg transition-all duration-300 flex flex-col h-full rounded-lg"
            >
              <div className="p-4 md:p-6 flex gap-4 md:gap-5 flex-1">
                {/* Logo */}
                <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0">
                  <img 
                    src={job.logo} 
                    alt={job.company} 
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h3 className="text-sm md:text-base lg:text-lg text-[#333] font-semibold leading-tight hover:text-cyan-500 cursor-pointer transition-colors line-clamp-2">
                    {job.title}
                  </h3>
                  <p className="text-cyan-500 text-[11px] md:text-[13px] font-medium mt-1 mb-3 md:mb-4">
                    {job.company}
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-gray-600 text-xs md:text-sm gap-2">
                      <FaMoneyBillWave className="text-red-400 text-xs md:text-sm" />
                      <span className="font-bold truncate">{job.price}</span>
                    </div>
                    <div className="flex items-start text-gray-400 text-[10px] md:text-[12px] gap-2 leading-relaxed">
                      <FaMapMarkerAlt className="mt-1 text-red-400 flex-shrink-0" />
                      <span className="line-clamp-2">{job.location}</span>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="mt-4 md:mt-6 flex items-center gap-2 flex-wrap">
                    <Link to={`/applyDetails/${job.id}`}>
                      <button className="bg-[#ff6a6a] hover:bg-red-500 text-white text-[9px] md:text-[10px] font-bold py-1.5 md:py-2 px-3 md:px-5 rounded uppercase transition-colors tracking-wider">
                        Apply
                      </button>
                    </Link>
                    {/* Badge Logic */}
                    {job.recent ? (
                       <button className="bg-[#2a303b] text-white text-[9px] md:text-[10px] font-bold py-1.5 md:py-2 px-2 md:px-4 rounded uppercase">
                        Freelance
                       </button>
                    ) : job.partTime ? (
                      <button className="bg-[#1abc9c] text-white text-[9px] md:text-[10px] font-bold py-1.5 md:py-2 px-2 md:px-4 rounded uppercase">
                        Part Time
                      </button>
                    ) : (
                      <button className="bg-[#1abc9c] text-white text-[9px] md:text-[10px] font-bold py-1.5 md:py-2 px-2 md:px-4 rounded uppercase">
                        Internship
                      </button>
                    )}

                    <button className="ml-auto border border-gray-100 p-2 rounded hover:bg-red-50 hover:border-red-200 transition-colors">
                      <FaHeart className="text-red-300 text-xs md:text-sm" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Hover Footer */}
              <div className="bg-gray-50 px-4 md:px-6 py-2 md:py-3 border-t border-gray-100 flex items-center gap-2 group-hover:bg-cyan-500 transition-all duration-300">
                <FaTag className="text-cyan-500 text-[8px] md:text-[10px] group-hover:text-white" />
                <span className="text-gray-500 text-[9px] md:text-[11px] font-medium group-hover:text-white transition-colors truncate">
                  Tagged as: <span className="capitalize">{job.job}, it company, Jobs</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    )
  }
  
    </>
  );
};

export default JobList;