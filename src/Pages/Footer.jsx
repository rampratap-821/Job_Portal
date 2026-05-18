import React from 'react';
import { Mail, MapPin, Phone, Clock, ChevronUp, ArrowRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Social Icons using inline SVG
  const SocialIcon = ({ path, colorClass }) => (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      className={`${colorClass} cursor-pointer hover:scale-110 transition-transform`}
    >
      <path d={path} />
    </svg>
  );

  const icons = {
    facebook: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
    twitter: "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z",
    linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z"
  };

  const links = ["Browse Candidates", "Employer Dashboard", "Add Job", "Job Page", "Job Packages", "Work Process"];

  return (
    <footer 
      className="w-full text-gray-200 pt-16 pb-8 px-6 font-sans relative bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: `url('https://t3.ftcdn.net/jpg/06/89/16/92/240_F_689169257_4HFTngL6bsXX0ei5KszDcYJcigMoukLV.jpg')`,
      }}
    >
      {/* Dark Overlay for readability */}
      <div className="absolute inset-0 bg-black/70"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <span className="bg-blue-500 p-2 rounded text-white text-sm">Y</span>
              En<span className="text-blue-500">Taro</span>
            </h2>
            <p className="text-sm leading-relaxed text-gray-200">
              Donec id elit non mi porta graat eget metus. Akshay id elit non Vestibulum id ligula.
            </p>
            <a href="#" className="text-blue-400 flex items-center gap-2 text-sm hover:underline font-medium">
              Read Article <ArrowRight size={16} />
            </a>
            
            {/* Social Icons */}
            <div className="flex gap-4">
              <SocialIcon path={icons.facebook} colorClass="text-blue-400" />
              <SocialIcon path={icons.twitter} colorClass="text-blue-300" />
              <SocialIcon path={icons.linkedin} colorClass="text-blue-500" />
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h3 className="text-white font-semibold mb-6 border-b-2 border-blue-500 inline-block pb-1 uppercase tracking-wider text-sm">
              For Employers
            </h3>
            <ul className="space-y-3 text-sm text-gray-200">
              {links.map(l => (
                <li key={l} className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer group">
                  {l}
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h3 className="text-white font-semibold mb-6 border-b-2 border-blue-500 inline-block pb-1 uppercase tracking-wider text-sm">
              For CANDIDATE
            </h3>
            <ul className="space-y-3 text-sm text-gray-200">
              {links.map(l => (
                <li key={l} className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer group">
                  {l}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold mb-2 border-b-2 border-blue-500 inline-block pb-1 uppercase tracking-wider text-sm">
              Contact Us
            </h3>
            <div className="flex items-start gap-3 text-sm text-gray-200 mt-4">
              <MapPin size={18} className="text-blue-400 shrink-0" />
              <p>7007 Riverside Dr Redding, CA 96001 USA</p>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-200">
              <Phone size={18} className="text-blue-400 shrink-0" />
              <p>+49 1234 5678 9</p>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-200">
              <Mail size={18} className="text-blue-400 shrink-0" />
              <p>example@gmail.com</p>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-200">
              <Clock size={18} className="text-blue-400 shrink-0" />
              <p>Mon-Sat: 8:00am - 7:00pm</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] uppercase tracking-widest text-gray-300">
          <p>© Copyright {currentYear} by <span className="text-blue-400 font-bold">Entaro</span>. All Rights Reserved.</p>
          
          {/* Scroll Up Button */}
          <div className="bg-white/10 p-2 rounded hover:bg-blue-500 transition-colors cursor-pointer group backdrop-blur-sm">
            <ChevronUp size={20} className="text-blue-400 group-hover:text-white" />
          </div>

          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <span className="text-gray-500">|</span>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span className="text-gray-500">|</span>
            <a href="#" className="hover:text-white transition-colors">Contact Us</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;