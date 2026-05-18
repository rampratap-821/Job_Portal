import React, { useState } from "react";
import { JobData } from "../DummyJson/JobJson";
import { FaDollarSign, FaMapMarkerAlt, FaTags, FaHeart, FaRegHeart } from "react-icons/fa";
import { MdLabel } from "react-icons/md";
import { Link } from "react-router-dom";

const RecentJobs = () => {
  const [activeTab, setActiveTab] = useState("featured");

  const getFilteredJobs = () => {
    switch (activeTab) {
      case "featured": return JobData.filter((item) => item.feature === "features");
      case "recent": return JobData.filter((item) => item.recent === "recent");
      case "part-time": return JobData.filter((item) => item.partTime === "partTime");
      case "full-time": return JobData.filter((item) => item.fullTime === "fulltime");
      default: return JobData;
    }
  };

  const jobs = getFilteredJobs();

  return (
    <div className=" py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-8">
          <h2 className="text-[18px] sm:text-[20px] font-bold text-gray-800 uppercase">
            Recent Jobs
            <div className="w-10 h-[2px] bg-[#33c3f0] mt-1"></div>
          </h2>

          {/* Tabs */}
          <div className="flex flex-wrap bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            {["featured", "recent", "part-time", "full-time"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 sm:px-6 py-2 text-[10px] sm:text-[11px] font-bold uppercase border-r last:border-0 ${
                  activeTab === tab
                    ? "bg-[#33c3f0] text-white"
                    : "text-gray-500 hover:bg-gray-50"
                }`}
              >
                {tab.replace("-", " ")}
              </button>
            ))}
          </div>
        </div>

        {/* Jobs */}
        <div className="space-y-6">
          {jobs.map((item) => (
            <div
              key={item.id}
              className="group bg-white border border-gray-200 rounded-sm hover:border-[#33c3f0] transition"
            >

              <div className="flex flex-col md:flex-row">

                {/* Logo */}
                <div className="p-5 sm:p-6 flex justify-center md:justify-start md:min-w-[150px]">
                  <img src={item.logo} alt="" className="w-16 h-16 sm:w-20 sm:h-20 object-contain" />
                </div>

                {/* Info */}
                <div className="flex-1 p-5 sm:p-6 md:border-l border-gray-100">
                  <h3 className="text-[15px] sm:text-[17px] font-bold text-[#333] mb-2">
                    {item.title}
                    <span className="text-[#33c3f0] font-normal ml-1 text-sm">
                      ({item.company})
                    </span>
                  </h3>

                  <div className="space-y-1">
                    <p className="text-[13px] sm:text-[14px] text-gray-600 flex items-center gap-2">
                      <FaDollarSign className="text-[#f0646c] text-xs" />
                      <span className="font-bold text-gray-700">
                        {item.price || "800 - $2,000"}
                      </span>
                    </p>

                    <p className="text-[13px] sm:text-[14px] text-gray-500 flex items-center gap-2">
                      <FaMapMarkerAlt className="text-[#f0646c] text-xs" />
                      {item.location}
                    </p>

                    <p className="text-[12px] sm:text-[13px] text-gray-400 flex items-center gap-2">
                      <MdLabel className="text-[#33c3f0]" />
                      Tagged as: call center, design, it company
                    </p>
                  </div>
                </div>

                {/* Right Section */}
                <div className="w-full md:w-[180px] p-5 sm:p-6 flex flex-col items-center justify-center gap-3 border-t md:border-t-0 md:border-l border-gray-200 bg-[#fafafa]/30">

                  <span className="bg-[#f4bc4b] text-white text-[10px] px-4 py-2 rounded-md font-bold uppercase w-full text-center">
                    {item.type || activeTab.replace("-", " ")}
                  </span>

                  <Link to={`/applyDetails/${item.id}`} className="w-full">
                    <button className="w-full bg-[#f0646c] hover:bg-[#e0565d] text-white text-[11px] py-2.5 rounded-md font-bold uppercase">
                      Apply
                    </button>
                  </Link>
                </div>
              </div>

              {/* Bottom Bar */}
              <div className="px-5 sm:px-6 py-3 border-t border-gray-100 bg-[#fbfcfd] group-hover:bg-[#33c3f0] transition">
                <p className="text-[12px] sm:text-[13px] flex items-center gap-2 text-gray-500 group-hover:text-white">
                  <FaTags className="group-hover:text-white" />
                  <span className="font-bold">Tagged as:</span>
                  call center, design, it company
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecentJobs;