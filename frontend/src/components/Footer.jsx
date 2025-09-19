import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';
import { companyInfo } from '../mock';

export const Footer = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_otomatik-kepenk/artifacts/79o41o19_LOGO.png" 
                alt="Nigtel Logo" 
                className="h-16 w-auto"
              />
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              {companyInfo.description}
            </p>
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <MapPin className="w-5 h-5 mr-3 text-gray-400" />
                <span>{companyInfo.address}</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="w-5 h-5 mr-3 text-gray-400" />
                <span>{companyInfo.phone}</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Clock className="w-5 h-5 mr-3 text-gray-400" />
                <span>Çalışma Saatleri: {companyInfo.workingHours}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Hızlı Erişim</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('/')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Ana Sayfa
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/services')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Hizmetler
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/testimonials')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Referanslar
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/contact')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  İletişim
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Hizmetlerimiz</h3>
            <ul className="space-y-2">
              <li className="text-gray-300">Otomatik Kepenk</li>
              <li className="text-gray-300">Manuel Kepenk</li>
              <li className="text-gray-300">Güvenlik Kepenkleri</li>
              <li className="text-gray-300">Bakım & Onarım</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 {companyInfo.name}. Tüm hakları saklıdır. | {companyInfo.serviceArea}
          </p>
        </div>
      </div>
    </footer>
  );
};