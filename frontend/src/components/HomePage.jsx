import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Zap, Hand, Shield, Wrench, Award, Clock, ShieldCheck, ArrowRight, Star, MapPin, Phone } from 'lucide-react';
import { companyInfo, services, features, testimonials } from '../mock';

const iconMap = {
  Zap,
  Hand,
  Shield,
  Wrench,
  Award,
  Clock,
  ShieldCheck
};

export const HomePage = ({ onNavigate }) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-50 to-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Türkiye'nin
              <span className="bg-gradient-to-r from-slate-700 to-slate-500 bg-clip-text text-transparent"> Kepenk </span>
              Çözümleri
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Otomatik, manuel ve güvenlik kepenklerinde uzman ekibimizle Niğde'den tüm Türkiye'ye hızlı ve güvenilir hizmet sunuyoruz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => onNavigate('/contact')}
                size="lg"
                className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 text-lg rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-slate-300"
              >
                Ücretsiz Teklif Al
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                onClick={() => onNavigate('/services')}
                variant="outline"
                size="lg"
                className="border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-4 text-lg rounded-xl transition-all duration-300"
              >
                Hizmetlerimizi İncele
              </Button>
            </div>
            <div className="mt-12 flex items-center justify-center space-x-8 text-sm text-gray-600">
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                {companyInfo.workingHours}
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                {companyInfo.serviceArea}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Hizmetlerimiz
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              İhtiyacınıza uygun kepenk çözümleri ile güvenli ve konforlu alanlar oluşturuyoruz
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => {
              const IconComponent = iconMap[service.icon];
              return (
                <Card key={service.id} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-gray-100">
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-50 rounded-xl flex items-center justify-center mb-4">
                      <IconComponent className="w-8 h-8 text-slate-700" />
                    </div>
                    <CardTitle className="text-xl text-slate-900">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-center justify-center">
                          <ShieldCheck className="w-4 h-4 mr-2 text-green-600" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Neden Nigtel?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Yılların tecrübesi ve müşteri memnuniyeti odaklı hizmet anlayışımızla yanınızdayız
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => {
              const IconComponent = iconMap[feature.icon];
              return (
                <div key={feature.id} className="text-center group">
                  <div className="mx-auto w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-6 group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                    <IconComponent className="w-10 h-10 text-slate-700" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Müşteri Yorumları
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Memnun müşterilerimizin deneyimlerini okuyun
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.slice(0, 2).map((testimonial) => (
              <Card key={testimonial.id} className="hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">"{testimonial.comment}"</p>
                  <div className="border-t pt-4">
                    <p className="font-semibold text-slate-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button
              onClick={() => onNavigate('/testimonials')}
              variant="outline"
              className="border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-3 rounded-xl transition-all duration-300"
            >
              Tüm Yorumları Gör
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-slate-800 to-slate-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Kepenk İhtiyacınız için Hemen İletişime Geçin
          </h2>
          <p className="text-xl text-slate-200 mb-8 max-w-2xl mx-auto">
            Profesyonel ekibimiz size en uygun çözümü sunmak için hazır. Ücretsiz keşif ve teklif için bizi arayın.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => window.open(`tel:${companyInfo.phone}`, '_self')}
              size="lg"
              className="bg-white text-slate-800 hover:bg-gray-100 px-8 py-4 text-lg rounded-xl transition-all duration-300 hover:shadow-lg"
            >
              <Phone className="mr-2 w-5 h-5" />
              Hemen Ara: {companyInfo.phone}
            </Button>
            <Button
              onClick={() => onNavigate('/contact')}
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-slate-800 px-8 py-4 text-lg rounded-xl transition-all duration-300"
            >
              Online Teklif Al
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};