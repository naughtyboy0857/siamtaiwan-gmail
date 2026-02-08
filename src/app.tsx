import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Twitter,
  ChevronRight,
  Star,
  CheckCircle,
  Briefcase,
  Award,
  Wallet,
  ArrowRight,
  TrendingUp,
  Globe,
  GraduationCap,
  MessageCircle,
} from 'lucide-react';

// ==========================================
// 🔧 網站內容設定區 (在此處修改所有文字與圖片)
// 🔴 請修改引號 " " 內的文字即可，不要刪除引號
// ==========================================

const siteConfig = {
  name: 'SiamTaiwan Agency',

  // 🔴 聯絡資訊
  contact: {
    email: 'siamtaiwan.team@gmail.com',
    lineId: '@siamtaiwan',
    lineLink: 'https://lin.ee/YkoqEZ2',
  },

  // 🔴 社群連結
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61587361590704',
    instagram:
      'https://www.instagram.com/siamtaiwan.agency?igsh=MTZ1cTYydm51bGhm&utm_source=q',
    twitter: 'https://x.com/SiamTaiwan',
    line: 'https://lin.ee/YkoqEZ2',
  },

  // 🔴 首頁看板
  hero: {
    badge: '🌏 Your Gateway to Top Taiwan Universities',
    title: 'Breaking Barriers with \nLocal Expertise',
    highlight: 'Study in Taiwan Made Easy',
    description:
      'We are more than just agents; we are your strategic partners. Combining local Taiwanese connections with international alumni experience to guide you through admission, scholarships, and life in Taiwan.',
    // 🔴 圖片已修改：請將您的首頁背景圖放入專案資料夾，命名為 hero_bg.jpg
    bgImage: 'https://i.postimg.cc/SxmYHcTh/hero-bg.png',
    btnPrimary: 'Explore Services',
    btnSecondary: 'Free Assessment',
  },

  // 🔴 關於我們
  about: {
    // 🔴 圖片已修改：請將您的圖片檔案放入專案資料夾，並確認路徑正確
    image: 'https://i.postimg.cc/7Lfhy9Sc/IMG-7716-2.jpg',
    title: 'About Us',
    subtitle: 'Why Choose Our Team?',
    description:
      'We break the boundaries of single-nationality services. We are a professional study abroad consulting team serving students globally.',
    features: [
      {
        title: 'Native Taiwanese Leader',
        desc: 'I am Taiwanese and deeply familiar with the local education system. I use my native language advantage to communicate directly with university admissions.',
      },
      {
        title: 'Alumni Experience',
        desc: 'Our team includes international alumni who have successfully studied in Taiwan. We know exactly what pain points foreign students face.',
      },
    ],
  },

  // 🔴 服務項目
  services: [
    {
      icon: 'Briefcase',
      title: 'University Application',
      desc: 'Analysis for top universities (NTU, NCKU, etc.). We assist in writing and translating SOPs to match professor preferences.',
      points: ['Precise Placement Analysis', 'SOP Polishing & Optimization'],
    },
    {
      icon: 'Award',
      title: 'Scholarship Strategy',
      desc: 'We guide you through complex scholarship applications (MOE/ICDF) to reduce your financial burden.',
      points: ['MOE/ICDF Guidance', 'University Scholarship Strategy'],
    },
    {
      icon: 'Globe',
      title: 'Visa & Living Support',
      desc: 'From visa application to renting an apartment. We are your local backup to ensure a smooth transition.',
      points: ['Rental Contract Review', 'ARC & Work Permit Advice'],
    },
  ],

  // 🔴 收費方案
  pricing: {
    promoTag: 'Special Promotion',
    title: 'Flexible Payment Plan',
    desc: 'We offer a 3-stage installment plan. You only pay the final success fee after receiving your admission letter.',
    stages: [
      {
        step: '1',
        title: 'Initial Fee',
        price: '3,000 TWD',
        sub: 'Analysis & Strategic Planning',
        detail: 'Background analysis & strategy.',
      },
      {
        step: '2',
        title: 'Process Fee',
        price: '4,000 TWD',
        sub: 'SOP Writing & Application',
        detail: 'Document editing & submission.',
      },
      {
        step: '3',
        title: 'Success Fee',
        price: '3,000 TWD',
        tag: 'Pay After Acceptance',
        sub: 'Success & Acceptance',
        detail: 'Paid only upon official admission.',
      },
    ],
    totalPrice: '10,000',
    originalPrice: 'Regular Price: 25,000 TWD',
    saveText: 'Save 15,000 TWD (60% OFF)',
  },

  // 🔴 競爭優勢
  advantages: [
    {
      id: '01',
      title: 'Zero Language Barrier',
      desc: 'We bridge the gap between you and the university using Mandarin, English, and Thai, preventing missed opportunities due to language misunderstandings.',
    },
    {
      id: '02',
      title: 'Local Network',
      desc: 'As locals, we handle everything from negotiating with landlords to emergency medical situations, fighting for your best interests.',
    },
    {
      id: '03',
      title: 'High Acceptance Rate',
      desc: 'No cookie-cutter applications. Every SOP is polished by professional editors to maximize your chances of admission and scholarships.',
    },
  ],

  // 🔴 成功案例/客戶評價
  // 頭像：男生統一用 Leo，女生統一用 Molly
  testimonials: [
    {
      name: 'PASS K.', // 男
      title: 'Jinwen University - Travel Management',
      content:
        'Although my background wasn’t perfect, I knew I wanted to study Travel Management. The biggest challenge was writing a convincing SOP. Siamtaiwan Agency really helped me organize my thoughts and polished my CV to highlight my strengths. Thanks to their professional editing, I not only got admitted to Jinwen University but also secured a 100% Scholarship!',
      avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Leo',
    },
    {
      name: 'FARIDA D.', // 女
      title: 'Chinese Culture Univ - Hotel Management',
      content:
        'I’ve always dreamed of studying Hotel Management but struggled with the formal application. Siamtaiwan transformed my drafts into a professional SOP that truly reflected my passion. Now, I’m officially a student at Chinese Culture University with a scholarship! Thank you for making my dream come true.',
      avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Molly',
    },
    {
      name: 'LALIDA B.', // 女
      title: 'Jinwen Univ - Int’l Business & Digital Commerce',
      content:
        'Digital Commerce is the future, and I wanted in. A 100% scholarship at Jinwen University felt out of reach, but Siamtaiwan made it happen. They polished my SOP until my motivation was undeniable, turning my story into a winning application. I couldn’t have done it without their expert editing.',
      avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Molly',
    },
    {
      name: 'LIN O.', // 女
      title: 'Soochow Univ - Business Administration',
      content:
        'Another acceptance letter! Getting into Soochow University for Business Admin with a scholarship proves that strategy matters. Siamtaiwan Agency helped me craft a versatile CV and SOP that delivered results. If you want to study at a top university, you need their expertise.',
      avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Molly',
    },
    {
      name: 'PORNTIPA P.', // 女
      title: 'Chinese Culture University - Financial Engineering',
      content:
        'Financial Engineering seemed intimidating, but Siamtaiwan Agency guided me every step of the way. They didn’t just translate; they structured my SOP to prove my potential. The result? Accepted to Chinese Culture University with a scholarship! Thank you for navigating this complex process for me.',
      avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Molly',
    },
    {
      name: 'MOKL J.', // 男
      title: 'Yuan Ze Univ - CS & Info Management',
      content:
        'Computer Science is competitive, so my CV had to be perfect. Siamtaiwan Agency knew exactly how to highlight my projects to catch the admission committee’s eye. Thanks to their expertise, I was accepted to Yuan Ze University with a scholarship! Don’t hesitate to ask them for help.',
      avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Leo',
    },
    {
      name: 'SUTPA D.', // 女
      title: 'Chinese Culture University - Masters in Semiconductor',
      content:
        'Applying for a Master’s in Semiconductor requires precision. I worried my SOP was too generic, but Siamtaiwan’s critical feedback sharpened my goals. Thanks to their expert editing, I’m now a Master’s student at Chinese Culture University with a scholarship.',
      avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Molly',
    },
    {
      name: 'UDOMSAK C.', // 男
      title: 'Yuan Ze University - Business Administration',
      content:
        'Dreaming of a Business degree is one thing; getting in is another. Siamtaiwan polished my CV and SOP, making my application truly stand out. I’m thrilled to announce I’ve been accepted to Yuan Ze University with a scholarship! Hard work pays off, but the right guidance makes it happen faster.',
      avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Leo',
    },
  ],
};

