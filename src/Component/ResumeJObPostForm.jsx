import React from "react";
import Select from "react-select";

const ResumeJobPostForm = () => {

  const inputStyle =
    "mt-1 block w-full px-3 py-2.5 bg-white border border-gray-300 rounded-md text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500";

  const labelStyle =
    "block text-sm font-semibold text-gray-700 mb-1";

  // 🔥 Options
  const jobTypeOptions = [
    { value: "full", label: "Full Time" },
    { value: "part", label: "Part Time" },
    { value: "freelance", label: "Freelance" },
  ];

  const categoryOptions = [
    { value: "dev", label: "Development" },
    { value: "design", label: "Design" },
    { value: "marketing", label: "Marketing" },
  ];

  const customStyles = {
    control: (base) => ({
      ...base,
      borderRadius: "6px",
      borderColor: "#d1d5db",
      padding: "2px",
      boxShadow: "none",
      "&:hover": { borderColor: "#22c55e" },
    }),
  };

  return (
    <div className="min-h-screen  px-3 sm:px-6 md:px-10 py-6">

      <div className=" bg-white p-4 sm:p-6 md:p-10 ">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-8">
          <p className="text-gray-600 text-sm">Have an account?</p>
          <button className="bg-green-600 text-white px-5 py-2 rounded font-semibold w-full sm:w-auto">
            Login
          </button>
        </div>

        <form className="space-y-10">

          {/* Basic Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            <div>
              <label className={labelStyle}>Email</label>
              <input type="email" className={inputStyle} />
            </div>

            <div>
              <label className={labelStyle}>Job Title</label>
              <input type="text" className={inputStyle} />
            </div>

            <div>
              <label className={labelStyle}>Location</label>
              <input type="text" className={inputStyle} />
            </div>

            <div>
              <label className={labelStyle}>Salary</label>
              <input type="text" className={inputStyle} />
            </div>

          </div>

          {/* 🔥 React Select Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            <div>
              <label className={labelStyle}>Job Type</label>
              <Select
                options={jobTypeOptions}
                styles={customStyles}
                placeholder="Select job type"
              />
            </div>

            <div>
              <label className={labelStyle}>Category</label>
              <Select
                options={categoryOptions}
                styles={customStyles}
                placeholder="Select category"
              />
            </div>

          </div>

          {/* Description */}
          <div>
            <label className={labelStyle}>Description</label>
            <textarea rows="5" className={inputStyle}></textarea>
          </div>

          {/* Button */}
          <button className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3 rounded font-semibold hover:bg-blue-700">
            Post Job
          </button>

        </form>
      </div>
    </div>
  );
};

export default ResumeJobPostForm;