import React from 'react';

const JobProCard = () => {
  return (
    <div 
      className="w-full lg:max-w-[320px] min-h-[300px] rounded-xl overflow-hidden shadow-2xl bg-cover bg-center flex flex-col items-center justify-between p-8 font-sans  transition-transform hover:scale-[1.02]"
      style={{ 
        backgroundImage: `linear-gradient(rgba(17, 24, 39, 0.88), rgba(17, 24, 39, 0.96)), url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600')`,
      }}
    >
      {/* Header with Logo */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 border-2 border-[#26bdde] rounded-md flex items-center justify-center flex-shrink-0">
          <svg
            className="w-6 h-6 text-[#26bdde]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 3h20v4H2z" />
            <path d="m21 13-9-9-9 9" />
            <path d="M7.5 13a3.5 3.5 0 1 0 7 0 3.5 3.5 0 0 0-7 0" />
            <path d="M12 16.5V21h3m-3-4.5v3a3 3 0 0 1-3 3" />
          </svg>
        </div>
        <h1 className="text-white text-2xl font-bold tracking-tight">
          Job<span className="font-semibold text-[#26bdde]">Pro</span>
        </h1>
      </div>

      {/* Main Text Section - Added Margin for Spacing */}
      <div className="text-center px-2 my-4">
        <p className="text-white text-[17px] md:text-[18px] leading-relaxed font-medium mb-1">
          Get Best Matched Jobs
        </p>
        <p className="text-white text-[17px] md:text-[18px] leading-relaxed font-medium mb-1">
          On your Email.
        </p>
        <p className="text-[#26bdde] text-lg md:text-[19px] leading-relaxed font-bold mt-2">
          Add Resume NOW!
        </p>
      </div>

      {/* Divider */}
      <div className="w-20 h-[2px] bg-[#26bdde]/50 rounded-full mb-6"></div>

      {/* NORMAL BUTTON - Fixed Width to ensure it doesn't touch edges */}
      <div className="w-full mt-auto">
        <button className="bg-[#26bdde] hover:bg-[#1faac7] text-white py-3 px-6 rounded-lg text-base font-bold shadow-lg active:scale-95 transition-all w-full uppercase tracking-wider">
          Add Resume
        </button>
      </div>
    </div>
  );
};

export default JobProCard;