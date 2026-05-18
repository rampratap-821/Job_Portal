import React from 'react';
import { MapPin, Briefcase, Mail, GraduationCap, Zap, Award } from 'lucide-react';

const ProfileCard = () => {
  return (
    <div className="   bg-white overflow-hidden font-sans">
      
      {/* Top Profile Header */}
      <div className="p-8 bg-gray-50 flex flex-col md:flex-row gap-6 items-start relative">
        <img 
          src="https://demoapus2.com/entaro/wp-content/uploads/2019/01/resume.jpg" // Replace with your image URL
          alt="Jhon Doe" 
          className="w-32 h-32 object-cover border-2 border-white shadow-md"
        />
        
        <div className="flex-1 space-y-2">
          <button className="bg-cyan-500 text-white px-4 py-1 text-sm font-bold uppercase tracking-wider rounded-sm hover:bg-cyan-600 transition">
            Contact
          </button>
          
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <span className="text-gray-300 text-lg">👤</span> Jhon Doe
          </h1>
          
          <div className="flex flex-col gap-1 text-gray-500 text-sm">
            <p className="flex items-center gap-2">
              <MapPin size={14} /> Istanbul/Turkey
            </p>
            <div className="flex flex-wrap gap-4 mt-1">
              <p className="flex items-center gap-2 italic">
                <Briefcase size={14} /> Project Manager
              </p>
              <p className="text-gray-400">🕒 Updated 7 years ago</p>
            </div>
          </div>
        </div>
        
        <div className="absolute top-8 right-8 text-xs text-gray-400 flex items-center gap-1">
          <span>🔗</span> themeforest.net
        </div>
      </div>

      <div className="p-8 space-y-10">
        
        {/* Description Section */}
        <section>
          <h2 className="text-xl font-black text-gray-800 uppercase tracking-tight mb-4">Description</h2>
          <p className="text-gray-600 leading-relaxed text-sm">
            As Marketing Graphic Designer, your primary responsibility is to assist the Marketing and Social Media team with a variety of graphic design tasks ranging from email, ads, print, and website design. You will be responsible to take a set of instructions, or a stated problem, and produce clean, modern design assets that are within the brand requirements of our company and our products.
          </p>
        </section>

        {/* Skills Section */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-red-500 p-2 rounded-full">
              <Zap size={16} className="text-white" />
            </div>
            <h2 className="text-xl font-black text-gray-800 uppercase tracking-tight">Skills</h2>
          </div>
          
          <div className="grid grid-cols-2 gap-y-4 gap-x-12 ml-4">
            <div className="flex items-center gap-3 text-gray-700 font-medium">
              <span className="text-red-500">▶</span> Design
            </div>
            <div className="flex items-center gap-3 text-gray-700 font-medium">
              <span className="text-red-500">▶</span> Developer
            </div>
            <div className="flex items-center gap-3 text-gray-700 font-medium">
              <span className="text-red-500">▶</span> Marketing
            </div>
            <div className="flex items-center gap-3 text-gray-700 font-medium">
              <span className="text-red-500">▶</span> Sale
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section>
          <div className="flex items-center gap-2 mb-8">
            <div className="bg-red-500 p-2 rounded-full">
              <GraduationCap size={16} className="text-white" />
            </div>
            <h2 className="text-xl font-black text-gray-800 uppercase tracking-tight">Education</h2>
          </div>

          <div className="relative pl-8 border-l-2 border-gray-200 ml-4">
            <div className="absolute -left-[9px] top-0 w-4 h-4 bg-cyan-400 rounded-full border-4 border-white shadow-sm"></div>
            
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                August 2012 - March 2015
              </span>
              <h3 className="text-lg font-bold text-gray-800">
                Senior Design <span className="font-normal text-gray-500 italic">at</span> University University
              </h3>
              <p className="text-gray-500 text-sm italic leading-relaxed">
                This is Photoshop's version of Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. 
                Aenean sollicitudin, lorem quis bibendum.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default ProfileCard;