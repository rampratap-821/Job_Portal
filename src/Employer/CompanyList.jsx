import React from "react";

const companiesData = {
  A: ["Akshay INC. (3)", "Apus Inc. (1)"],
  C: ["Camera Inc. (4)", "Coriea Inc. (2)"],
  E: ["Envato Inc. (2)", "EVNShop Inc. (1)"],
  F: ["FShop Inc. (2)"],
  P: ["Pay Walt (2)"],
  W: ["Webstrot Inc. (2)"],
};

const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const CompanyList = () => {
  return (
    <div className="p-8 font-sans bg-white">
      
      {/* Alphabet Row */}
      <div className="flex flex-wrap gap-4 text-gray-600 mb-8 justify-center">
        {alphabets.map((letter) => (
          <span
            key={letter}
            className="cursor-pointer hover:text-blue-500"
          >
            {letter}
          </span>
        ))}
      </div>

      {/* Company Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {Object.keys(companiesData).map((letter) => (
          <div key={letter}>
            
            {/* Letter Heading */}
            <h2 className="text-blue-500 text-lg font-semibold mb-2">
              {letter}
            </h2>

            {/* Line */}
            <div className="border-t border-blue-400 w-full mb-4"></div>

            {/* Company List */}
            <ul className="space-y-2">
              {companiesData[letter].map((company, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 text-gray-700 hover:text-blue-500 cursor-pointer"
                >
                  {/* Arrow */}
                  <span className="text-red-500">▶</span>
                  {company}
                </li>
              ))}
            </ul>

          </div>
        ))}
      </div>
    </div>
  );
};

export default CompanyList;