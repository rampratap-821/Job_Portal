import React, { useContext, useState } from 'react';
import { FaMapMarkerAlt, FaMoneyBillWave, FaHeart, FaTag } from 'react-icons/fa';
// Aapka JSON path
import { JobData } from '../DummyJson/JobJson';
import AppContext from '../Context/AppContext';
import { Link } from 'react-router-dom';

const JobList = ({ match }) => {
  const { datas, show, datas2 } = useContext(AppContext)
  const [showAll, setShowAll] = useState(false);
  
  const displayedJobs = showAll ? datas : datas.slice(0, 10);

  return (
    <>
      <div className="min-h-screen ">
        <div className="max-w-6xl ">
          
          {/* Header Section */}
          <div className="flex justify-between items-center bg-white p-4 mb-8 border border-gray-200 shadow-sm">
            <select className="border border-gray-200 text-sm text-gray-500 p-2 outline-none focus:border-cyan-400 cursor-pointer">
              <option>Default Order</option>
            </select>
            <div className="flex gap-1">
              <div className="p-2 border border-gray-200 text-gray-400 cursor-pointer hover:text-cyan-500">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
                </svg>
              </div>
              <div className="p-2 bg-cyan-400 text-white cursor-pointer shadow-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
              </div>
            </div>
          </div>

          {/* Jobs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {displayedJobs.map((job) => (
              <div 
                key={job.id} 
                className="bg-white border border-gray-200 shadow-sm overflow-hidden group hover:border-cyan-400 transition-all duration-300 flex flex-col h-full"
              >
                <div className="p-6 flex gap-5 flex-1">
                  {/* Logo */}
                  <div className="w-16 h-16 flex-shrink-0">
                    <img 
                      src={job.logo} 
                      alt={job.company} 
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <h3 className="text-[#333] font-semibold text-lg leading-tight hover:text-cyan-500 cursor-pointer transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-cyan-500 text-[13px] font-medium mt-1 mb-4">
                      {job.company}
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center text-gray-600 text-sm gap-2">
                        <FaMoneyBillWave className="text-red-400 text-xs" />
                        <span className="font-bold">{job.price}</span>
                      </div>
                      <div className="flex items-start text-gray-400 text-[12px] gap-2 leading-relaxed">
                        <FaMapMarkerAlt className="mt-1 text-red-400 flex-shrink-0" />
                        <span>{job.location}</span>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="mt-6 flex items-center gap-2">
                      <Link to={`/applyDetails/${job.id}`}>
                        <button className="bg-[#ff6a6a] hover:bg-red-500 text-white text-[10px] font-bold py-2 px-5 rounded uppercase transition-colors tracking-wider">
                          Apply
                        </button>
                      </Link>
                      {/* Badge Logic */}
                      {job.recent ? (
                        <button className="bg-[#2a303b] text-white text-[10px] font-bold py-2 px-4 rounded uppercase">
                          Freelance
                        </button>
                      ) : job.partTime ? (
                        <button className="bg-[#1abc9c] text-white text-[10px] font-bold py-2 px-4 rounded uppercase">
                          Part Time
                        </button>
                      ) : (
                        <button className="bg-[#1abc9c] text-white text-[10px] font-bold py-2 px-4 rounded uppercase">
                          Internship
                        </button>
                      )}

                      <button className="ml-auto border border-gray-100 p-2.5 rounded hover:bg-red-50 hover:border-red-200 transition-colors">
                        <FaHeart className="text-red-300 text-sm" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Hover Footer */}
                <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex items-center gap-2 group-hover:bg-cyan-500 transition-all duration-300">
                  <FaTag className="text-cyan-500 text-[10px] group-hover:text-white" />
                  <span className="text-gray-500 text-[11px] font-medium group-hover:text-white transition-colors">
                    Tagged as: <span className="capitalize">{job.job}, it company, Jobs</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button - Only show if not showing all and total jobs > 10 */}
          {!showAll && datas.length > 10 && (
            <div className="flex justify-center mt-12 mb-8">
              <button
                onClick={() => setShowAll(true)}
                className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                View All  
              </button>
            </div>
          )}

          {/* Optional: Show "Show Less" button when viewing all */}
          {showAll && datas.length > 10 && (
            <div className="flex justify-center mt-12 mb-8">
              <button
                onClick={() => setShowAll(false)}
                className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Show Less 
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default JobList;