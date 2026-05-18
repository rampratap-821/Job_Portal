import React from "react";
import { FiSearch } from "react-icons/fi"; 
import { HiOutlineUsers } from "react-icons/hi2"; 
import { IoShieldCheckmarkOutline } from "react-icons/io5"; 
import { FaRegBell } from "react-icons/fa6"; 
import { BiWallet } from "react-icons/bi"; 
import { FaHeadset } from "react-icons/fa"; 

const BestDeals = () => {
  const offers = [
    {
      icon: FiSearch,
      title: "Search a Jobs",
      description: "Proin gravida nibh vel velit auctr akshay Aenean sollicitudin Proin gravida nibh vel velit auctr akshay Aenean.",
    },
    {
      icon: HiOutlineUsers,
      title: "Apply a Good Job",
      description: "Proin gravida nibh vel velit auctr akshay Aenean sollicitudin Proin gravida nibh vel velit auctr akshay Aenean.",
    },
    {
      icon: IoShieldCheckmarkOutline,
      title: "Job Security",
      description: "Proin gravida nibh vel velit auctr akshay Aenean sollicitudin Proin gravida nibh vel velit auctr akshay Aenean.",
    },
    {
      icon: FaRegBell,
      title: "Job Notifications",
      description: "Proin gravida nibh vel velit auctr akshay Aenean sollicitudin Proin gravida nibh vel velit auctr akshay Aenean.",
    },
    {
      icon: BiWallet,
      title: "Essay Pay Money",
      description: "Proin gravida nibh vel velit auctr akshay Aenean sollicitudin Proin gravida nibh vel velit auctr akshay Aenean.",
    },
    {
      icon: FaHeadset,
      title: "Happy Support",
      description: "Proin gravida nibh vel velit auctr akshay Aenean sollicitudin Proin gravida nibh vel velit auctr akshay Aenean.",
    },
  ];

  return (
    <div className=" py-16 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-12 flex flex-col items-center">
          <h2 className="text-[20px] font-bold text-[#222] tracking-wider uppercase mb-1">
            OFFERING THE BEST DEALS
          </h2>
          <div className="w-10 h-[2px] bg-[#33c3f0] mt-1"></div>
        </div>

        {/* Offers Grid - Standard sizing */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer, index) => {
            const IconComponent = offer.icon;
            
            return (
              <div
                key={index}
                className="group relative bg-white p-8 flex flex-col items-start gap-5 border border-gray-100 rounded-sm shadow-sm transition-all duration-300 hover:shadow-md"
              >
                {/* Left Blue Line - Standard thickness */}
                <div className="absolute left-0 top-0 bottom-0 w-[3.5px] bg-[#33c3f0] opacity-100 transition-opacity"></div>

                {/* Icon Section - Balanced size */}
                <div className="flex-shrink-0">
                  <IconComponent className="text-[32px] text-[#33c3f0] group-hover:scale-105 transition-transform duration-300" />
                </div>

                {/* Text Content */}
                <div className="space-y-3">
                  <h3 className="text-[18px] font-bold text-[#333]">
                    {offer.title}
                  </h3>
                  <p className="text-[14px] text-gray-500 leading-relaxed">
                    {offer.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BestDeals;