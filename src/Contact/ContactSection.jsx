import React from 'react';
import { 
  User, Mail, Edit3, MapPin, Phone, Printer, Globe 
} from 'lucide-react';

// Social icons ke liye hum simple SVG ya Text use kar sakte hain 
// taaki library dependency ka chakkar hi khatam ho jaye.

const ContactSection = () => {
  return (
    <div className="max-w-6xl mx-auto p-6 font-sans">
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-800 uppercase">Leave a Message</h2>
        <div className="w-8 h-[2px] bg-cyan-400 mt-1"></div>
      </div>

      <div className="flex flex-col md:flex-row shadow-2xl rounded-sm overflow-hidden">
        {/* Left Side: Form */}
        <div className="flex-1 bg-white p-8 border border-gray-100">
          <form className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="relative">
                <User className="absolute left-3 top-3 text-red-400 w-4 h-4" />
                <input type="text" placeholder="Name *" className="w-full pl-10 pr-4 py-2.5 border rounded-md focus:ring-1 focus:ring-cyan-400 outline-none" />
              </div>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-red-400 w-4 h-4" />
                <input type="email" placeholder="Email *" className="w-full pl-10 pr-4 py-2.5 border rounded-md focus:ring-1 focus:ring-cyan-400 outline-none" />
              </div>
            </div>
            <div className="relative">
              <Edit3 className="absolute left-3 top-3 text-red-400 w-4 h-4" />
              <input type="text" placeholder="Subject" className="w-full pl-10 pr-4 py-2.5 border rounded-md focus:ring-1 focus:ring-cyan-400 outline-none" />
            </div>
            <textarea rows="6" placeholder="Type Your Message" className="w-full p-4 border rounded-md focus:ring-1 focus:ring-cyan-400 outline-none resize-none"></textarea>
            <button className="bg-[#f87171] text-white px-10 py-3 rounded-md font-bold uppercase text-xs tracking-widest">Send Contact</button>
          </form>
        </div>

        {/* Right Side: Info Panel */}
        <div className="w-full md:w-80 bg-[#22d3ee] p-10 text-white">
          <h3 className="text-xl font-bold mb-1 uppercase">Contact Info</h3>
          <div className="w-10 h-[1px] bg-white opacity-50 mb-10"></div>
          
          <div className="space-y-8 text-[13px]">
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 opacity-90" />
              <p>110, B Kalani Bag Dewas<br />#455001 MP India</p>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="w-5 h-5 opacity-90" />
              <p>jobpro@example.com</p>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="w-5 h-5 opacity-90" />
              <p>+61 3 8376 6284</p>
            </div>
            <div className="flex items-center gap-4">
              <Printer className="w-5 h-5 opacity-90" />
              <p>+25 3 8376 6284</p>
            </div>
          </div>

          {/* Social Icons (Simplified to avoid import errors) */}
          <div className="flex gap-5 mt-14 font-bold text-xs">
            <span className="cursor-pointer hover:text-gray-200">FB</span>
            <span className="cursor-pointer hover:text-gray-200">TW</span>
            <span className="cursor-pointer hover:text-gray-200">PN</span>
            <span className="cursor-pointer hover:text-gray-200">IN</span>
            <Globe className="w-4 h-4 cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;