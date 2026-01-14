import React, { useState } from 'react';
import { Menu, X, Search, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-900 text-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-4">
            <span className="text-2xl font-bold">CITY UNIVERSITY</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <NavLink text="About" />
            <NavLink text="Academics" />
            <NavLink text="Admissions" />
            <NavLink text="Research" />
            <NavLink text="Campus Life" />
            <button className="p-2 hover:bg-blue-800 rounded-full">
              <Search size={20} />
            </button>
          </div>

          <button 
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-800">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <MobileNavLink text="About" />
            <MobileNavLink text="Academics" />
            <MobileNavLink text="Admissions" />
            <MobileNavLink text="Research" />
            <MobileNavLink text="Campus Life" />
          </div>
        </div>
      )}
    </nav>
  );
};

const NavLink = ({ text }: { text: string }) => (
  <div className="relative group">
    <button className="flex items-center space-x-1 hover:text-blue-200">
      <span>{text}</span>
      <ChevronDown size={16} />
    </button>
  </div>
);

const MobileNavLink = ({ text }: { text: string }) => (
  <a href="#" className="block px-3 py-2 text-base font-medium hover:bg-blue-700 rounded">
    {text}
  </a>
);

export default Navbar;