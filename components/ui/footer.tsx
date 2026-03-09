import React from "react";
import { MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-white py-20 px-15 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">

        {/* Left Side - Brand & Copyright */}
        <div className="flex flex-col">
          {/* Logo icon representation */}
          <div className="flex items-center gap-1 mb-4 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-[1px] bg-gray-200 -ml-8" />
            <div className="w-6 h-6 border-[1.5px] border-gray-400 rotate-45" />
            <div className="w-6 h-6 border-[1.5px] border-gray-200 rotate-45 -ml-3" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-24 h-[1px] bg-gray-200 -mr-26" />
          </div>

          <h2 className="text-3xl tracking-[0.3em] text-[#504a4a] mb-2 font-medium">
            WANDERLAND
          </h2>

          <p className="text-[#504a4a] text-sm tracking-widest uppercase">
            &copy; 2026 | PRIVACY POLICY
          </p>
        </div>

        {/* Right Side - Contact Info */}
        <div className="flex flex-col gap-4 text-[#504a4a] text-sm tracking-wider">
          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4" />
            <p className="uppercase">USA, LOS ANGELES, 901 East E Street, Wilmington, CA 90744</p>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4" />
            <p>(800) 2589 6789</p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;