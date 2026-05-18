import React from 'react';
import { PlusCircle } from 'lucide-react'; // Icons ke liye lucide-react use kiya hai
import { Link } from 'react-router-dom';

const PricingCard = ({ title, price, jobs, featured, color, isBestValue }) => {
  const isRed = color === 'red';
  
  return (
    <div className={`relative flex flex-col items-center bg-white border-b-4 ${isRed ? 'border-red-400' : 'border-cyan-400'} shadow-sm w-full `}>
      {/* Best Value Ribbon */}
      {isBestValue && (
        <div className="absolute top-0 right-6 w-8 h-12 bg-orange-400 flex items-start justify-center pt-1">
          <span className="text-white text-xs">★</span>
          <div className="absolute bottom-0 left-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-b-[8px] border-b-white"></div>
        </div>
      )}

      {/* Header Section */}
      <div className="py-10 text-center w-full">
        <h2 className="text-xl font-bold tracking-wider text-gray-800 uppercase">{title}</h2>
        <div className={`mx-auto mt-2 h-0.5 w-8 ${isRed ? 'bg-red-400' : 'bg-cyan-400'}`}></div>
      </div>

      {/* Price Diamond */}
      <div className="relative mb-12">
        <div className={`w-20 h-20 rotate-45 flex items-center justify-center ${isRed ? 'bg-red-400' : 'bg-cyan-400'} rounded-lg shadow-lg`}>
          <span className="-rotate-45 text-2xl font-bold text-white">${price}</span>
        </div>
      </div>

      {/* Features List */}
      <div className="flex flex-col gap-4 mb-10 text-gray-600">
        <FeatureItem text={`${jobs} Jobs Posting`} />
        <FeatureItem text={`${featured} Featured jobs`} />
        <FeatureItem text="1 Renew Jobs" />
        <FeatureItem text="10 Days Duration" />
        <FeatureItem text="Email Alert" />
      </div>

      {/* Button */}
      <div className="pb-12">
        <Link to={"/postJob"}>
        <button className={`px-10 py-3 rounded-lg text-white font-semibold transition-opacity hover:opacity-90 ${isRed ? 'bg-red-500' : 'bg-red-500'}`}>
          GET STARTED
        </button>
        </Link>
      </div>
    </div>
  );
};

const FeatureItem = ({ text }) => (
  <div className="flex items-center gap-3">
    <PlusCircle size={18} className="text-black" />
    <span className="text-sm font-medium">{text}</span>
  </div>
);

const ResumePricingCard = () => {
  const plans = [
    { title: "Basic Plan", price: "29", jobs: "5", featured: "2", color: "cyan" },
    { title: "Premium Plan", price: "59", jobs: "10", featured: "5", color: "red", isBestValue: true },
    { title: "Advanced Plan", price: "99", jobs: "25", featured: "10", color: "cyan" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-7">
      <div className="  grid grid-cols-1  sm:grid-cols-2 md:grid-cols-2  lg:grid-cols-3 gap-7  items-center">
        {plans.map((plan, index) => (
          <PricingCard key={index} {...plan} />
        ))}
      </div>
    </div>
  );
};

export default ResumePricingCard;