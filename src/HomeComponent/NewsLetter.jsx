import React from 'react';
import { Mail, PlusCircle } from 'lucide-react';

const Newsletter = () => {
  return (
    <div className="w-full bg-[#29B6F6] py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:row items-center justify-center gap-8 md:gap-12">
        
        {/* Left Side: Icon and Text */}
        <div className="flex items-center gap-4 text-white">
          <Mail size={48} strokeWidth={1.5} className="opacity-90" />
          <h2 className="text-3xl md:text-4xl font-light tracking-wide">
            Sign In To Our Newsletter
          </h2>
        </div>

        {/* Right Side: Form */}
        <div className="flex flex-col md:flex-row items-center w-full max-w-2xl gap-4">
          <div className="relative flex-grow w-full">
            <input
              type="email"
              placeholder="Type your Email Address"
              className="w-full py-4 px-6 rounded-md text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all italic"
            />
            {/* The "Array" text from your image (likely a bug in the original UI, but included for accuracy) */}
           
          </div>

          <button className="bg-[#FF6B6B] hover:bg-[#ff5252] text-white font-bold py-4 px-8 rounded-md flex items-center gap-2 transition-colors uppercase tracking-wider shadow-md">
            <PlusCircle size={20} />
            Submit
          </button>
        </div>
        
      </div>
    </div>
  );
};

export default Newsletter;