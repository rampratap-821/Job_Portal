import React, { useState } from "react";
import {
  FaRegCalendarAlt,
  FaMapMarkerAlt,
  FaExclamationCircle,
  FaMoneyBillWave,
  FaThLarge,
  FaStar,
  FaHeart,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const JobOverview = () => {
  const [showApply, setShowApply] = useState(false);

  return (
    <div className="lg:w-[320px] bg-white shadow-lg rounded-md overflow-hidden border font-sans">

      {/* Header */}
      <div className="bg-cyan-500 text-white px-4 py-2 font-semibold text-sm">
        Job Overview
      </div>

      {/* Top */}
      <div className="flex flex-col items-center py-6 border-b">
        <img
          src="https://cdn-icons-png.flaticon.com/512/5968/5968705.png"
          alt=""
          className="w-16 h-16 mb-3"
        />

        <h3 className="text-gray-700 font-medium">Pay Walt</h3>
        <p className="text-blue-500 text-sm cursor-pointer hover:underline">
          Pay Technology Ltd
        </p>

        <div className="flex items-center gap-3 mt-3">
          <button className="border p-1 rounded text-gray-400 hover:text-red-500">
            <FaHeart />
          </button>

          <span className="bg-black text-white text-xs px-3 py-1 rounded">
            FREELANCE
          </span>
        </div>
      </div>

      {/* Details */}
      <div className="p-4 text-sm text-gray-600 space-y-3">

        <p className="flex gap-2 items-start">
          <FaRegCalendarAlt className="mt-1 text-red-400" />
          <span><b>Dated Posted:</b><br />Posted 8 Years ago</span>
        </p>

        <p className="flex gap-2 items-start">
          <FaMapMarkerAlt className="mt-1 text-red-400" />
          <span><b>Location:</b><br />Grand Central Pkwy Hollis NY 11003 USA</span>
        </p>

        <p className="flex gap-2 items-start">
          <FaExclamationCircle className="mt-1 text-red-400" />
          <span><b>Title:</b><br />Senior Health and Food</span>
        </p>

        <p className="flex gap-2 items-start">
          <FaMoneyBillWave className="mt-1 text-red-400" />
          <span><b>Salary:</b><br />$30k - $35k</span>
        </p>

        <p className="flex gap-2 items-start">
          <FaThLarge className="mt-1 text-red-400" />
          <span><b>Category:</b><br />Medical</span>
        </p>

        <p className="flex gap-2 items-start">
          <FaStar className="mt-1 text-red-400" />
          <span><b>Experience:</b><br />1+ Years Experience</span>
        </p>

        {/* APPLY BUTTON */}
        <button
          onClick={() => setShowApply(!showApply)}
          className="w-full bg-red-500 text-white py-2 rounded-md font-semibold 
          transition-all duration-300 hover:bg-black"
        >
          APPLY NOW!
        </button>

        {/* SLIDE SECTION */}
        <div
          className={`transition-all duration-500 overflow-hidden ${
            showApply ? "max-h-[300px] opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <p className="text-xs text-gray-500 mb-3">
            To apply for this job email your details to admin@gmail.com
          </p>

          <div className="bg-gray-100 p-3 text-xs text-gray-500 rounded mb-3">
            You can apply to this job and others using your online resume.
            Click below to submit your resume.
          </div>


         <Link to={"/submitResume"}>
          <button className="w-full bg-black text-white py-2 rounded-md text-sm font-semibold 
            transition-all duration-300 hover:bg-red-500">
            SUBMIT RESUME & APPLY
          </button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default JobOverview;