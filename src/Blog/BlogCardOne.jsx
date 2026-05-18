import React from 'react';
import { Calendar, Folder, MessageSquare } from 'lucide-react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub, FaPinterestP } from 'react-icons/fa';

const BlogCardOne = () => {
  return (
    <div className=" my-10 bg-white border border-gray-200 shadow-sm overflow-hidden">
      
      <div className="w-full h-80 overflow-hidden">
        <img 
          src="https://demoapus2.com/entaro/wp-content/uploads/2017/12/blog6.jpg" 
          alt="Medical" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-6">
        
        <div className="flex items-center space-x-6 text-gray-500 text-sm mb-4">
          <div className="flex items-center">
            <Calendar size={16} className="text-red-500 mr-2" />
            <span>14 Dec, 2017</span>
          </div>
          <div className="flex items-center">
            <Folder size={16} className="text-red-500 mr-2" />
            <span className="hover:text-red-500 cursor-pointer">IT Jobs</span>
          </div>
        </div>

        <h2 className="text-2xl font-semibold text-gray-800 mb-3 hover:text-blue-600 cursor-pointer">
          Join Team HTML Developer Pro Jobs
        </h2>

        <p className="text-gray-600 mb-6">
          Nisi elit consequat ipsum, nec sagittis sem nibh id elit...
        </p>

        <div className="border-t pt-4 flex items-center justify-between">
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
              👤
            </div>
            <span className="text-gray-700 font-medium hover:text-blue-500 cursor-pointer">
              Admin
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-xs font-bold text-gray-800 uppercase">
              Share:
            </span>

            <div className="flex space-x-3 text-gray-500">
              <FaFacebookF className="hover:text-blue-600 cursor-pointer" />
              <FaTwitter className="hover:text-blue-400 cursor-pointer" />
              <FaLinkedinIn className="hover:text-blue-700 cursor-pointer" />
              <FaGithub className="hover:text-gray-900 cursor-pointer" />
              <FaPinterestP className="hover:text-red-600 cursor-pointer" />
            </div>

            <div className="relative ml-2">
              <MessageSquare size={20} className="text-gray-400" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                0
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BlogCardOne;