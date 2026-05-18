import React, { useState } from 'react';
import { Search, Code, Laptop, BarChart3, Pill, Building2, UtensilsCrossed, MapPin, Briefcase, Filter, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import video from"../assets/video.mp4"

const JobHeroSection = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [region, setRegion] = useState('All Regions');
  const [jobType, setJobType] = useState('All Types');
  const [category, setCategory] = useState('Choose a category...');

  const categories = [
    { icon: <Code size={30} />, name: 'Developer', jobs: '7 Jobs', match: "seven" },
    { icon: <Laptop size={30} />, name: 'Technology', jobs: '3 Jobs', match: "three" },
    { icon: <BarChart3 size={30} />, name: 'Accounting', jobs: '1 Job', match: "one" },
    { icon: <Pill size={30} />, name: 'Medical', jobs: '2 Jobs', match: "two" },
    { icon: <Building2 size={30} />, name: 'Government', jobs: '0 Jobs', match: "zero" },
    { icon: <UtensilsCrossed size={30} />, name: 'Restaurants', jobs: '2 Jobs', match: "two" },
  ];

  const handleSearch = () => {
    console.log('Searching for:', { searchTerm, region, jobType, category });
  };

  return (
    <>
      <div className="relative font-sans overflow-hidden pb-32">
        {/* Video Background with enhanced overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src='https://plus.unsplash.com/premium_photo-1661274189734-90d6aa7eb010?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzd8fGpvYnxlbnwwfHwwfHx8MA%3D%3D'
            className="w-full h-full object-cover"
          />
           
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-32 pb-20">

          <h1 className="text-white text-5xl md:text-7xl font-bold mb-4 tracking-tight animate-fade-in">
            Find Your
            <span className="text-white"> Dream Career</span>
          </h1>
          <p className="text-gray-200 text-xl md:text-2xl mb-12 font-light max-w-2xl animate-slide-up">
            Discover thousands of opportunities and take the next step in your professional journey
          </p>

          {/* Enhanced Search Box */}
          <div className="w-full max-w-5xl  p-6    transition-all duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Job title, keywords, or company" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full p-4 pl-12 rounded bg-white outline-none focus:ring-2 focus:ring-[#26c1e0] transition-all duration-300" 
                />
              </div>
              
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <select 
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full p-4 pl-12 rounded bg-white text-gray-700 outline-none focus:ring-2 focus:ring-[#26c1e0] transition-all duration-300 appearance-none cursor-pointer"
                >
                  <option>All Regions</option>
                  <option>North America</option>
                  <option>Europe</option>
                  <option>Asia</option>
                </select>
              </div>
              
              <div className="relative">
                <Briefcase className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <select 
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                  className="w-full p-4 pl-12 rounded bg-white text-gray-700 outline-none focus:ring-2 focus:ring-[#26c1e0] transition-all duration-300 appearance-none cursor-pointer"
                >
                  <option>All Types</option>
                  <option>Full Time</option>
                  <option>Part Time</option>
                  <option>Remote</option>
                </select>
              </div>
              
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-4 pl-12 rounded bg-white text-gray-700 outline-none focus:ring-2 focus:ring-[#26c1e0] transition-all duration-300 appearance-none cursor-pointer"
                >
                  <option>Choose a category...</option>
                  <option>Developer</option>
                  <option>Technology</option>
                  <option>Accounting</option>
                  <option>Medical</option>
                </select>
              </div>
            </div>
            <div className='flex justify-center'>
              <Link to={"/job"}>
                <button 
                  onClick={handleSearch}
                  className="mt-8 w-full md:w-80 bg-gradient-to-r from-[#26c1e0] to-[#1a8fa8] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
                >
                  <Search size={22} /> 
                  SEARCH JOBS 
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </Link>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-12 flex flex-wrap justify-center gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">3,000+</div>
              <div className="text-gray-300 text-sm">Active Jobs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">500+</div>
              <div className="text-gray-300 text-sm">Companies</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">50+</div>
              <div className="text-gray-300 text-sm">Categories</div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Category Section */}
      <div className="relative z-20 -mt-16 px-4 max-w-7xl mx-auto flex justify-center">
        <div className="bg-white shadow-2xl border border-gray-100 overflow-visible rounded hover:shadow-3xl transition-shadow duration-300"> 
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {categories.map((cat, index) => (
              <Link
                to={`jobDetails/${cat.match}`}
                key={index} 
                className="group relative flex flex-col items-center justify-center p-8 bg-white transition-all duration-500 cursor-pointer 
                           hover:bg-gradient-to-br hover:from-[#26c1e0] hover:to-[#1a8fa8] hover:scale-110 hover:z-30 hover:shadow-2xl rounded"
              >
                <div className="text-[#26c1e0] mb-4 transition-all duration-300 group-hover:text-white group-hover:scale-110 group-hover:rotate-3">
                  {cat.icon}
                </div>
                <h3 className="text-gray-800 font-semibold text-sm md:text-base transition-colors duration-300 group-hover:text-white">
                  {cat.name}
                </h3>
                <p className="text-gray-400 text-xs mt-1 transition-colors duration-300 group-hover:text-white group-hover:font-medium">
                  {cat.jobs}
                </p>
                {/* Hover indicator */}
                <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-8"></div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Add custom animations */}
      <style >{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 1s ease-out;
        }
        
        /* Smooth scroll behavior */
        html {
          scroll-behavior: smooth;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #26c1e0;
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #1a8fa8;
        }
      `}</style>
    </>
  );
};

export default JobHeroSection;