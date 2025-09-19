import React, { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X, Phone } from 'lucide-react';
import { companyInfo, navigationItems } from '../mock';

export const Header = ({ currentPage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavigation = (href) => {
    onNavigate(href);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => handleNavigation('/')}>
            <img 
              src="https://customer-assets.emergentagent.com/job_otomatik-kepenk/artifacts/79o41o19_LOGO.png" 
              alt="Nigtel Logo" 
              className="h-12 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigationItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.href)}
                className={`text-sm font-medium transition-colors hover:text-slate-600 ${
                  currentPage === item.href
                    ? 'text-slate-800 border-b-2 border-slate-800'
                    : 'text-gray-600'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Contact Button - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="text-sm text-gray-600">
              <Phone className="inline w-4 h-4 mr-1" />
              {companyInfo.phone}
            </div>
            <Button
              onClick={() => handleNavigation('/contact')}
              className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-2 rounded-lg transition-all duration-200 hover:shadow-lg"
            >
              Teklif Al
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-slate-800 transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col space-y-4">
              {navigationItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.href)}
                  className={`text-left text-sm font-medium transition-colors hover:text-slate-600 ${
                    currentPage === item.href
                      ? 'text-slate-800 font-semibold'
                      : 'text-gray-600'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <div className="pt-4 border-t border-gray-100">
                <div className="text-sm text-gray-600 mb-2">
                  <Phone className="inline w-4 h-4 mr-1" />
                  {companyInfo.phone}
                </div>
                <Button
                  onClick={() => handleNavigation('/contact')}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white px-6 py-2 rounded-lg transition-all duration-200"
                >
                  Teklif Al
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};