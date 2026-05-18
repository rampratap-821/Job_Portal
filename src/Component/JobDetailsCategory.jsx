import React, { useContext, useState, useEffect } from 'react';
import AppContext from '../Context/AppContext';

const JobsByCategory = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [checkedCategories, setCheckedCategories] = useState({});
  const { setData, datas2, show, setShow } = useContext(AppContext);

  // ✅ FINAL SAFE FILTER
  const fiterData = (name, checked) => {
    setCheckedCategories(prev => ({
      ...prev,
      [name]: checked
    }));

    if (checked) {
      const filtered = datas2.filter((item) =>
        item.job?.toLowerCase().trim() === name.toLowerCase().trim()
      );

      console.log("Filtered:", filtered); // debug

      setData(filtered);
      setShow(true);
    } else {
      // If unchecked, show all data again
      setData(datas2);
      setShow(false);
    }
  };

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
    <div className=" lg:max-w-xs border border-gray-200 rounded-lg shadow-sm bg-white">
      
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
              checked={checkedCategories[cat.name] || false}
              onChange={(e) => fiterData(cat.name, e.target.checked)}
              className="w-4 h-4"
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
              checked={checkedCategories[cat.name] || false}
              onChange={(e) => fiterData(cat.name, e.target.checked)}
              className="w-4 h-4"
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
     

      </div>
    </div>
  );
};

export default JobsByCategory;