// ==========================================
// ⚠️ 以下是程式邏輯區，建議非工程師勿動
// ==========================================

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // --- 插入開始 ---
  // 1. 表單狀態管理
  const [formData, setFormData] = useState({
    name: '',
    nationality: '',
    email: '',
    service: 'University/Grad School Application',
    message: '',
  });

  // 2. 處理輸入變更
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  // 3. 處理送出 (喚起 Email)
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `[Inquiry] ${formData.service} - ${formData.name}`;
    const body = `Name: ${formData.name}%0D%0A
Nationality: ${formData.nationality}%0D%0A
Email: ${formData.email}%0D%0A
Service of Interest: ${formData.service}%0D%0A
Message:%0D%0A${formData.message}`;

    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  };
  // --- 插入結束 ---

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Navigation Links (English)
  const navLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Why Us', href: '#advantages' },
    { name: 'Stories', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  // Helper to render icons based on string name
  const renderIcon = (iconName, size = 28, className = '') => {
    switch (iconName) {
      case 'Briefcase':
        return <Briefcase size={size} className={className} />;
      case 'Award':
        return <Award size={size} className={className} />;
      case 'Globe':
        return <Globe size={size} className={className} />;
      default:
        return <BookOpen size={size} className={className} />;
    }
  };

  return (
    <div className="font-sans text-slate-800 bg-slate-50 min-h-screen">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">
                ST
              </div>
              <span
                className={`font-bold text-2xl tracking-tight ${
                  scrolled ? 'text-slate-800' : 'text-slate-800 lg:text-white'
                } drop-shadow-sm`}
              >
                {siteConfig.name}
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`font-medium hover:text-orange-500 transition-colors ${
                    scrolled
                      ? 'text-slate-600'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full font-medium transition-transform transform hover:scale-105 shadow-md flex items-center"
              >
                Book Consultation
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className={`p-2 ${scrolled ? 'text-slate-800' : 'text-white'}`}
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-xl absolute top-full left-0 w-full border-t border-gray-100">
            <div className="flex flex-col px-4 py-4 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-600 font-medium hover:text-orange-500 block py-2 border-b border-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="bg-orange-500 text-white py-3 rounded-lg font-bold w-full shadow-md text-center block"
                onClick={() => setIsMenuOpen(false)}
              >
                Book Consultation
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img
            src={siteConfig.hero.bgImage}
            alt="Hero Background"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none'; // Hide broken image
              // We don't wipe parent here to keep the overlay visible, but we can set a fallback background on parent if needed.
              // The parent 'bg-slate-900' handles the fallback color.
            }}
          />
          {/* Overlay - ensuring text readability even if image fails (due to dark bg) or loads */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/50"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
          <div className="inline-block px-4 py-1 mb-4 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium tracking-wide animate-fade-in-up">
            {siteConfig.hero.badge}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg whitespace-pre-line">
            {siteConfig.hero.title}
            <br />
            <span className="text-orange-500">{siteConfig.hero.highlight}</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
            {siteConfig.hero.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#services"
              className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-orange-500/30 transition-all transform hover:-translate-y-1 flex items-center justify-center"
            >
              {siteConfig.hero.btnPrimary}{' '}
              <ChevronRight size={20} className="ml-1" />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full font-bold text-lg transition-all flex items-center justify-center"
            >
              {siteConfig.hero.btnSecondary}
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/70">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-orange-100 rounded-full -z-10"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-100 rounded-full -z-10"></div>
              {/* Image Container with Fallback/Placeholder Logic for Preview */}
              <div className="rounded-2xl shadow-xl w-full h-[500px] overflow-hidden bg-slate-100 flex items-center justify-center border border-slate-200">
                <img
                  src={siteConfig.about.image}
                  alt="Team"
                  className="w-full h-full object-contain p-4"
                  onError={(e) => {
                    e.target.style.display = 'none'; // Hide broken image
                    e.target.parentNode.innerHTML = `
                          <div class="text-center p-6">
                            <p class="text-slate-400 font-bold mb-2">Image Placeholder</p>
                            <p class="text-slate-500 text-sm">請將圖片 ${siteConfig.about.image} 放入您的專案資料夾中</p>
                            <p class="text-slate-400 text-xs mt-2">(Please place your image file in the project folder)</p>
                          </div>
                        `;
                  }}
                />
              </div>

              <div className="absolute bottom-8 left-8 bg-white p-6 rounded-lg shadow-lg max-w-xs hidden md:block border-l-4 border-orange-500">
                <p className="text-slate-800 font-bold text-lg">
                  Hybrid Team Advantage
                </p>
                <p className="text-slate-500 text-sm">
                  Taiwanese Consultants + International Alumni.
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-orange-500 font-bold tracking-wide uppercase mb-2">
                {siteConfig.about.title}
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                {siteConfig.about.subtitle}
              </h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {siteConfig.about.description}
              </p>

              <div className="space-y-6">
                {siteConfig.about.features.map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <div
                      className={`p-3 rounded-lg mr-4 flex-shrink-0 ${
                        index === 0
                          ? 'bg-orange-100 text-orange-600'
                          : 'bg-blue-100 text-blue-600'
                      }`}
                    >
                      {index === 0 ? (
                        <MapPin size={24} />
                      ) : (
                        <GraduationCap size={24} />
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-lg">
                        {feature.title}
                      </h4>
                      <p className="text-slate-600 mt-1">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-orange-500 font-bold tracking-wide uppercase mb-2">
            Our Services
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-800">
            One-Stop Study in Taiwan Solution
          </h3>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Regardless of where you are from, we use our Mandarin advantage to
            pave your way to top Taiwan universities.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteConfig.services.map((service, index) => {
            const colors = ['orange', 'blue', 'green'];
            const color = colors[index % colors.length];
            const borderClass =
              index === 0
                ? 'border-orange-500'
                : index === 1
                ? 'border-blue-500'
                : 'border-green-500';
            const bgClass =
              index === 0
                ? 'bg-orange-100 text-orange-600'
                : index === 1
                ? 'bg-blue-100 text-blue-600'
                : 'bg-green-100 text-green-600';

            return (
              <div
                key={index}
                className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group border-t-4 ${borderClass}`}
              >
                <div className="p-8">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center mb-6 ${bgClass}`}
                  >
                    {renderIcon(service.icon)}
                  </div>
                  <h4 className="text-xl font-bold text-slate-800 mb-3">
                    {service.title}
                  </h4>
                  <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                    {service.desc}
                  </p>
                  <ul className="space-y-2 mb-8">
                    {service.points.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-center text-sm text-slate-500"
                      >
                        <CheckCircle
                          size={16}
                          className="text-green-500 mr-2"
                        />{' '}
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-50"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block bg-orange-100 text-orange-600 font-bold px-4 py-1 rounded-full text-sm mb-4 animate-pulse">
              {siteConfig.pricing.promoTag}
            </div>
            <h2 className="text-orange-500 font-bold tracking-wide uppercase mb-2">
              Pricing
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-800">
              {siteConfig.pricing.title}
            </h3>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
              {siteConfig.pricing.desc}
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 items-stretch justify-center">
            {/* Pricing Flow */}
            <div className="flex-1 space-y-4">
              {siteConfig.pricing.stages.map((stage, index) => {
                const isLast = index === siteConfig.pricing.stages.length - 1;
                const borderColor = isLast
                  ? 'border-orange-200'
                  : 'border-slate-100';
                const barColor =
                  index === 0
                    ? 'bg-slate-400 group-hover:bg-orange-500'
                    : index === 1
                    ? 'bg-blue-500'
                    : 'bg-gradient-to-b from-orange-400 to-red-500';
                const circleColor =
                  index === 0
                    ? 'bg-slate-100 text-slate-600 group-hover:bg-orange-100 group-hover:text-orange-600'
                    : index === 1
                    ? 'bg-blue-100 text-blue-600'
                    : 'bg-orange-100 text-orange-600';

                return (
                  <React.Fragment key={index}>
                    <div
                      className={`bg-white border-2 ${borderColor} rounded-2xl p-6 flex items-center shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group ${
                        isLast
                          ? 'shadow-md hover:shadow-xl transform hover:-translate-y-1'
                          : ''
                      }`}
                    >
                      <div
                        className={`absolute left-0 top-0 bottom-0 w-2 ${barColor} transition-colors`}
                      ></div>
                      <div
                        className={`h-12 w-12 rounded-full flex items-center justify-center font-bold text-lg mr-6 transition-colors ${circleColor}`}
                      >
                        {stage.step}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <div className="flex items-center">
                            <h4 className="font-bold text-xl text-slate-800 mr-2">
                              {stage.title}
                            </h4>
                            {stage.tag && (
                              <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-bold">
                                {stage.tag}
                              </span>
                            )}
                          </div>
                          <span
                            className={`font-bold text-xl ${
                              isLast ? 'text-orange-600' : 'text-slate-800'
                            }`}
                          >
                            {stage.price}
                          </span>
                        </div>
                        <p
                          className={`${
                            index === 1
                              ? 'text-blue-600'
                              : index === 2
                              ? 'text-orange-600'
                              : 'text-slate-500'
                          } text-sm font-medium uppercase tracking-wider mb-2`}
                        >
                          {stage.sub}
                        </p>
                        <p className="text-slate-600 text-sm">{stage.detail}</p>
                      </div>
                    </div>
                    {!isLast && (
                      <div className="flex justify-center lg:justify-start lg:pl-8">
                        <ArrowRight className="text-slate-300 rotate-90 lg:rotate-0" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Total Summary Card */}
            <div className="lg:w-1/3 flex flex-col">
              <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-2xl h-full flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>

                <div>
                  <div className="flex items-center space-x-2 text-orange-400 mb-2">
                    <Wallet size={20} />
                    <span className="font-bold tracking-wider uppercase text-sm">
                      Total Package Cost
                    </span>
                  </div>

                  <div className="mb-6">
                    <p className="text-slate-400 text-sm line-through mb-1">
                      {siteConfig.pricing.originalPrice}
                    </p>
                    <div className="flex items-baseline">
                      <span className="text-5xl font-extrabold text-white">
                        {siteConfig.pricing.totalPrice}
                      </span>
                      <span className="text-xl text-slate-400 ml-2">TWD</span>
                    </div>
                    <p className="text-green-400 text-sm mt-2 flex items-center">
                      <TrendingUp size={14} className="mr-1" />
                      {siteConfig.pricing.saveText}
                    </p>
                  </div>

                  <hr className="border-slate-700 my-6" />

                  <ul className="space-y-4 mb-8">
                    <li className="flex items-start">
                      <CheckCircle
                        className="text-orange-500 mt-1 mr-3 flex-shrink-0"
                        size={18}
                      />
                      <span className="text-slate-300 text-sm">
                        Flexible 3-stage payment plan
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle
                        className="text-orange-500 mt-1 mr-3 flex-shrink-0"
                        size={18}
                      />
                      <span className="text-slate-300 text-sm">
                        Transparent pricing, no hidden fees
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle
                        className="text-orange-500 mt-1 mr-3 flex-shrink-0"
                        size={18}
                      />
                      <span className="text-slate-300 text-sm">
                        1-on-1 LINE/Email consultation
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle
                        className="text-orange-500 mt-1 mr-3 flex-shrink-0"
                        size={18}
                      />
                      <span className="text-slate-300 text-sm">
                        Final payment only upon acceptance
                      </span>
                    </li>
                  </ul>
                </div>

                <a
                  href="#contact"
                  className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl text-center transition-all transform hover:-translate-y-1 shadow-lg shadow-orange-500/30"
                >
                  Book Your Slot Now
                </a>
                <p className="text-center text-slate-500 text-xs mt-4">
                  Limited slots available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us (Advantages) */}
      <section
        id="advantages"
        className="py-20 relative bg-slate-900 text-white overflow-hidden"
      >
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-orange-500 font-bold tracking-wide uppercase mb-2">
              Why Choose Us
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white">
              Why {siteConfig.name}?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteConfig.advantages.map((adv, index) => (
              <div
                key={index}
                className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:border-orange-500 transition-colors"
              >
                <div className="text-orange-500 text-5xl font-bold mb-4">
                  {adv.id}
                </div>
                <h4 className="text-xl font-bold mb-2">{adv.title}</h4>
                <p className="text-slate-400">{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories (Testimonials) */}
      <section id="testimonials" className="py-20 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-orange-500 font-bold tracking-wide uppercase mb-2">
              Success Stories
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-800">
              Helping Students Enter Dream Schools
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {siteConfig.testimonials.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col h-full hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden mr-3 flex-shrink-0 border-2 border-white shadow-sm">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800 text-sm">
                      {item.name}
                    </h5>
                    <p className="text-xs text-orange-500 font-medium">
                      {item.title}
                    </p>
                  </div>
                </div>

                <div className="flex text-yellow-400 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} fill="currentColor" size={14} />
                  ))}
                </div>

                <p className="text-slate-600 text-sm italic leading-relaxed flex-grow">
                  "{item.content}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-orange-500 font-bold tracking-wide uppercase mb-2">
                Contact Us
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                Free Assessment
              </h3>
              <p className="text-slate-600 mb-8">
                Not sure which university to apply for? Want to know about
                scholarship eligibility? Fill out the form, and we will contact
                you within 24 hours (Mandarin/English/Thai support).
              </p>

              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mr-4">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800">Email</h5>
                    <p className="text-slate-600">{siteConfig.contact.email}</p>
                  </div>
                </div>

                {/* 新增 LINE 顯示區塊 */}
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mr-4">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800">LINE Official</h5>
                    <a
                      href={siteConfig.contact.lineLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 hover:text-green-600 transition-colors font-medium"
                    >
                      {siteConfig.contact.lineId}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex space-x-4">
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-orange-500 hover:text-white transition-colors"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-pink-600 hover:text-white transition-colors"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href={siteConfig.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-sky-500 hover:text-white transition-colors"
                >
                  <Twitter size={20} />
                </a>
                <a
                  href={siteConfig.social.line}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-green-500 hover:text-white transition-colors"
                >
                  {/* 使用 MessageCircle 作為 LINE 的圖示 */}
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl shadow-lg">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                      placeholder="Your Name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Nationality
                    </label>
                    <input
                      type="text"
                      name="nationality"
                      value={formData.nationality}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                      placeholder="Your Nationality"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                    placeholder="email@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Service of Interest
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all bg-white"
                  >
                    <option>University/Grad School Application</option>
                    <option>Scholarship Inquiry</option>
                    <option>Visa & Living Support</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                    placeholder="Please describe your background and needs..."
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg shadow-md transition-all transform hover:-translate-y-1"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded flex items-center justify-center text-white font-bold text-sm">
                  ST
                </div>
                <span className="font-bold text-xl text-white">
                  {siteConfig.name}
                </span>
              </div>
              <p className="max-w-xs text-sm">
                Bridging global students with Taiwan's top universities.
                Breaking language barriers with local expertise.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#about"
                    className="hover:text-orange-500 transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="#testimonials"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Success Stories
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Follow Us</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Twitter (X)
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.social.line}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Line Official
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
            <p>&copy; 2026 {siteConfig.name}. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
