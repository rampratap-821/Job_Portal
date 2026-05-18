import React, { useState } from "react";
import { Grid, List, Folder } from "lucide-react";

const users = [
  {
    id: 1,
    name: "Akshay Hande",
    role: "Developer",
    img: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: 2,
    name: "Jhon Doe",
    role: "Project Manager",
    img: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: 3,
    name: "Devel Name",
    role: "UI Designer",
    img: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: 4,
    name: "Doe Akshay",
    role: "Project Manager",
    img: "https://randomuser.me/api/portraits/men/1.jpg",
  },
];

const UserCards = () => {
  const [gridView, setGridView] = useState(true);

  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen">
      
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-md mb-6 border gap-3">
        
        <select className="border px-3 py-2 rounded text-gray-600 w-full sm:w-auto">
          <option>Default Order</option>
        </select>

        <div className="flex gap-2">
          <button
            onClick={() => setGridView(true)}
            className={`p-2 sm:p-3 rounded ${
              gridView ? "bg-cyan-500 text-white" : "bg-gray-200"
            }`}
          >
            <Grid size={18} />
          </button>

          <button
            onClick={() => setGridView(false)}
            className={`p-2 sm:p-3 rounded ${
              !gridView ? "bg-cyan-500 text-white" : "bg-gray-200"
            }`}
          >
            <List size={18} />
          </button>
        </div>
      </div>

      {/* Cards */}
      <div
        className={`grid gap-6 ${
          gridView ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white border rounded-lg p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:shadow-lg transition"
          >
            {/* Left */}
            <div className="flex items-center gap-4 w-full">
              <img
                src={user.img}
                alt=""
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-md"
              />

              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-lg sm:text-xl truncate">
                  {user.name}
                </h2>

                <div className="flex items-center text-gray-500 text-sm sm:text-base gap-1">
                  <Folder size={14} className="text-red-400" />
                  {user.role}
                </div>
              </div>
            </div>

            {/* Button */}
            <button className="bg-blue-900 text-white px-4 py-2 rounded-md text-sm sm:text-base w-full sm:w-auto whitespace-nowrap hover:bg-blue-800 transition">
              VIEW PROFILE
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserCards;