import React from 'react';
import { Play, Link2 } from 'lucide-react';

const VideoCard = () => {
  return (
    <div className=" p-4 bg-white font-sans">
      {/* Container with shadow and border */}
      <div className=" overflow-hidden shadow-sm">
        
        {/* Video Section */}
        <div className="relative aspect-video group cursor-pointer">
          {/* Main Thumbnail Image */}
          <img 
            src="https://img.youtube.com/vi/tquIfapGVqs/maxresdefault.jpg" 
            alt="The Boss Baby Trailer"
            className="w-full h-full object-cover"
          />

          {/* Overlay Gradient (Top) */}
          <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-black/60 to-transparent" />

          {/* Header Info */}
          <div className="absolute top-3 left-3 flex items-center gap-2 text-white">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20">
              <img src="https://yt3.ggpht.com/ytc/AIdro_n_Z_1X" alt="Channel" className="w-full h-full" />
            </div>
            <div>
              <h3 className="text-sm font-semibold leading-tight drop-shadow-md">
                THE BOSS BABY | Teaser Trailer
              </h3>
              <p className="text-xs opacity-90 drop-shadow-md">Universal Kids</p>
            </div>
          </div>

          {/* Center Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-[#FF0000] hover:scale-110 transition-transform duration-200 w-16 h-11 rounded-xl flex items-center justify-center shadow-lg">
              <Play fill="white" className="text-white ml-1" size={24} />
            </div>
          </div>

          {/* Bottom Left Icon (Link) */}
          <div className="absolute bottom-4 left-4 p-2 bg-black/50 rounded-full text-white backdrop-blur-sm">
            <Link2 size={18} />
          </div>

          {/* Watch on YouTube Button */}
          <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-black/80 text-white px-3 py-1.5 rounded text-sm font-medium hover:bg-black">
            <span>Watch on</span>
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg" alt="YT" className="h-4 ml-1 invert" />
            <span className="font-bold">YouTube</span>
          </div>
        </div>

        {/* Text Section (Lorem Ipsum) */}
        <div className="p-5 text-gray-500 leading-relaxed text-[15px]">
          Donec vel libero ullamcorper, faucibus augue auctor, imperdiet diam. 
          Duis quis nibh eget urna convallis blandit. Fusce iaculis purus vitae 
          convallis aliquet. Ut auctor nunc sed odio bibendum fringilla. Quisque 
          egestas non magna ac tincidunt. Aenean laoreet commodo nulla, sed 
          ultrices odio vehicula sit amet.
        </div>
      </div>
    </div>
  );
};

export default VideoCard;