import React, { useContext, useState } from 'react';
import { Search, PlusCircle, ChevronRight, ChevronLeft, Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import AppContext from '../Context/AppContext';

const Navbar = () => {
  const{ setData, datas2,} = useContext(AppContext)
  const navigate = useNavigate()

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const [job,setJob] = useState()

  const closeAll = () => {
    setIsSidebarOpen(false);
    setActiveSubMenu(null);
  };

  const FiterJob = () => {
    if (!job || job.trim() === '') {
      setData(datas2);
      navigate("/job");
      return;
    }
    
    const Data = datas2.filter((item) => 
      item.job.toLowerCase().includes(job.toLowerCase())
    );
    setData(Data);
    navigate("/job");
  }

  const handleKeyPress = (e) => {
   
    if (e.key === 'Enter') {
      FiterJob();
    }
  };

  return (
    <div>
      {/* Main Navbar */}
      <div className="relative z-50 flex items-center justify-between px-6 py-3 bg-white border-b border-gray-200 shadow-sm">
        
        {/* Logo Section */}
        <div className="flex items-center gap-2 shrink-0 group cursor-pointer">
          <div className="bg-[#26c1e0] p-1 rounded-lg shadow-md">
            <div className="w-6 h-6 bg-[#26c1e0] rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">ET</span>
            </div>
          </div>
          <span className="text-gray-800 text-xl font-bold uppercase tracking-tight">EnTaro</span>
        </div>

        {/* Search Bar (Center) */}
        <div className="hidden md:flex flex-1 max-w-xs lg:max-w-md mx-6">
          <div className="relative w-full group">
            <input 
              type="text" 
              placeholder="Search jobs..."
              value={job} 
              onChange={(e) => setJob(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full bg-gray-50 border border-gray-200 rounded-full py-2.5 pl-10 pr-10 text-gray-700 text-sm placeholder:text-gray-400 focus:outline-none focus:border-blue-400 focus:bg-white transition-all duration-300"
            />
            <Search className="absolute left-3 top-3 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={16} />
            <button 
              onClick={FiterJob}
              className="absolute right-3 top-2 text-blue-500 hover:text-blue-700 transition-colors"
            >
              <Search size={18} />
            </button>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1 text-gray-700 font-medium">
          <Link to="/" className="px-4 py-2 rounded-lg hover:bg-gray-100 hover:text-blue-600 transition-all duration-200">Home</Link>
          
          {/* Jobs Dropdown */}
          <div className="relative group py-2">
            <div className="px-4 py-2 rounded-lg hover:bg-gray-100 hover:text-blue-600 flex items-center gap-1 cursor-pointer transition-all duration-200">
              <span>Jobs</span>
              <ChevronRight size={14} className="rotate-90 group-hover:rotate-90 transition-transform" />
            </div>
            <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="py-2">
                <Link to="/job" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition">List Jobs Filter Left</Link>
                <Link to="/singleJob" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition">Single Job</Link>
                <Link to="/postJob" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition">Post Link Job</Link>
              </div>
            </div>
          </div>

          <Link to="/condinateList" className="px-4 py-2 rounded-lg hover:bg-gray-100 hover:text-blue-600 transition-all duration-200">Candidates</Link>
          <Link to="/employer" className="px-4 py-2 rounded-lg hover:bg-gray-100 hover:text-blue-600 transition-all duration-200">Employers</Link>
          <Link to="/blog" className="px-4 py-2 rounded-lg hover:bg-gray-100 hover:text-blue-600 transition-all duration-200">Blog</Link>
          <Link to="/contact" className="px-4 py-2 rounded-lg hover:bg-gray-100 hover:text-blue-600 transition-all duration-200">Contact</Link>
        </div>

        {/* Right buttons */}
        <div className="flex items-center gap-3 ml-4">
          <button className="bg-[#26c1e0] text-white px-5 py-2 rounded-xl font-bold text-sm flex items-center gap-2 hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
            <PlusCircle size={18} />
            <span className="hidden md:inline">POST A JOB</span>
          </button>
          <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition-all">
            <Menu size={26} />
          </button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-[100]">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={closeAll} />
          
          <div className="absolute top-0 right-0 h-full w-[300px] bg-white shadow-2xl animate-slide-in">
            {!activeSubMenu ? (
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-gray-800 text-xl font-bold">Main Menu</span>
                  <button onClick={closeAll} className="p-2 rounded-lg hover:bg-gray-100 transition">
                    <X size={24} className="text-gray-600" />
                  </button>
                </div>
                
                <div className="flex flex-col gap-1">
                  <Link to="/" onClick={closeAll} className="text-gray-700 py-3 px-3 rounded-lg hover:bg-gray-100 block hover:text-blue-600 transition font-medium">Home</Link>
                  
                  <button 
                    onClick={() => setActiveSubMenu('jobs')}
                    className="text-gray-700 py-3 px-3 rounded-lg w-full flex items-center justify-between hover:bg-gray-100 hover:text-blue-600 transition font-medium"
                  >
                    <span>Jobs</span>
                    <ChevronRight size={18} />
                  </button>
                  
                  <Link to="/condinateList" onClick={closeAll} className="text-gray-700 py-3 px-3 rounded-lg hover:bg-gray-100 block hover:text-blue-600 transition font-medium">Candidates</Link>
                  <Link to="/employer" onClick={closeAll} className="text-gray-700 py-3 px-3 rounded-lg hover:bg-gray-100 block hover:text-blue-600 transition font-medium">Employers</Link>
                  <Link to="/blog" onClick={closeAll} className="text-gray-700 py-3 px-3 rounded-lg hover:bg-gray-100 block hover:text-blue-600 transition font-medium">Blog</Link>
                  <Link to="/contact" onClick={closeAll} className="text-gray-700 py-3 px-3 rounded-lg hover:bg-gray-100 block hover:text-blue-600 transition font-medium">Contact Us</Link>
                </div>
              </div>
            ) : (
              <div className="p-6 bg-gray-900 h-full">
                <div className="flex items-center gap-4 mb-8">
                  <button onClick={() => setActiveSubMenu(null)} className="text-blue-400 hover:bg-blue-400/10 p-2 rounded-lg transition">
                    <ChevronLeft size={24} />
                  </button>
                  <span className="text-white text-xl font-bold capitalize">{activeSubMenu}</span>
                </div>
                
                <div className="flex flex-col gap-2">
                  {activeSubMenu === 'jobs' && (
                    <>
                      <Link to="/job" onClick={closeAll} className="text-gray-300 py-3 px-3 rounded-lg hover:bg-white/10 block hover:text-white transition">List Jobs Filter Left</Link>
                      <Link to="/singleJob" onClick={closeAll} className="text-gray-300 py-3 px-3 rounded-lg hover:bg-white/10 block hover:text-white transition">Single Job</Link>
                      <Link to="/postJob" onClick={closeAll} className="text-gray-300 py-3 px-3 rounded-lg hover:bg-white/10 block hover:text-white transition">Post Link Job</Link>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Navbar;