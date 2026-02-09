import React from 'react';
import { Button } from 'primereact/button';

const Header = ({ onHomeClick }) => {
  return (
    <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Branding */}
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={onHomeClick}
        >
          <div className="bg-gradient-to-tr from-blue-700 to-indigo-600 text-white rounded-lg p-2 shadow-lg group-hover:shadow-blue-200 transition-all duration-300">
             <i className="pi pi-book text-xl"></i>
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-bold text-gray-800 tracking-tight group-hover:text-blue-700 transition-colors">
              தமிழால் இணைவோம்
            </h1>
            <span className="text-xs text-gray-500 font-medium tracking-wide">
              Official Educational Portal
            </span>
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Button 
            className="p-button-text hover:bg-transparent text-gray-600 hover:text-blue-600 font-medium transition-colors p-0 focus:shadow-none" 
            onClick={onHomeClick}
          >
            <span className="flex items-center gap-2 text-base">
              <i className="pi pi-home text-lg"></i>
              <span>முகப்பு</span>
            </span>
          </Button>

          <Button 
            className="p-button-text hover:bg-transparent text-gray-600 hover:text-blue-600 font-medium transition-colors p-0 focus:shadow-none" 
          >
             <span className="flex items-center gap-2 text-base">
              <i className="pi pi-envelope text-lg"></i>
              <span>தொடர்புக்கு</span>
            </span>
          </Button>

          <div className="h-6 w-px bg-gray-200 mx-2"></div>

          <Button 
            className="p-button-outlined border-blue-100 bg-blue-50 text-blue-700 hover:bg-blue-100 hover:border-blue-200 px-6 py-2 rounded-full transition-all focus:shadow-none"
          >
            <span className="flex items-center gap-2 font-semibold">
              <i className="pi pi-sign-in"></i>
              <span>உள்நுழைய</span>
            </span>
          </Button>
        </nav>

        {/* Mobile Menu Icon (Placeholder) */}
        <div className="md:hidden">
            <Button icon="pi pi-bars" className="p-button-text p-button-rounded text-gray-700" />
        </div>
      </div>
    </header>
  );
};

export default Header;
