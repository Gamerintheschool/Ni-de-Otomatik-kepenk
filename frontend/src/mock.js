// Mock data for Nigtel Kepenk Website

export const companyInfo = {
  name: "Nigtel",
  tagline: "Profesyonel Kepenk Çözümleri",
  description: "Niğde ve çevresinde otomatik kepenk, manuel kepenk ve güvenlik kepenkleri konusunda uzman ekibimizle hizmet veriyoruz.",
  phone: "0533 721 90 20",
  address: "Niğde Ata Sanayi",
  workingHours: "09:00 - 18:00",
  serviceArea: "Niğde ve Çevresi"
};

export const services = [
  {
    id: 1,
    title: "Otomatik Kepenk",
    description: "Modern kumanda sistemleri ile uzaktan kontrol edilebilen, dayanıklı otomatik kepenk çözümleri.",
    features: [
      "Uzaktan kumanda ile kontrol",
      "Sessiz çalışma",
      "Güvenlik sensörleri",
      "Dayanıklı motor sistemi"
    ],
    icon: "Zap"
  },
  {
    id: 2,
    title: "Manuel Kepenk",
    description: "Ekonomik ve pratik çözümler sunan, uzun ömürlü manuel kepenk sistemleri.",
    features: [
      "Ekonomik çözüm",
      "Kolay kullanım",
      "Minimum bakım",
      "Dayanıklı malzeme"
    ],
    icon: "Hand"
  },
  {
    id: 3,
    title: "Güvenlik Kepenkleri",
    description: "Maksimum güvenlik için özel tasarlanmış, sağlam yapıdaki güvenlik kepenk sistemleri.",
    features: [
      "Yüksek güvenlik",
      "Hırsızlık koruması",
      "Dayanıklı çelik yapı",
      "Özel kilit sistemleri"
    ],
    icon: "Shield"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Ahmet Yılmaz",
    business: "Yılmaz Market",
    location: "Niğde Merkez",
    rating: 5,
    comment: "Otomatik kepenk montajımızı çok profesyonel bir şekilde yaptılar. Çok memnun kaldık, herkese tavsiye ederim.",
    date: "2024-01-15"
  },
  {
    id: 2,
    name: "Fatma Demir",
    business: "Demir Eczanesi",
    location: "Niğde",
    rating: 5,
    comment: "Güvenlik kepenklerini monte ettirdik. Kaliteli işçilik ve makul fiyat. Nigtel ekibine teşekkürler.",
    date: "2024-02-20"
  },
  {
    id: 3,
    name: "Mehmet Kaya",
    business: "Kaya Elektronik",
    location: "Niğde",
    rating: 5,
    comment: "Manuel kepenk ihtiyacımızı karşıladılar. Hızlı servis ve kaliteli ürünler için teşekkürler.",
    date: "2024-03-10"
  },
  {
    id: 4,
    name: "Zeynep Öz",
    business: "Öz Kuaför",
    location: "Niğde Merkez",
    rating: 5,
    comment: "Kepenk tamiri için aradığımızda çok hızlı gelip sorunu çözdüler. Güvenilir bir firma.",
    date: "2024-03-25"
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