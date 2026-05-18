import React from 'react';
import { Tag } from 'lucide-react';

const JobDetailsHero = () => {
  return (
    <section className="relative min-h-[400px] sm:min-h-[450px] md:min-h-[500px] flex items-center justify-center py-12 sm:py-16 px-4 bg-black/90">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-30"
        style={{ 
          backgroundImage: 'url("https://i.pinimg.com/1200x/30/a9/91/30a9911a483c87e5b9cee5020aff3ae2.jpg")',
        }}
      ></div>

      <div className="max-w-6xl mx-auto z-10 relative w-full text-center md:text-left">
        
        {/* Heading */}
        <div className="mb-6 sm:mb-8 md:mb-10">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-2 leading-tight">
            <span>3,000+</span> Browse Jobs
          </h1>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg">
            Find Jobs, Employment & Career Opportunities
          </p>
        </div>

        {/* Trending Keywords */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center sm:items-start gap-2 text-sm justify-center md:justify-start">
          
          <div className="flex items-center gap-2">
            <Tag size={16} className="text-[#26C1E0] rotate-90" />
            <p className="text-white font-semibold">Trending Keywords:</p>
          </div>

          <div className="flex flex-wrap justify-center sm:justify-start gap-x-2 text-gray-400 text-xs sm:text-sm">
            {['developer,', 'design,', 'it company,', 'media,', 'new,', 'jobs,', 'working,', 'medical'].map((word, index) => (
              <span 
                key={index} 
                className="hover:text-white cursor-pointer transition-colors"
              >
                {word}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default JobDetailsHero;