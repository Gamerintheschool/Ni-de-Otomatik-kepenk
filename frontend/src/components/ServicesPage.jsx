import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Zap, Hand, Shield, ArrowRight, ShieldCheck, Phone } from 'lucide-react';
import { services, companyInfo } from '../mock';

const iconMap = {
  Zap,
  Hand,
  Shield
};

export const ServicesPage = ({ onNavigate }) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Kepenk Hizmetlerimiz
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              İhtiyacınıza uygun profesyonel kepenk çözümleri ile güvenli ve konforlu alanlar oluşturuyoruz. 
              Tüm Türkiye'ye hızlı kargo ve kurulum desteği sağlıyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon];
              const isEven = index % 2 === 0;
              
              return (
                <div
                  key={service.id}
                  className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
                >
                  {/* Content */}
                  <div className="flex-1 space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-slate-100 to-slate-50 rounded-xl flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-slate-700" />
                      </div>
                      <h2 className="text-3xl font-bold text-slate-900">{service.title}</h2>
                    </div>
                    
                    <p className="text-lg text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold text-slate-900">Özellikler:</h3>
                      <ul className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-gray-700">
                            <ShieldCheck className="w-5 h-5 mr-3 text-green-600 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <Button
                        onClick={() => onNavigate('/contact')}
                        className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-lg transition-all duration-200"
                      >
                        Teklif Al
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => window.open(`tel:${companyInfo.phone}`, '_self')}
                        variant="outline"
                        className="border-slate-300 text-slate-700 hover:bg-slate-50 px-6 py-3 rounded-lg transition-all duration-200"
                      >
                        <Phone className="mr-2 w-4 h-4" />
                        Hemen Ara
                      </Button>
                    </div>
                  </div>

                  {/* Image */}
                  <div className="flex-1">
                    <div className="rounded-2xl overflow-hidden shadow-lg">
                      <img 
                        src={
                          service.id === 1 
                            ? "https://customer-assets.emergentagent.com/job_otomatik-kepenk/artifacts/m7w6h7sp_14.png" // Otomatik kepenk
                            : service.id === 2 
                            ? "https://customer-assets.emergentagent.com/job_otomatik-kepenk/artifacts/w2eu4mor_13.png" // Manuel kepenk
                            : "https://customer-assets.emergentagent.com/job_otomatik-kepenk/artifacts/gl2d9f1d_9.png" // Güvenlik kepenkleri
                        }
                        alt={service.title}
                        className="w-full h-80 object-cover"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12">
              Ek Hizmetlerimiz
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="hover:shadow-lg transition-all duration-300">
                <CardHeader className="text-center">
                  <CardTitle className="text-lg">Bakım & Onarım</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-600">Mevcut kepenklerin bakım ve onarım işlemleri</p>
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-lg transition-all duration-300">
                <CardHeader className="text-center">
                  <CardTitle className="text-lg">Yedek Parça</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-600">Orijinal yedek parça tedariki</p>
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-lg transition-all duration-300">
                <CardHeader className="text-center">
                  <CardTitle className="text-lg">Keşif Hizmeti</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-600">Ücretsiz keşif ve ölçüm hizmeti</p>
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-lg transition-all duration-300">
                <CardHeader className="text-center">
                  <CardTitle className="text-lg">Garanti</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-600">Tüm işlerimizde garanti belgesi</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-slate-800 to-slate-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Hangi Kepenk Türüne İhtiyacınız Var?
          </h2>
          <p className="text-xl text-slate-200 mb-8">
            Uzman ekibimiz size en uygun çözümü önerir. Ücretsiz keşif ve detaylı teklif için iletişime geçin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => window.open(`tel:${companyInfo.phone}`, '_self')}
              size="lg"
              className="bg-white text-slate-800 hover:bg-gray-100 px-8 py-4 text-lg rounded-xl transition-all duration-300"
            >
              <Phone className="mr-2 w-5 h-5" />
              {companyInfo.phone}
            </Button>
            <Button
              onClick={() => onNavigate('/contact')}
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-slate-800 px-8 py-4 text-lg rounded-xl transition-all duration-300"
            >
              Online Teklif Formu
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};