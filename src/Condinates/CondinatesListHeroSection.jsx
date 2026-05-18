// import React from 'react';

// const CandinateListHeroSection = () => {
//   return (
//     <div className="bg-[#1f293a] text-white p-6 md:p-12 font-sans relative">
//       {/* Background Graphic Element - subtle and darker */}
//       <div 
//         className="absolute inset-0 z-0 opacity-10"
//         style={{
//           backgroundImage: 'linear-gradient(to right, #1a2332 1px, transparent 1px), linear-gradient(to bottom, #1a2332 1px, transparent 1px)',
//           backgroundSize: '20px 20px',
//         }}
//       />
      
//       <div className="max-w-7xl mx-auto relative z-10">
//         <header className="mb-10 text-center md:text-left">
//           <h1 className="text-5xl md:text-6xl font-bold leading-tight">
//             <span className="text-[#00C8FF]">5,000+</span> Candidates
//           </h1>
//           <p className="text-xl md:text-2xl mt-4 opacity-80">
//             Find Jobs, Employment & Career Opportunities
//           </p>
//         </header>

//         {/* The Search Container, as requested, is now just a container for the space, without the inputs. */}
//         <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 md:p-8 rounded-lg shadow-xl mb-10 h-40 flex items-center justify-center">
//             {/* User requested to remove inputs.
//               The container is kept to maintain the UI structure and visual space,
//               but is empty of form elements. You can add alternative content here if needed.
//             */}
//             <span className="text-white/40 italic">Search form placeholder (inputs removed as per request)</span>
//         </div>

//         <footer className="border-t border-white/10 pt-6">
//           <div className="flex flex-wrap items-center text-sm gap-y-2">
//             <div className="flex items-center text-[#00C8FF] font-medium mr-4">
//               <svg 
//                 className="w-4 h-4 mr-2" 
//                 fill="currentColor" 
//                 viewBox="0 0 20 20"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path fillRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 8V5a3 3 0 013-3h5c.265 0 .52.105.707.293l7 7zM5 6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
//               </svg>
//               <span>Trending Keywords:</span>
//             </div>
            
//             <div className="flex flex-wrap gap-x-2.5 gap-y-1 text-white/70">
//               <a href="#" className="hover:text-white hover:underline transition">Browse Candidates</a>
//               <span className="opacity-40">,</span>
//               <a href="#" className="hover:text-white hover:underline transition">Employer Dashboard</a>
//               <span className="opacity-40">,</span>
//               <a href="#" className="hover:text-white hover:underline transition">Add Job</a>
//               <span className="opacity-40">,</span>
//               <a href="#" className="hover:text-white hover:underline transition">Job Page</a>
//               <span className="opacity-40">,</span>
//               <a href="#" className="hover:text-white hover:underline transition">Job Packages</a>
//               <span className="opacity-40">,</span>
//               <a href="#" className="hover:text-white hover:underline transition">Work Process</a>
//               <span className="opacity-40">,</span>
//               <a href="#" className="hover:text-white hover:underline transition">My Account</a>
//               <span className="opacity-40">,</span>
//             </div>
//           </div>
//         </footer>
//       </div>
//     </div>
//   );
// };

// export default CandinateListHeroSection;

import React from 'react';

// Make sure you have the image file `search-bg-man.png` in your project's `src/assets` folder.
// The image should be a PNG with a transparent or semi-transparent background,
// showing the silhouette of the man as seen in the original UI.

const CandinateListHeroSection = () => {
  return (
    <div 
      className="relative flex flex-col items-center justify-center text-center p-6 md:p-6 font-sans overflow-hidden bg-[#1f293a] text-white h-screen"
    >
      {/* Background Image Layer - using the 'profile' graphic */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40" // Control opacity for visibility vs background color
        style={{
          // Use an image that accurately represents the silhouette from the original image.
          // Adjust the path to where you've saved your background graphic.
          backgroundImage: 'url("https://media.istockphoto.com/id/2068223900/photo/diverse-indian-office-conference-room-young-south-asian-ceo-makes-a-presentation-for.jpg?s=612x612&w=0&k=20&c=Z55QDSU_WKimnTMbztXRl23qLP_rKB40Ccr_TRKv6oE=")', 
        }}
      />
      
      {/* Content Container - z-10 puts it on top of the background image */}
      <header className="relative z-10 max-w-4xl mx-auto py-12">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight flex flex-col sm:flex-row sm:items-baseline sm:justify-center">
          <span className="text-[#00C8FF] sm:mr-4">5,000+</span>
          <span>Candidates</span>
        </h1>
        <p className="text-xl md:text-2xl mt-4 opacity-80 max-w-2xl mx-auto">
          Find Jobs, Employment & Career Opportunities
        </p>
      </header>
    </div>
  );
};

export default CandinateListHeroSection;