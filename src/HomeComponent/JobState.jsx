import React from "react";
// Sabse pehle ye check karo ki ye import line top par hai ya nahi
import { CountUp } from "react-countup"; 

const JobStats = () => {
  const stats = [
    { number: 5890, label: "Jobs Available" },
    { number: 255472, label: "Members" },
    { number: 51428, label: "Resumes" },
    { number: 14200, label: "Company" },
  ];

  return (
    <div 
      className="relative w-full py-20 bg-fixed bg-cover bg-center"
      style={{ 
        backgroundImage: `url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1974&auto=format&fit=crop')` 
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/75"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
        {stats.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-1">
              {/* Check: Agar CountUp undefined hai toh normal number dikhao */}
              {typeof CountUp !== 'undefined' ? (
                <CountUp end={item.number} duration={3} enableScrollSpy scrollSpyOnce />
              ) : (
                item.number
              )}
              <span className="ml-1 text-[#33c3f0]">+</span>
            </h2>
            
            {/* White/Blue Divider Line */}
            <div className="w-8 h-[2px] bg-white/30 my-3"></div>
            
            <p className="text-[13px] md:text-[15px] font-bold tracking-widest uppercase text-gray-300">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobStats;