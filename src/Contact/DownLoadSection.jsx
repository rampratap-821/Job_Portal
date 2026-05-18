import React from 'react';

const DownloadSection = () => {
  return (
    <div 
      className="relative min-h-[500px] w-full flex items-center justify-center bg-cover bg-center px-6 py-12 lg:px-20"
      style={{ 
        backgroundImage: `linear-gradient(to right, rgba(0, 180, 216, 0.8), rgba(0, 180, 216, 0.7)), url('https://images.unsplash.com/photo-1518655061710-5ccf392c275a?auto=format&fit=crop&q=80&w=1920')` 
      }}
    >
      <div className="max-w-7xl w-full flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Left Side: Phone Mockup */}
        <div className="flex-1 flex justify-center md:justify-end">
          <img 
            src="https://demoapus2.com/entaro/wp-content/uploads/2017/12/Mockup.png" 
            alt="Phone Mockup" 
            className="w-full max-w-[320px] drop-shadow-2xl object-contain"
          />
        </div>

        {/* Right Side: Content */}
        <div className="flex-1 text-white text-center md:text-left space-y-6">
          <div className="space-y-2">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Download <br />
              <span className="font-light">Job Portal App Now!</span>
            </h2>
            <div className="w-12 h-[2px] bg-white mx-auto md:mx-0 mt-4 opacity-60"></div>
          </div>

          <p className="text-lg italic font-medium opacity-90 max-w-md">
            Fast, Simple & Delightful. All it takes is 30 seconds to Download.
          </p>

          {/* App Store Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
            {/* Apple Store */}
            <a href="#" className="flex items-center bg-white text-gray-800 px-6 py-3 rounded shadow-lg hover:bg-gray-100 transition-all duration-300 min-w-[180px]">
              <div className="mr-3 border-r pr-3 border-gray-200">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 384 512">
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 21.8-88.5 21.8-14.7 0-51.4-22.2-84.6-21.8-42.9.6-86.2 26.9-108.1 67.9-44.6 81.8-11.4 203.2 30.8 266.1 21.1 31.2 46.5 65.7 78.4 64.5 30.3-1.1 42-19.1 78.9-19.1s47.7 19.1 79.5 18.5c33.3-.6 54.8-31.2 75.3-61.2 23.3-33.8 32.9-66.9 33.3-68.6-.6-.2-64.6-24.8-64.7-98.7zM256.7 89.4c15.8-19.4 26.1-46.4 23.2-73.4-23.2 1-51.5 15.5-68.1 35.1-14.9 17.1-27.9 45.2-24.4 71.3 26.1 2 52.3-14.4 69.3-33z"/>
                </svg>
              </div>
              <span className="font-bold text-sm uppercase tracking-wider">App Store</span>
            </a>

            {/* Play Store */}
            <a href="#" className="flex items-center bg-white text-gray-800 px-6 py-3 rounded shadow-lg hover:bg-gray-100 transition-all duration-300 min-w-[180px]">
              <div className="mr-3 border-r pr-3 border-gray-200">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 512 512">
                  <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/>
                </svg>
              </div>
              <span className="font-bold text-sm uppercase tracking-wider">Play Store</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DownloadSection;