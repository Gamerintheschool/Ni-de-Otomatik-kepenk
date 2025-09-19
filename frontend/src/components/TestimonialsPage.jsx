import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Star, ArrowRight, Phone } from 'lucide-react';
import { testimonials, companyInfo } from '../mock';

export const TestimonialsPage = ({ onNavigate }) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Müşteri Referansları
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Memnun müşterilerimizin deneyimlerini okuyun. Kaliteli hizmet ve müşteri memnuniyeti önceliğimizdir.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="flex space-x-1 mr-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center mr-3">
                        <span className="text-slate-700 font-semibold">
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{testimonial.name}</p>
                        <p className="text-sm text-gray-500">{testimonial.location}</p>
                      </div>
                    </div>
                    <span className="ml-auto text-sm text-gray-500">
                      {new Date(testimonial.date).toLocaleDateString('tr-TR')}
                    </span>
                  </div>
                  
                  <blockquote className="text-gray-700 text-lg leading-relaxed mb-6">
                    "{testimonial.comment}"
                  </blockquote>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Projects Preview - Moved Up */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Son Projelerimizden Örnekler
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tüm Türkiye'ye gerçekleştirdiğimiz kepenk projeleri ve memnun müşterilerimiz
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                image: "https://customer-assets.emergentagent.com/job_otomatik-kepenk/artifacts/wtn55zfu_1.png",
                customer: "Ali Yılmaz", 
                location: "İstanbul", 
                comment: "Mükemmel işçilik, çok memnun kaldık!" 
              },
              { 
                image: "https://customer-assets.emergentagent.com/job_otomatik-kepenk/artifacts/0jbdy4to_2.png",
                customer: "Mehmet Şahin", 
                location: "Ankara", 
                comment: "Kaliteli malzeme ve hızlı montaj" 
              },
              { 
                image: "https://customer-assets.emergentagent.com/job_otomatik-kepenk/artifacts/cltjq3ld_3.png",
                customer: "Ayşe Demir", 
                location: "İzmir", 
                comment: "Çok güvenli hissediyoruz, teşekkürler" 
              },
              { 
                image: "https://customer-assets.emergentagent.com/job_otomatik-kepenk/artifacts/hk95kfz2_4.png",
                customer: "Fatma Kaya", 
                location: "Bursa", 
                comment: "Sorunsuz çalışıyor, harika bir hizmet" 
              },
              { 
                image: "https://customer-assets.emergentagent.com/job_otomatik-kepenk/artifacts/s8oukewp_5.png",
                customer: "Hasan Özkan", 
                location: "Adana", 
                comment: "Profesyonel ekip, zamanında teslimat" 
              },
              { 
                image: "https://customer-assets.emergentagent.com/job_otomatik-kepenk/artifacts/a2tfibuz_6.png",
                customer: "Zeynep Çelik", 
                location: "Antalya", 
                comment: "Ürün kalitesi gerçekten çok iyi" 
              },
              { 
                image: "https://customer-assets.emergentagent.com/job_otomatik-kepenk/artifacts/ltihnlkd_7.png",
                customer: "İbrahim Şen", 
                location: "Trabzon", 
                comment: "Güvenilir firma, herkese tavsiye ederim" 
              },
              { 
                image: "https://customer-assets.emergentagent.com/job_otomatik-kepenk/artifacts/lmhtpegm_8.png",
                customer: "Emine Aksoy", 
                location: "Konya", 
                comment: "Mükemmel kurulum, çok beğendik" 
              },
              { 
                image: "https://customer-assets.emergentagent.com/job_otomatik-kepenk/artifacts/083n5x6m_9.png",
                customer: "Mustafa Yıldız", 
                location: "Samsun", 
                comment: "Fiyat performans açısından çok başarılı" 
              }
            ].map((project, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-0">
                  <div className="relative">
                    <img 
                      src={project.image} 
                      alt={`${project.customer} - Kepenk projesi`}
                      className="w-full h-64 object-cover rounded-t-lg"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-10 rounded-t-lg hover:bg-opacity-5 transition-all duration-300"></div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center mr-3">
                        <span className="text-slate-700 font-semibold">
                          {project.customer.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{project.customer}</p>
                        <p className="text-sm text-gray-500">{project.location}</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm italic">"{project.comment}"</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-slate-800 to-slate-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Siz de Memnun Müşterilerimize Katılın
          </h2>
          <p className="text-xl text-slate-200 mb-8">
            Profesyonel kepenk çözümleri için bugün bizimle iletişime geçin. Ücretsiz keşif ve teklif hizmeti.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => window.open(`tel:${companyInfo.phone}`, '_self')}
              size="lg"
              className="bg-white text-slate-800 hover:bg-gray-100 px-8 py-4 text-lg rounded-xl transition-all duration-300"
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
              Teklif Formu Doldur
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Rakamlarla Nigtel
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Yılların tecrübesi ve müşteri memnuniyeti odaklı hizmet anlayışımızın sonuçları
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-slate-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="text-4xl font-bold text-slate-800 mb-2">1000+</div>
                <div className="text-gray-600">Tamamlanan Proje</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-slate-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="text-4xl font-bold text-slate-800 mb-2">81</div>
                <div className="text-gray-600">İl'e Teslimat</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-slate-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="text-4xl font-bold text-slate-800 mb-2">7+</div>
                <div className="text-gray-600">Yıllık Tecrübe</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-slate-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="text-4xl font-bold text-slate-800 mb-2">%98</div>
                <div className="text-gray-600">Müşteri Memnuniyeti</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};