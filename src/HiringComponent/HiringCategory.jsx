import React, { useState } from 'react';

const HiringCategory = () => {
  const [isOpen, setIsOpen] = useState(false);

  const categories = [
    { name: 'Accounting', count: 1 },
    { name: 'Developer', count: 7 },
    { name: 'Educations', count: 0 },
    { name: 'Government', count: 0 },
    { name: 'Media & News', count: 4 },
    { name: 'Medical', count: 2 },
    { name: 'Restaurants', count: 2 },
    { name: 'Technology', count: 3 },
  ];

  const initialItems = categories.slice(0, 6);
  const hiddenItems = categories.slice(6);

  return (
    <div className="lg:max-w-xs border border-gray-200 rounded-lg shadow-sm bg-white overflow-hidden">
      
      {/* Header */}
      <div className="bg-[#26bdde] p-4">
        <h2 className="text-white text-lg font-bold">Jobs By Category</h2>
      </div>

      {/* List */}
      <div className="p-5 space-y-4">

        {/* Visible categories */}
        {initialItems.map((cat, index) => (
          <div key={index} className="flex items-center">
            <input 
              type="checkbox"
              className="w-4 h-4 cursor-pointer"
            />
            <label className="ml-3 text-gray-700 cursor-pointer">
              {cat.name} ({cat.count})
            </label>
          </div>
        ))}

        {/* Hidden categories (Conditional Rendering) */}
        {isOpen && hiddenItems.map((cat, index) => (
          <div key={index} className="flex items-center">
            <input 
              type="checkbox"
              className="w-4 h-4 cursor-pointer"
            />
            <label className="ml-3 text-gray-700 cursor-pointer">
              {cat.name} ({cat.count})
            </label>
          </div>
        ))}

        {/* Toggle Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="text-red-500 font-medium hover:underline mt-2 block"
        >
          {isOpen ? 'View Less' : 'View More'}
        </button>

      </div>
    </div>
  );
};

export default HiringCategory;