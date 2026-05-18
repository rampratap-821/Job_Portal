

import React from 'react';
import { JobData } from '../DummyJson/JobJson';

const HeroSection = () => {
 
  return (
    <div className="relative h-[400px] w-full overflow-hidden font-sans">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('https://media.istockphoto.com/id/1134390268/photo/meeting-stock-images.webp?a=1&b=1&s=612x612&w=0&k=20&c=Pmh0kfUzrfNEnLAhmMXkXJapBAchcJO79Q07oGAUkJM=')` 
        }}
      >
        {/* Dark Overlay to make text readable */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content Container */}
      <div className="relative h-full max-w-7xl mx-auto px-6 flex flex-col justify-center text-white">
        
        {/* Main Title */}
        <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight text-center">
         Employer
        </h1>

        {/* Breadcrumbs */}
       
      </div>

      {/* Subtle Side Graphic (Optional - for the white overlay on the right) */}
      <div className="absolute top-0 right-0 h-full w-1/4 bg-gradient-to-l from-white/10 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default HeroSection;