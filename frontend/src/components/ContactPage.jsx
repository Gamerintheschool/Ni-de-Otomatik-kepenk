import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Phone, MapPin, Clock, Mail, CheckCircle } from 'lucide-react';
import { companyInfo, services } from '../mock';

export const ContactPage = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    serviceType: '',
    dimensions: '',
    message: '',
    email: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      console.log('Form submitted:', formData);
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center py-20">
        <div className="max-w-md mx-auto px-4">
          <Card className="text-center shadow-xl">
            <CardContent className="p-8">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Talebiniz Alındı!</h2>
              <p className="text-gray-600 mb-6">
                Teklif talebiniz başarıyla gönderildi. En kısa sürede sizinle iletişime geçeceğiz.
              </p>
              <div className="space-y-3">
                <Button
                  onClick={() => window.open(`tel:${companyInfo.phone}`, '_self')}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white"
                >
                  <Phone className="mr-2 w-4 h-4" />
                  Hemen Ara: {companyInfo.phone}
                </Button>
                <Button
                  onClick={() => onNavigate('/')}
                  variant="outline"
                  className="w-full"
                >
                  Ana Sayfaya Dön
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              İletişim & Teklif
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kepenk ihtiyacınız için bizimle iletişime geçin. Ücretsiz keşif ve detaylı teklif için formu doldurun 
              veya doğrudan arayın.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-900">Teklif Formu</CardTitle>
                  <p className="text-gray-600">
                    Detaylı teklif alabilmek için aşağıdaki formu doldurun. En kısa sürede size geri dönüş yapacağız.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Ad Soyad *</Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder="Adınız ve soyadınız"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Telefon *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="0533 xxx xx xx"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          required
                          className="mt-1"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">E-posta</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="ornek@email.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="address">Adres *</Label>
                      <Input
                        id="address"
                        type="text"
                        placeholder="Kepenk montaj adresi"
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="serviceType">Kepenk Türü *</Label>
                        <Select onValueChange={(value) => handleInputChange('serviceType', value)}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Kepenk türü seçin" />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map((service) => (
                              <SelectItem key={service.id} value={service.title}>
                                {service.title}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="dimensions">Ölçüler</Label>
                        <Input
                          id="dimensions"
                          type="text"
                          placeholder="Genişlik x Yükseklik (cm)"
                          value={formData.dimensions}
                          onChange={(e) => handleInputChange('dimensions', e.target.value)}
                          className="mt-1"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="message">Ek Bilgiler</Label>
                      <Textarea
                        id="message"
                        placeholder="Kepenk ihtiyacınız hakkında detaylar, özel istekleriniz..."
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        rows={4}
                        className="mt-1"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-slate-800 hover:bg-slate-700 text-white py-3 text-lg transition-all duration-300"
                    >
                      {isSubmitting ? 'Gönderiliyor...' : 'Teklif Talebimi Gönder'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-slate-900">İletişim Bilgileri</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <Phone className="w-6 h-6 text-slate-600 mt-1" />
                    <div>
                      <h3 className="font-semibold text-slate-900">Telefon</h3>
                      <p className="text-gray-600">{companyInfo.phone}</p>
                      <Button
                        onClick={() => window.open(`tel:${companyInfo.phone}`, '_self')}
                        variant="outline"
                        size="sm"
                        className="mt-2"
                      >
                        Hemen Ara
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-slate-600 mt-1" />
                    <div>
                      <h3 className="font-semibold text-slate-900">Adres</h3>
                      <p className="text-gray-600">{companyInfo.address}</p>
                      <p className="text-sm text-gray-500 mt-1">Hizmet Alanı: {companyInfo.serviceArea}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Clock className="w-6 h-6 text-slate-600 mt-1" />
                    <div>
                      <h3 className="font-semibold text-slate-900">Çalışma Saatleri</h3>
                      <p className="text-gray-600">{companyInfo.workingHours}</p>
                      <p className="text-sm text-gray-500 mt-1">Pazartesi - Cumartesi</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-slate-900">Hızlı İletişim</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Button
                      onClick={() => window.open(`tel:${companyInfo.phone}`, '_self')}
                      className="w-full bg-slate-800 hover:bg-slate-700 text-white py-3 text-lg"
                    >
                      <Phone className="mr-2 w-5 h-5" />
                      Direkt Ara: {companyInfo.phone}
                    </Button>
                    
                    <Button
                      onClick={() => window.open(`https://wa.me/90${companyInfo.phone.replace(/\s/g, '').slice(1)}`, '_blank')}
                      variant="outline"
                      className="w-full border-green-500 text-green-600 hover:bg-green-50 py-3 text-lg"
                    >
                      <Mail className="mr-2 w-5 h-5" />
                      WhatsApp ile Yaz
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-slate-50 to-white shadow-lg">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-slate-900 mb-4">Neden Nigtel?</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>✓ Ücretsiz keşif ve ölçüm</li>
                    <li>✓ Profesyonel montaj ekibi</li>
                    <li>✓ Kaliteli malzeme garantisi</li>
                    <li>✓ Hızlı ve güvenilir hizmet</li>
                    <li>✓ Niğde ve çevresinde yerel hizmet</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};