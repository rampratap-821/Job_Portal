import React from 'react';
import { User, Calendar, ArrowRight } from 'lucide-react';

const CareerAdvice = () => {
  const cards = [
    {
      image: "https://demoapus2.com/entaro/wp-content/uploads/2017/12/blog6-555x390.jpg",
      title: "Join Team HTML Developer Pro",
      author: "admin",
      date: "14 Dec, 2017",
      description: "Nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis ..."
    },
    {
      image: "https://demoapus2.com/entaro/wp-content/uploads/2017/12/blog5-555x390.jpg",
      title: "Trainee Web Designer, (Fresher)",
      author: "admin",
      date: "14 Dec, 2017",
      description: "Nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis ..."
    },
    {
      image: "https://demoapus2.com/entaro/wp-content/uploads/2017/12/blog4-555x390.jpg",
      title: "Senior PHP Developer – WordPress",
      author: "admin",
      date: "14 Dec, 2017",
      description: "Nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis ..."
    }
  ];

  return (
    <div className="w-full pt-12 px-10 bg-white">
      {/* Section Header */}
      <div className="text-center mb-10">
        <h2 className="text-2xl font-bold tracking-wider uppercase mb-2">CAREER ADVICE</h2>
        <div className="flex justify-center">
          <div className="w-12 h-[2px] bg-sky-400"></div>
          <div className="w-4 h-[2px] bg-sky-200 ml-1"></div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div key={index} className="bg-white border border-gray-100 shadow-sm overflow-hidden group">
            {/* Image Container */}
            <div className="relative overflow-hidden aspect-[4/3]">
              <img 
                src={card.image} 
                alt={card.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            {/* Content Container */}
            <div className="p-6">
              {/* Meta Info */}
              <div className="flex items-center gap-4 text-gray-500 text-sm mb-3">
                <div className="flex items-center gap-1">
                  <User size={14} className="text-sky-400" />
                  <span>{card.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={14} className="text-sky-400" />
                  <span>{card.date}</span>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-800 mb-4 hover:text-sky-500 cursor-pointer transition-colors">
                {card.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {card.description}
              </p>

              {/* Action Link */}
              <button className="flex items-center gap-2 text-sky-400 font-medium text-sm hover:text-sky-600 transition-colors uppercase">
                Read Article <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CareerAdvice;