import React from 'react';

const JobAppHero = () => {
  return (
    <section className="relative min-h-[500px] w-full bg-[#0a0a0a] flex items-center overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80')`,
          filter: 'brightness(0.35)'
        }}
      ></div>

      {/* Main Container: padding-bottom badhaya hai taaki image ko jagah mile */}
      <div className="container mx-auto px-6 md:px-16 pb-16 pt-12 md:pb-24 relative z-10 flex flex-col md:flex-row items-center justify-between">
        
        {/* Left Side: Text and Buttons */}
        <div className="w-full md:w-3/5 text-white space-y-5">
          <h1 className="text-4xl md:text-[50px] font-bold leading-[1.1] tracking-tight">
            Download <br />
            Job Portal App Now!
          </h1>
          
          <div className="w-10 h-[2px] bg-white opacity-40"></div>
          
          <p className="text-lg md:text-xl italic font-light text-gray-300">
            Fast, Simple & Delightful. All it takes is 30 seconds to Download.
          </p>

          {/* Buttons: Fixed layout */}
          <div className="flex flex-wrap gap-4 pt-6">
            <div className="flex items-center bg-white rounded shadow-xl cursor-pointer hover:bg-gray-100 transition-colors w-[180px] h-[58px]">
              <div className="px-4 border-r border-gray-200 h-full flex items-center">
                <i className="fab fa-apple text-[#00adef] text-2xl"></i>
              </div>
              <div className="px-4">
                <span className="text-gray-800 text-[12px] font-bold tracking-widest uppercase">App Store</span>
              </div>
            </div>

            <div className="flex items-center bg-white rounded shadow-xl cursor-pointer hover:bg-gray-100 transition-colors w-[180px] h-[58px]">
              <div className="px-4 border-r border-gray-200 h-full flex items-center">
                <i className="fab fa-android text-[#f16e6e] text-xl"></i>
              </div>
              <div className="px-4">
                <span className="text-gray-800 text-[12px] font-bold tracking-widest uppercase">Play Store</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Small, Tilted, Fully Visible Mobile Image */}
        <div className="w-full md:w-2/5 flex justify-center md:justify-end relative mt-12 md:mt-0">
          <div className="relative">
            <img 
              src="https://demoapus2.com/entaro/wp-content/uploads/2019/01/app.png" 
              alt="Mobile App" 
              // Size chhota kiya hai aor 'max-h' lagaya hai taaki ye screen ke bahar na jaye
              className="w-[300px] md:w-[380px] max-h-[80vh] object-contain transform md:rotate-[-3deg] drop-shadow-[-20px_20px_40px_rgba(0,0,0,0.7)] transition-all duration-500"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default JobAppHero;