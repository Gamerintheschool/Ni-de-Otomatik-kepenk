// Mock data for Nigtel Kepenk Website

export const companyInfo = {
  name: "Nigtel",
  tagline: "Türkiye'nin Kepenk Çözümleri",
  description: "Otomatik, manuel ve güvenlik kepenklerinde uzman ekibimizle Niğde'den tüm Türkiye'ye hızlı ve güvenilir hizmet sunuyoruz.",
  phone: "0533 721 90 20",
  address: "Niğde Ata Sanayi",
  workingHours: "09:00 - 18:00",
  serviceArea: "Tüm Türkiye"
};

export const services = [
  {
    id: 1,
    title: "Otomatik Kepenk",
    description: "Modern kumanda sistemleri ile uzaktan kontrol edilebilen, dayanıklı otomatik kepenk çözümleri. Tüm Türkiye'ye kargo ve kolay kurulum imkanı.",
    features: [
      "Uzaktan kumanda ile kontrol",
      "Tüm Türkiye'ye hızlı kargo",
      "Kolay kurulum rehberi",
      "7/24 teknik destek"
    ],
    icon: "Zap"
  },
  {
    id: 2,
    title: "Manuel Kepenk",
    description: "Ekonomik ve pratik çözümler sunan, uzun ömürlü manuel kepenk sistemleri. Türkiye genelinde hızlı teslimat ve kurulum desteği.",
    features: [
      "Ekonomik çözüm",
      "Hızlı kargo teslimat",
      "Kurulum video rehberi",
      "Uzun ömürlü garanti"
    ],
    icon: "Hand"
  },
  {
    id: 3,
    title: "Güvenlik Kepenkleri",
    description: "Maksimum güvenlik için özel tasarlanmış, sağlam yapıdaki güvenlik kepenk sistemleri. Türkiye'nin her yerine güvenli teslimat.",
    features: [
      "Yüksek güvenlik standardı",
      "Profesyonel ambalajlama",
      "Tüm Türkiye kargo ağı",
      "Uzman kurulum desteği"
    ],
    icon: "Shield"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Ahmet Yılmaz",
    location: "İstanbul",
    rating: 5,
    comment: "Otomatik kepenk siparişim kargo ile geldi. Kurulum videosu sayesinde kolayca monte ettim. Çok memnun kaldım.",
    date: "2024-05-15"
  },
  {
    id: 2,
    name: "Fatma Demir",
    location: "Ankara",
    rating: 4,
    comment: "Güvenlik kepenklerini sipariş ettim. Kaliteli malzeme ve hızlı teslimat. Kurulum için yerel usta buldum.",
    date: "2024-04-20"
  },
  {
    id: 3,
    name: "Mehmet Kaya",
    location: "İzmir",
    rating: 5,
    comment: "Manuel kepenk ihtiyacımı karşıladılar. Kargo çok hızlı geldi ve ürün tam istediğim gibiydi.",
    date: "2024-03-10"
  },
  {
    id: 4,
    name: "Zeynep Öz",
    location: "Bursa",
    rating: 4,
    comment: "Ürün kalitesi çok iyi, kargo ambalajı güvenli. Kurulum rehberi detaylı anlatılmış.",
    date: "2024-02-25"
  },
  {
    id: 5,
    name: "İbrahim Çelik",
    location: "Adana",
    rating: 5,
    comment: "2 yıldır kullanıyorum, hiç sorun yaşamadım. Türkiye'nin her yerine gönderdikleri için çok avantajlı.",
    date: "2023-12-10"
  },
  {
    id: 6,
    name: "Ayşe Kara",
    location: "Antalya",
    rating: 4,
    comment: "Fiyat performans açısından çok başarılı. Kargo ve kurulum desteği sayesinde sorunsuz monte ettik.",
    date: "2023-11-20"
  },
  {
    id: 7,
    name: "Hasan Özkan",
    location: "Trabzon",
    rating: 5,
    comment: "Uzaktan sipariş vermeye çekiniyordum ama çok profesyonel hizmet aldım. Kesinlikle tavsiye ederim.",
    date: "2023-10-05"
  },
  {
    id: 8,
    name: "Emine Şen",
    location: "Konya",
    rating: 4,
    comment: "Manuel kepenk kalitesi çok iyi. Kargo süreci hızlı ve güvenli. Video rehber çok faydalı oldu.",
    date: "2023-09-15"
  }
];

export const features = [
  {
    id: 1,
    title: "Profesyonel Montaj",
    description: "Uzman ekibimizle hızlı ve güvenilir montaj hizmeti",
    icon: "Wrench"
  },
  {
    id: 2,
    title: "Kaliteli Malzeme",
    description: "Dayanıklı ve uzun ömürlü malzemeler kullanıyoruz",
    icon: "Award"
  },
  {
    id: 3,
    title: "Hızlı Servis",
    description: "Arıza ve bakım hizmetlerinde hızlı çözüm",
    icon: "Clock"
  },
  {
    id: 4,
    title: "Garanti",
    description: "Tüm işlerimizde garanti belgesi veriyoruz",
    icon: "ShieldCheck"
  }
];

export const navigationItems = [
  { name: "Ana Sayfa", href: "/" },
  { name: "Hizmetler", href: "/services" },
  { name: "Referanslar", href: "/testimonials" },
  { name: "İletişim", href: "/contact" }
];