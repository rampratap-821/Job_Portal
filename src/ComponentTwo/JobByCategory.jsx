import React, { useContext, useState } from 'react';
import AppContext from '../Context/AppContext';

const JobsByCategory = () => {
  const { datas, datas2, setData } = useContext(AppContext);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);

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

  // Handle checkbox change
  const handleCheckboxChange = (categoryName) => {
    setSelectedCategories(prev => {
      let newSelected;
      if (prev.includes(categoryName)) {
        newSelected = prev.filter(cat => cat !== categoryName);
      } else {
        newSelected = [...prev, categoryName];
      }
      
      // Filter datas2 based on selected categories
      if (newSelected.length === 0) {
        // If no categories selected, show all jobs
        setData(datas2);
      } else {
        // Filter jobs where job title matches any selected category
        const filteredData = datas2.filter(item => 
          newSelected.includes(item.job)
        );
        setData(filteredData);
      }
      
      return newSelected;
    });
  };

  // Reset all filters
  const resetFilter = () => {
    setSelectedCategories([]);
    setData(datas2); // Show all jobs
  };

  return (
    <div className="lg:max-w-xs border border-gray-200 rounded-lg shadow-sm bg-white">
      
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
              className="w-4 h-4"
              checked={selectedCategories.includes(cat.name)}
              onChange={() => handleCheckboxChange(cat.name)}
            />
            <label className="ml-3">
              {cat.name} ({cat.count})
            </label>
          </div>
        ))}

        {/* Hidden categories */}
        {isOpen && hiddenItems.map((cat, index) => (
          <div key={index} className="flex items-center">
            <input 
              type="checkbox" 
              className="w-4 h-4"
              checked={selectedCategories.includes(cat.name)}
              onChange={() => handleCheckboxChange(cat.name)}
            />
            <label className="ml-3">
              {cat.name} ({cat.count})
            </label>
          </div>
        ))}

        {/* Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="text-red-500"
        >
          {isOpen ? 'View Less' : 'View More'}
        </button>

        {/* Reset */}
        <button 
          onClick={resetFilter}
          className="text-blue-500 underline"
        >
          Reset Filter
        </button>

      </div>
    </div>
  );
};

export default JobsByCategory;