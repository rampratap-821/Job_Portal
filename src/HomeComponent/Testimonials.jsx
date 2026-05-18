import React from 'react';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { FaStar } from 'react-icons/fa';
// Swiper Imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: "Jeniffer Doe",
      role: "Ui Designer",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976",
      text: "Sollicitudin, lorem quis bibendum en auctor, aks consequat ipsum, nec a sagittis sem nibh id elit. Duis sed odo nibh vulputate Proin gravida nibh vel..."
    },
    {
      id: 2,
      name: "Akshay Kumar",
      role: "Frontend Developer",
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974",
      text: "Aenean sollicitudin, lorem quis bibendum auctor, nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis sed odio sit amet nibh vulputate."
    }
  ];

  return (
    <div className="relative w-full py-10 bg-fixed bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop')" }}>
      <div className="absolute inset-0 bg-black/80"></div>
      
      <div className="relative max-w-5xl mx-auto px-6">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-12 relative">
          <div className="text-center w-full">
            <h2 className="text-xl font-bold text-white uppercase tracking-widest">What Clients Say?</h2>
            <div className="w-12 h-[2px] bg-[#33c3f0] mx-auto mt-2"></div>
          </div>
          
          {/* Navigation Buttons (Connected to Swiper) */}
          <div className="absolute right-0 flex gap-2 z-10">
            <button className="prev-btn p-2 border border-gray-500 rounded-full text-gray-500 hover:text-[#33c3f0] hover:border-[#33c3f0] transition-all">
                <IoIosArrowBack />
            </button>
            <button className="next-btn p-2 border border-[#33c3f0] rounded-full text-[#33c3f0] hover:bg-[#33c3f0] hover:text-white transition-all">
                <IoIosArrowForward />
            </button>
          </div>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 5000 }}
          navigation={{
            prevEl: '.prev-btn',
            nextEl: '.next-btn',
          }}
          loop={true}
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.id}>
              <div className="bg-black/40 backdrop-blur-sm p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center border border-white/10 mx-1">
                <img src={review.img} alt={review.name} className="w-48 h-56 object-cover border-4 border-white/10" />
                
                <div className="text-left text-white max-w-2xl">
                  <p className="italic text-gray-300 mb-6 text-lg">"{review.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="flex text-orange-400">
                      <FaStar /><FaStar /><FaStar /><FaStar /><FaStar className="text-gray-600" />
                    </div>
                    <p className="font-bold">- {review.name} <span className="text-[#f0646c] font-normal text-sm ml-1">({review.role})</span></p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Testimonials;