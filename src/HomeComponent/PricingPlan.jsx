import React from "react";

const PricingPlan = () => {
  const plans = [
    {
      name: "BASIC PLAN",
      price: "29",
      features: ["5 Jobs Posting", "2 Featured jobs", "1 Renew Jobs", "10 Days Duration", "Email Alert"],
      color: "bg-[#33c3f0]", // Light Blue
      btnColor: "bg-[#f0646c]", // Pinkish Red
    },
    {
      name: "PREMIUM PLAN",
      price: "59",
      features: ["10 Jobs Posting", "5 Featured jobs", "1 Renew Jobs", "10 Days Duration", "Email Alert"],
      color: "bg-[#f0646c]", // Pinkish Red
      btnColor: "bg-[#f0646c]",
    },
    {
      name: "ADVANCED PLAN",
      price: "99",
      features: ["25 Jobs Posting", "10 Featured jobs", "1 Renew Jobs", "10 Days Duration", "Email Alert"],
      color: "bg-[#f0646c]", // Pinkish Red
      btnColor: "bg-[#f0646c]",
    },
  ];

  return (
    <div className="bg-[#f5f7fb] py-16 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12 flex flex-col items-center">
          <h2 className="text-[20px] font-bold text-[#222] tracking-wider uppercase mb-1">
            PRICING PLAN
          </h2>
          <div className="w-10 h-[2px] bg-[#33c3f0] mt-1"></div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className="bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
              
              {/* Plan Name */}
              <div className="py-4 border-b w-full">
                <h3 className="text-[14px] font-bold text-gray-800 tracking-wide uppercase">
                  {plan.name}
                </h3>
              </div>

              {/* Price Section */}
              <div className={`${plan.color} w-full py-12 flex justify-center items-center text-white relative overflow-hidden group`}>
                <span className="text-[30px] font-bold self-start mt-4">$</span>
                <span className="text-[75px] font-bold leading-none">{plan.price}</span>
              </div>

              {/* Features List */}
              <div className="py-8 space-y-3 w-full">
                {plan.features.map((feature, i) => (
                  <p key={i} className="text-[14px] text-gray-500 font-medium italic">
                    {feature}
                  </p>
                ))}
              </div>

              {/* Add To Cart Button */}
              <div className="pb-10 pt-4">
                <button className={`${plan.btnColor} ${plan.btnTextColor || 'text-white'} text-[12px] font-bold uppercase px-8 py-3 rounded-md shadow-sm  transition-all`}>
                  ADD TO CART
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingPlan;