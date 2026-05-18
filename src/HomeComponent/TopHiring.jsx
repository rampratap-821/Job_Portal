import React, { useRef } from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const TopHiring = () => {
    const scrollRef = useRef();

 

    const scrollLeft = () => {
        scrollRef.current.scrollBy({ left: -280, behavior: "smooth" });
    };

    const scrollRight = () => {
        scrollRef.current.scrollBy({ left: 280, behavior: "smooth" });
    };

    const CompnayData = [
        {
            id: 1,
            title: "Protection Consult-Website",
            company: "EShop Inc",
            logo: "https://demoapus2.com/entaro/wp-content/uploads/2017/12/c8.jpg",
            price: "$22k-$25k P.A",
            location: "89-92 220th Jamaica , Ny 11427",
            job: "Accounting",
             openings:"1 Openings"
        },
        {
            id: 2,
            title: "IOS Devloper - IOS,Git,API",
            company: "Apus Inc",
            logo: "https://demoapus2.com/entaro/wp-content/uploads/2017/12/c6.jpg",
            price: "$24k-$25k",
            location: " 1000-1198 Apono Pl Hilo, HI 96720",
            job: "Developer",
            openings: "7 Openings"
        },

        {
            id: 9,
            title: "Marketing and Communications",
            company: "Camera Inc.",
            logo: "https://demoapus2.com/entaro/wp-content/uploads/2017/12/c2.jpg",
            price: "$500 - $1,000",
            location: " Gali Number 10 Anand Nagar Delhi, 110039",
            job: "Media & News",
            openings: "4 Openings"
        },

        {
            id: 13,
            title: "Senior Health and Food",
            company: "Pay Walt",
            logo: "https://demoapus2.com/entaro/wp-content/uploads/2017/12/c3.jpg",
            price: "$30k - $35k",
            location: "Grand Central Pkwy Hollis NY 11003 USA",
            job: "Medical",
            openings: "2 Openings"
        },
        {
            id: 15,
            title: "Restaurant Dishwasher",
            company: "Coriea Inc.",
            logo: "https://demoapus2.com/entaro/wp-content/uploads/2017/12/c4.jpg",
            price: "$35k - $40k",
            location: "2-36 E Palai St Hilo",
            job: "Restaurants",
             openings:"2 Openings"
        },
        {
            id: 17,
            title: "Senior PHP Developer – WordPress",
            company: "Camera Inc.",
            logo: "https://demoapus2.com/entaro/wp-content/uploads/2017/12/c2.jpg",
            price: "$2K - 8k P.A.",
            location: "62-1564 Co Hwy 11 Carrollton Ohio",
            job: "Technology",
             openings:"3 Openings"
        },
       
    ]




    return (
        <div className=" py-12 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-[18px] font-semibold tracking-wide">
                        TOP HIRING COMPANIES
                    </h2>

                    {/* Arrows */}
                    <div className="flex gap-2">
                        <button
                            onClick={scrollLeft}
                            className="w-8 h-8 flex items-center justify-center rounded-full border text-gray-500 hover:bg-gray-100"
                        >
                            <ChevronLeft size={18} />
                        </button>

                        <button
                            onClick={scrollRight}
                            className="w-8 h-8 flex items-center justify-center rounded-full border text-gray-500 hover:bg-gray-100"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>

                {/* Cards */}
                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar"
                >
                    {CompnayData.map((item, index) => (
                        <div
                            key={index}
                            className="min-w-[260px] bg-white border border-gray-200 rounded-md pt-8 pb-6 px-6 text-center flex-shrink-0 relative"
                        >
                            {/* Logo */}
                            <div className="flex justify-center mb-4">
                                <img
                                    src={item.logo}
                                    alt={item.company}
                                    className="w-12 h-12 object-contain"
                                />
                            </div>

                            {/* Name */}
                            <h3 className="text-[15px] font-medium text-gray-800">
                                {item.company}
                            </h3>

                            {/* Location */}
                            <p className="text-gray-400 text-[13px] mt-1 mb-4">
                                {item.location}
                            </p>

                            {/* Button */}
                            <Link to ={`/hiring/${item.job}`}>
                                <button className="bg-[#0f172a] text-white text-[12px] px-4 py-1.5 rounded-full">
                                    {item.openings}
                                </button>
                            </Link>

                            {/* Bottom blue line */}
                            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-500"></div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default TopHiring;