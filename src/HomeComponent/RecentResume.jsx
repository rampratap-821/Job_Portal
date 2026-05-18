import React from "react";
import { FaUserAlt, FaBriefcase, FaGlobe, FaSearch, FaUserPlus } from "react-icons/fa";
import { Link } from "react-router-dom";

const RecentResumes = () => {
  const resumes = [
    {
      id: 1,
      name: "Jhon Doe",
      role: "Project Manager",
      site: "themeforest.net",
      desc: "As Marketing Graphic Designer, your primary responsibility is to assist the Marketing and Social Media team with their creative needs...",
      image: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    {
      id: 2,
      name: "Doe Akshay",
      role: "Project Manager",
      site: "themeforest.net",
      desc: "As Marketing Graphic Designer, your primary responsibility is to assist the Marketing and Social Media team with their creative needs...",
      image: "https://randomuser.me/api/portraits/men/2.jpg",
    },
    {
      id: 3,
      name: "Devel Name",
      role: "UI Designer",
      site: "Evanto",
      desc: "As Marketing Graphic Designer, your primary responsibility is to assist the Marketing and Social Media team with their creative needs...",
      image: "https://randomuser.me/api/portraits/men/3.jpg",
    },
  ];

  return (
    <div className=" py-14 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10">
          <h2 className="text-[20px] font-bold text-gray-800 uppercase tracking-wider">
            Recent Resumes
          </h2>
          <div className="flex justify-center mt-2">
            <div className="w-8 h-[2px] bg-[#33c3f0]"></div>
            <div className="w-2 h-[2px] bg-[#33c3f0] ml-1 opacity-50"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Normal Sized Resumes */}
          <div className="space-y-6">
            {resumes.map((resume) => (
              <div key={resume.id} className="bg-white p-7 shadow-sm border-l-4 border-[#33c3f0] relative flex gap-6 items-start hover:shadow-md transition-all">
                <img
                  src={resume.image}
                  alt={resume.name}
                  className="w-28 h-36 object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-300"
                />
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-[18px] font-bold text-gray-800">{resume.name}</h3>
                      <p className="text-[12px] text-[#f0646c] flex items-center gap-1.5 mt-1 font-bold uppercase">
                        <FaBriefcase className="text-[10px]" /> {resume.role}
                      </p>
                    </div>
                    <div className="text-gray-400 text-[13px] flex items-center gap-1">
                      <FaGlobe /> {resume.site}
                    </div>
                  </div>
                  <p className="text-[14px] text-gray-500 mt-4 leading-relaxed">
                    {resume.desc}
                  </p>
                  <Link to={`/condinate/${resume.id}`}>
                  <button className="mt-6 bg-[#33c3f0] text-white text-[12px] font-bold uppercase px-6 py-2.5 rounded-sm hover:bg-[#29add6] transition-all">
                    View Profile
                  </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Normal Sized Side Sections */}
          <div className="flex flex-col h-full">
            {/* Top Part: Employer */}
            <div className="bg-white flex-1 p-10 flex flex-col items-center justify-center text-center border border-gray-100 border-b-0">
              <div className="text-[#33c3f0] text-5xl mb-4">
                <FaSearch />
              </div>
              <h3 className="text-[19px] font-bold text-gray-800 uppercase">I'm An Employer</h3>
              <div className="w-10 h-[2px] bg-[#33c3f0] my-3"></div>
              <p className="text-[14px] text-gray-500 max-w-xs mb-6">
                Signed in companies are able to post new job offers, searching for candidate...
              </p>
              <button className="bg-[#33c3f0] text-white text-[12px] font-bold uppercase px-7 py-3 rounded-md flex items-center gap-2 hover:shadow-md transition-all">
                <FaSearch className="text-[11px]" /> Register as Company
              </button>
            </div>

            {/* Middle Divider: "OR" */}
            <div className="relative z-10 flex justify-center h-0">
               <div className="bg-[#33c3f0] text-white w-10 h-10 flex items-center justify-center rotate-45 -mt-5 border-4 border-[#f5f7fb]">
                 <span className="-rotate-45 text-[11px] font-bold">OR</span>
               </div>
            </div>

            {/* Bottom Part: Candidate */}
            <div className="relative flex-1 p-10 flex flex-col items-center justify-center text-center bg-gray-900 text-white overflow-hidden group">
              <div className="absolute inset-0 opacity-40 group-hover:scale-110 transition-transform duration-700">
                <img 
                   src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800" 
                   className="w-full h-full object-cover" 
                   alt="bg"
                />
              </div>
              <div className="absolute inset-0 bg-[#232a34]/85"></div>

              <div className="relative z-10">
                <div className="absolute -top-7 -right-5 bg-gray-700 text-[10px] font-bold uppercase px-3 py-1 rounded">Free</div>
                <div className="text-[#33c3f0] text-5xl mb-4 flex justify-center">
                  <FaUserAlt />
                </div>
                <h3 className="text-[19px] font-bold uppercase">I'm A Candidate</h3>
                <div className="w-10 h-[2px] bg-[#33c3f0] mx-auto my-3"></div>
                <p className="text-[14px] text-gray-300 max-w-xs mb-6">
                  Signed in companies are able to post new job offers, searching for candidate...
                </p>
                <div className="flex justify-center"> 
                  <button className="bg-[#f0646c] text-white text-[12px] font-bold uppercase px-7 py-3 rounded-md flex items-center gap-2 hover:bg-[#d9535b] transition-all">
                    <FaUserPlus className="text-[11px]" /> Register Candidate
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentResumes;