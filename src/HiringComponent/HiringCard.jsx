import React from 'react';

// Humein icons ke liye React Icons library use karni padegi (font-awesome, etc. ke alternate mein)
// Aapko ye install karna hoga: npm install react-icons
import { FaWordpress, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaLinkedinIn, FaGooglePlusG, FaPinterestP, FaLink } from 'react-icons/fa';

const HiringCard = () => {
  const companyData = {
    name: 'Akshay INC.',
    techName: 'Akshay Technology Ltd.',
    address: '12 Lane No 5 Jain Nagar Delhi, 110039',
    socialMediaLinks: {
      share: [
        { icon: FaFacebookF, url: '#' },
        { icon: FaTwitter, url: '#' },
        { icon: FaLinkedinIn, url: '#' },
        { icon: FaGooglePlusG, url: '#' },
        { icon: FaPinterestP, url: '#' },
      ],
      details: [
        { icon: FaLink, text: 'http://apusthemes.com', url: 'http://apusthemes.com' },
        { icon: FaFacebookF, text: 'apustheme', url: '#' },
        { icon: FaLinkedinIn, text: 'apustheme', url: '#' },
        { icon: FaTwitter, text: 'apustheme', url: '#' },
        { icon: FaGooglePlusG, text: 'apustheme', url: '#' },
        { icon: FaPinterestP, text: 'apustheme', url: '#' },
      ],
    },
  };

  return (
    // Outer Container: Gray background, padded
    <div className="p-4">
      
      
      <div className="bg-white p-8 md:p-10 rounded-lg shadow-md  w-full">
        
        {/* Header Section: Logo and Company Info */}
        <div className="flex flex-col sm:flex-row sm:items-center mb-8 gap-6">
          
          {/* Logo Container: Border, centered icon */}
          <div className="flex items-center justify-center border border-gray-200 p-3 rounded-lg w-28 h-28 sm:w-24 sm:h-24">
            <FaWordpress className="text-[#1A7799] text-7xl sm:text-6xl" />
          </div>

          {/* Company Text Info */}
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">{companyData.name}</h1>
            <p className="text-gray-600 text-sm mb-2">{companyData.techName}</p>
            <div className="flex items-start gap-2 text-gray-500 text-sm">
              <FaMapMarkerAlt className="text-red-500 mt-1 flex-shrink-0" />
              <span>{companyData.address}</span>
            </div>
          </div>
        </div>

        {/* Share Section: Text and horizontal icons */}
        <div className="flex items-center gap-4 mb-8 text-gray-600">
          <span className="font-semibold text-sm tracking-wide">SHARE:</span>
          <div className="flex items-center gap-6">
            {companyData.socialMediaLinks.share.map((item, index) => {
              const Icon = item.icon;
              return (
                <a key={index} href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#26bdde]">
                  <Icon className="text-lg" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Details Grid: 3 columns, colored icons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-6">
          {companyData.socialMediaLinks.details.map((item, index) => {
            const Icon = item.icon;
            // Determine icon color based on social platform
            let iconColor = 'text-gray-500';
            if (Icon === FaFacebookF) iconColor = 'text-[#3b5998]';
            if (Icon === FaTwitter) iconColor = 'text-[#1da1f2]';
            if (Icon === FaLinkedinIn) iconColor = 'text-[#0077b5]';
            if (Icon === FaGooglePlusG) iconColor = 'text-[#db4437]';
            if (Icon === FaPinterestP) iconColor = 'text-[#bd081c]';
            if (Icon === FaLink) iconColor = 'text-[#26bdde]'; // Match the theme color

            return (
              <div key={index} className="flex items-center gap-3">
                <Icon className={`text-xl ${iconColor}`} />
                <a 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-gray-700 hover:text-[#26bdde] text-sm break-all"
                >
                  {item.text}
                </a>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default HiringCard;