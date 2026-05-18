import React from 'react';

const HiringJobByType = () => {
  const jobTypes = [
    { name: 'Freelance', count: 9 },
    { name: 'Full Time', count: 3 },
    { name: 'Internship', count: 2 },
    { name: 'Part Time', count: 3 },
    { name: 'Temporary', count: 2 },
  ];

  return (
    <div className="lg:max-w-[320px] bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm font-sans">
      {/* Header - Matching the Blue Tone */}
      <div className="bg-[#26bdde] py-4 px-6">
        <h2 className="text-white text-[20px] font-semibold tracking-normal">
          Jobs By Types
        </h2>
      </div>

      {/* Content List */}
      <div className="p-6">
        <div className="flex flex-col gap-y-5">
          {jobTypes.map((job, index) => (
            <div key={index} className="flex items-center group cursor-pointer">
              {/* Custom Checkbox with Reddish Border */}
              <div className="relative flex items-center">
                <input 
                  type="checkbox" 
                  className="peer appearance-none w-[18px] h-[18px] border-2 border-[#ff8e8e] rounded-sm bg-white checked:bg-[#ff8e8e] cursor-pointer transition-all"
                />
                {/* Tick Mark */}
                <svg 
                  className="absolute w-3 h-3 text-white pointer-events-none hidden peer-checked:block left-[3px]" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              
              {/* Label and Count */}
              <label className="ml-4 flex-1 text-[#666] text-[17px] font-medium group-hover:text-gray-900 cursor-pointer">
                {job.name} <span className="text-[#26bdde] ml-1">({job.count})</span>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HiringJobByType;