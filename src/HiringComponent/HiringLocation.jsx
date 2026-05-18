import React, { useState } from 'react';

const HiringLocation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const locations = [
    { name: 'Delhi', count: 6 },
    { name: 'Gurgaon', count: 0 },
    { name: 'Hawaii', count: 3 },
    { name: 'Hyderabad', count: 0 },
    { name: 'Kolkata', count: 0 },
    { name: 'New York', count: 5 },
    { name: 'Ohio', count: 2 },
    { name: 'Virginia', count: 2 },
  ];

  // Image ke hisaab se pehle 6 items dikhayenge
  const initialItems = locations.slice(0, 6);
  const hiddenItems = locations.slice(6);

  return (
    <div className="lg:max-w-xs border border-gray-300 rounded-lg overflow-hidden bg-white shadow-sm font-sans">
      {/* Header - Image ke blue color jaisa */}
      <div className="bg-[#26bdde] py-3 px-5">
        <h2 className="text-white text-xl font-semibold tracking-wide">
          Jobs By Location
        </h2>
      </div>

      {/* Main Content Area */}
      <div className="p-6">
        <div className="flex flex-col gap-y-4">
          {/* Default Items */}
          {initialItems.map((loc, index) => (
            <LocationItem key={index} name={loc.name} count={loc.count} />
          ))}

          {/* Sliding Hidden Items */}
          <div 
            className={`grid transition-all duration-500 ease-in-out ${
              isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
            }`}
          >
            <div className="overflow-hidden flex flex-col gap-y-4">
              {hiddenItems.map((loc, index) => (
                <LocationItem key={index} name={loc.name} count={loc.count} />
              ))}
            </div>
          </div>
        </div>

        {/* View More/Less Toggle */}
        <div className="mt-5">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#e74c3c] hover:text-[#c0392b] text-lg font-medium flex items-center transition-colors decoration-1 underline-offset-4"
          >
            <span className="underline decoration-[#e74c3c]">{isOpen ? 'View Less' : 'View More'}</span>
            <span className="ml-1 text-2xl">»</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Sub-component for clean code
const LocationItem = ({ name, count }) => (
  <div className="flex items-center group cursor-pointer">
    {/* Custom Checkbox Style to match image */}
    <div className="relative flex items-center">
      <input 
        type="checkbox" 
        className="peer appearance-none w-[18px] h-[18px] border-2 border-red-400 rounded-sm bg-white checked:bg-red-400 checked:border-red-400 cursor-pointer transition-all"
      />
      {/* Checkmark icon for visual feedback (optional) */}
      <svg className="absolute w-3 h-3 text-white pointer-events-none hidden peer-checked:block left-[3px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
      </svg>
    </div>
    
    <label className="ml-4 flex-1 text-[#777] text-[17px] font-normal group-hover:text-gray-900 cursor-pointer">
      {name} <span className="text-[#26bdde] ml-1">({count})</span>
    </label>
  </div>
);

export default HiringLocation;