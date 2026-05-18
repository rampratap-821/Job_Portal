import React from 'react';

const HelplineUI = () => {
  return (
    <div className="flex flex-col items-center justify-center p-10 font-sans">
      {/* Top Heading Section */}
      <div className="text-center mb-4">
        <h2 className="text-lg font-bold text-gray-900 tracking-tight">
          Our Helpline 24×7 Available
        </h2>
        {/* Underline Decoration */}
        <div className="flex justify-center mt-1">
          <div className="w-10 h-[2px] bg-cyan-400 opacity-60"></div>
        </div>
      </div>

      {/* Contact Details Section */}
      <div className="flex flex-wrap justify-center items-center gap-2 text-3xl md:text-4xl font-light text-gray-500">
        <span>Call us at</span>
        <span className="text-[#f87171] font-normal">+0123 125 1457</span>
        <span className="mx-1">or</span>
        <span>Email us at</span>
        <a 
          href="mailto:support@site.com" 
          className="text-[#22d3ee] font-normal hover:underline"
        >
          support@site.com
        </a>
      </div>
    </div>
  );
};

export default HelplineUI;