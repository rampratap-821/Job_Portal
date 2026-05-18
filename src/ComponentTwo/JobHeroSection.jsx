

import React from 'react';
import { Tag } from 'lucide-react';

const JobHeroSection = () => {
  const jobTypes = ['Freelance', 'Full Time', 'Internship', 'Part Time', 'Temporary'];

  return (
    <section className="relative min-h-[500px] flex items-center justify-center py-16 px-4 bg-black/90">
      {/* Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-30"
        style={{ 
          backgroundImage: 'url("https://i.pinimg.com/1200x/30/a9/91/30a9911a483c87e5b9cee5020aff3ae2.jpg")',
        }}
      ></div>

      <div className="max-w-6xl mx-auto z-10 relative w-full">
        {/* Heading Section */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-2">
            <span className="text-[#26C1E0]">3,000+</span> Browse Jobs
          </h1>
          <p className="text-gray-400 text-lg">
            Find Jobs, Employment & Career Opportunities
          </p>
        </div>

        {/* SEARCH BOX CONTAINER */}
        <div className="bg-white/10 backdrop-blur-sm border border-white/5 p-8 rounded-sm shadow-2xl">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            
            {/* Keywords Input */}
            <div className="flex-[2]">
              <input 
                type="text" 
                placeholder="Keywords e.g. (Job Title, Description, Tags)" 
                className="w-full px-4 py-3 rounded-md bg-white text-gray-700 placeholder-gray-400 focus:outline-none"
              />
            </div>

            {/* Region Select */}
            <div className="flex-1">
              <select className="w-full px-4 py-3 rounded-md bg-white text-gray-500 focus:outline-none appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22gray%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat">
                <option>All regions</option>
              </select>
            </div>

            {/* Developer Select */}
            <div className="flex-1">
              <select className="w-full px-4 py-3 rounded-md bg-white text-gray-500 focus:outline-none appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22gray%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat">
                <option>Developer</option>
              </select>
            </div>
          </div>

          {/* RED CHECKBOXES SECTION */}
          <div className="flex flex-wrap gap-6">
            {jobTypes.map((type) => (
              <label key={type} className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center justify-center">
                  <input 
                    type="checkbox" 
                    className="appearance-none w-4 h-4 border border-gray-500 rounded-sm bg-transparent checked:bg-red-600 checked:border-red-600 transition-all cursor-pointer"
                    defaultChecked 
                  />
                  {/* Custom checkmark icon */}
                  <svg className="absolute w-3 h-3 text-white pointer-events-none hidden peer-checked:block" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <span className="text-white text-sm font-medium group-hover:text-gray-300 transition-colors">
                  {type}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* TRENDING KEYWORDS */}
        <div className="mt-8 flex items-center gap-2 text-sm">
          <Tag size={16} className="text-[#26C1E0] rotate-90" />
          <p className="text-white font-semibold">Trending Keywords:</p>
          <div className="flex flex-wrap gap-x-2 text-gray-400">
            {['developer,', 'design,', 'it company,', 'Media,', 'New,', 'Jobs,', 'Working,', 'Medicla,'].map((word, index) => (
              <span key={index} className="hover:text-white cursor-pointer transition-colors">
                {word}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JobHeroSection;