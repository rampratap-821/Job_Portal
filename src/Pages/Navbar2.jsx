import React, { useState } from 'react';
import { Search, PlusCircle, ChevronRight, ChevronLeft, Menu, X } from 'lucide-react';

const Navbar2 = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState(null); // 'jobs', 'candidates', etc.

  const menuData = {
    jobs: {
      title: "Jobs",
      links: ["List Jobs Fillter Left", "List Jobs Fillter Right", "Job Favorites", "Job Dashboard", "Single Job", "Post a Job"]
    },
    candidates: {
      title: "Candidates",
      links: ["List Candidates", "Candidate Detail", "Candidate Dashboard", "Single Resume", "Submit Resume", "Pricing Tables"]
    },
    employers: {
      title: "Employers",
      links: ["List Company with Fillter", "List Company", "Company Detail"]
    }
  };

  const closeAll = () => {
    setIsSidebarOpen(false);
    setActiveSubMenu(null);
  };

  return (
    <>
      {/* --- Main Navbar --- */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-4 bg-black border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="bg-black p-1 rounded-sm">
            <div className="w-6 h-6 bg-blue-500 rounded-sm flex items-center justify-center">
               <span className="text-white font-bold text-xs">ET</span>
            </div>
          </div>
          <span className="text-white text-xl font-bold uppercase">EnTaro</span>
        </div>

        {/* Desktop Links (lg up) */}
        <div className="hidden lg:flex items-center gap-6 text-white font-medium">
          <a href="#" className="hover:text-cyan-400 transition">Home</a>
          {Object.keys(menuData).map((key) => (
            <div key={key} className="relative group py-2 cursor-pointer">
              <span className="hover:text-cyan-400 flex items-center gap-1 capitalize">
                {key} <ChevronRight size={14} className="rotate-90" />
              </span>
              {/* Desktop Dropdown */}
              <div className="absolute top-full left-0 mt-2 w-56 bg-[#1a1f2c] border border-gray-700 rounded shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <ul className="py-2">
                  {menuData[key].links.map((link, i) => (
                    <li key={i}><a href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-[#252b3a] hover:text-cyan-400">{link}</a></li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <a href="#" className="hover:text-cyan-400 transition">Blog</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="bg-[#ff5a5f] text-white px-4 py-2 rounded font-bold text-sm flex items-center gap-2">
            <PlusCircle size={18} /> <span className="hidden md:inline">POST A JOB</span>
          </button>
          <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden text-white">
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* --- Mobile Multi-Level Sidebar --- */}
      <div className={`fixed inset-0 z-[100] transition-visibility ${isSidebarOpen ? 'visible' : 'invisible'}`}>
        {/* Overlay */}
        <div className={`absolute inset-0 bg-black/70 transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0'}`} onClick={closeAll} />
        
        {/* Sidebar Container */}
        <div className={`absolute top-0 right-0 h-full w-[300px] bg-white  overflow-hidden shadow-2xl transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          
          {/* Level 1: Main Menu */}
          <div className={`absolute inset-0 p-6 transition-transform duration-300 ${activeSubMenu ? '-translate-x-full' : 'translate-x-0'}`}>
            <div className="flex items-center justify-between mb-8">
              <span className="text-black text-xl font-bold">Main Menu</span>
              <button onClick={closeAll} className="text-white"><X size={24} /></button>
            </div>
            <div className="flex flex-col gap-2">
              <a href="#" className="text-black py-3 border-b border-white/5 hover:text-cyan-400 transition">Home</a>
              {Object.keys(menuData).map((key) => (
                <button 
                  key={key}
                  onClick={() => setActiveSubMenu(key)}
                  className="text-black py-3 border-b border-white/5 flex items-center justify-between hover:text-cyan-400 transition capitalize"
                >
                  {key} <ChevronRight size={18} />
                </button>
              ))}
              <a href="#" className="text-black py-3 border-b border-white/5 hover:text-cyan-400 transition">Blog</a>
              <a href="#" className="text-black py-3 border-b border-white/5 hover:text-cyan-400 transition">Contact Us</a>
            </div>
          </div>

          {/* Level 2: Sub-Menu (Overlay on top of Main Menu) */}
          {Object.keys(menuData).map((key) => (
            <div 
              key={key}
              className={`absolute inset-0 p-6 bg-[#1a1f2c] transition-transform duration-300 ${activeSubMenu === key ? 'translate-x-0' : 'translate-x-full'}`}
            >
              <div className="flex items-center gap-4 mb-8">
                <button onClick={() => setActiveSubMenu(null)} className="text-cyan-400 hover:bg-cyan-400/10 p-1 rounded transition">
                  <ChevronLeft size={24} />
                </button>
                <span className="text-black text-xl font-bold capitalize">{menuData[key].title}</span>
              </div>
              <div className="flex flex-col gap-2">
                {menuData[key].links.map((link, i) => (
                  <a key={i} href="#" className="text-gray-300 py-3 border-b border-white/5 hover:text-black transition text-sm">
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>
    </>
  );
};

export default Navbar2;