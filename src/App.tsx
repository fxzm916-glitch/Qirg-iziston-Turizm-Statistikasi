/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Building2, Globe, TrendingUp, Award, ShieldCheck, Trees,
  Search, Filter, Sparkles, MapPin, Users, DollarSign,
  Layers, ChevronRight, Star, CheckCircle, ExternalLink,
  BarChart3, PieChart, Activity, Compass, ArrowUpRight, Heart, Mountain, Sun, Moon
} from 'lucide-react';

// Directional 3D tilt interactive card component
function InteractiveCard({ children, className = "", onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transformStyle, setTransformStyle] = useState("");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const dx = (x - xc) / xc;
    const dy = (y - yc) / yc;
    
    const tiltX = dy * -6;
    const tiltY = dx * 6;

    setTransformStyle(`perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-3px)` );
  };

  const handleMouseLeave = () => {
    setTransformStyle("perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)");
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ transform: transformStyle, transition: "transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)" }}
      className={className}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'infrastructure' | 'brands' | 'performance' | 'awards' | 'nature' | 'halal_eco'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProperty, setSelectedProperty] = useState<any | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Persistent image overrides stored in localStorage
  const [imageOverrides, setImageOverrides] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('kyrgyzstan_tourism_image_overrides');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeImageKey, setActiveImageKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('kyrgyzstan_tourism_image_overrides', JSON.stringify(imageOverrides));
    } catch (e) {
      console.error(e);
    }
  }, [imageOverrides]);

  const handleImageUploadTrigger = (key: string) => {
    setActiveImageKey(key);
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && activeImageKey) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        if (base64) {
          setImageOverrides(prev => ({
            ...prev,
            [activeImageKey]: base64
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const getImg = (key: string, defaultUrl: string) => {
    return imageOverrides[key] || defaultUrl;
  };

  const heroSlides = [
    {
      id: "hero_1",
      title: "QIRG'IZISTON TURIZM INTELLEKTUAL MARKAZI",
      subtitle: "Respublika turizm sanoati, mehmonxona infratuzilmasi, iqtisodiy ko'rsatkichlari va tahliliy platformasi",
      kpi1: "5.31 mln",
      kpi1Sub: "2025-yilda jami turistlar",
      kpi2: "74.4 mlrd KGS",
      kpi2Sub: "Turizm YaGQ (2025)",
      kpi3: "842+",
      kpi3Sub: "Dam olish muassasalari",
      kpi4: "585 ta",
      kpi4Sub: "Xalqaro brend xonalari",
      defaultImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "hero_2",
      title: "ISSIQKO'L VA TOG' TURIZMI SALOHIYATI",
      subtitle: "2,316 ta mehmon uylari, 5 yulduzli kurortlar va zamonaviy infratuzilma",
      kpi1: "2,013 - 2,316",
      kpi1Sub: "Issiqko'l mehmon uylari o'sishi",
      kpi2: "271,000+",
      kpi2Sub: "Tabiat bog'lari tashrif buyuruvchilari",
      kpi3: "89 ta",
      kpi3Sub: "Green Alliance ekologik obyektlar",
      kpi4: "3.8%",
      kpi4Sub: "Turizmning YaIMdagi ulushi",
      defaultImage: "https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "hero_3",
      title: "XALQARO BRENDLAR VA 5 YULDUZLI STANDARTLAR",
      subtitle: "Hyatt, Sheraton, Novotel va Ramada bilan jahon darajasidagi mehmondo'stlik",
      kpi1: "4 ta",
      kpi1Sub: "Jahon miqyosidagi mehmonxona guruhlari",
      kpi2: "545 ta",
      kpi2Sub: "Bishkek xalqaro xonalari fondi",
      kpi3: "4 yil ketma-ket",
      kpi3Sub: "Hyatt Regency - World Travel Awards g'olibi",
      kpi4: "38%",
      kpi4Sub: "Xonalar fondining so'nggi yillardagi o'sishi",
      defaultImage: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=1200&auto=format&fit=crop"
    }
  ];

  const kyrgyzstanDestinations = [
    { key: "dest_1", name: "Issiqko‘l Marvaridi", region: "Issiqko‘l viloyati", desc: "Dunodagi eng yirik tog‘ ko‘llaridan biri, 5 yulduzli sanatoriy va kurortlar maskani.", defaultImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop" },
    { key: "dest_2", name: "Tyan-Shan Tog‘lari", region: "Markaziy Tyan-Shan", desc: "Alpinizm va tog‘ turizmi uchun jahon darajasidagi cho‘qqilar va tabiati.", defaultImage: "https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?q=80&w=800&auto=format&fit=crop" },
    { key: "dest_3", name: "Karakol va O‘tov Lagerlari", region: "Issiqko‘l viloyati", desc: "An’anaviy ko‘chmanchilar madaniyati va zamonaviy glamping maskanlari.", defaultImage: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=800&auto=format&fit=crop" },
    { key: "dest_4", name: "Suvsamir Vodiyasi", region: "Chu viloyati", desc: "Betakror yaylovlar, otda sayr qilish va ekologik turizm markazi.", defaultImage: "https://images.unsplash.com/photo-1609137144813-772c672b2208?q=80&w=800&auto=format&fit=crop" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const generalStats2025 = [
    { indicator: "Jami dam olganlar", y2023: "2.8642 mln", y2024: "3.6585 mln", y2025: "5.31 mln" },
    { indicator: "Tashkillashtirilgan sektor", y2023: "1.8052 mln", y2024: "2.3809 mln", y2025: "3.57 mln" },
    { indicator: "Tashkillashtirilmagan sektor", y2023: "1.059 mln", y2024: "1.2776 mln", y2025: "1.73 mln" },
  ];

  const economicStats = [
    { indicator: "Turizmning yalpi qo‘shilgan qiymati (YaGQ)", y2023: "47.86 mlrd KGS", y2024: "58.24 mlrd KGS", y2025: "74.4 mlrd KGS" },
    { indicator: "Turizmning YaIMdagi ulushi", y2023: "3.6%", y2024: "3.8%", y2025: "3.8%" },
    { indicator: "Turizmga asosiy kapital investitsiyalari", y2023: "16.87 mlrd KGS", y2024: "23.31 mlrd KGS", y2025: "19 mlrd KGS dan ortiq" },
  ];

  const janSep2026Stats = [
    { indicator: "Turizmning yalpi qo‘shilgan qiymati", value: "62.88 mlrd KGS" },
    { indicator: "YaIMdagi ulushi", value: "3.8%" },
    { indicator: "Turizmga asosiy kapital investitsiyalari", value: "20.31 mlrd KGS" },
    { indicator: "Turistik transport xizmatlari daromadi", value: "14.82 mlrd KGS" },
    { indicator: "Turizm sohasidagi chakana savdo aylanmasi", value: "50.81 mlrd KGS" },
  ];

  const infrastructure2023_details = [
    { type: "Turizm bilan bog‘liq iqtisodiy faoliyat subyektlari", count: "129,000 ta" },
    { type: "Turistlarni qabul qilgan dam olish va turizm tashkilotlari", count: "600 ta" },
    { type: "Mehmon uylari", count: "1,500 ta" },
    { type: "Turfirmalar va turoperatorlar", count: "78 ta" },
  ];

  const infrastructure2024 = [
    { type: "Dam olish pansionatlari", count: 96 },
    { type: "Sanatoriylar", count: 9 },
    { type: "Dam olish uylari", count: 3 },
    { type: "Sanatoriy-profilaktoriylar", count: 4 },
    { type: "Turistik bazalar", count: 2 },
    { type: "Dam olish bazalari", count: 13 },
    { type: "Mehmonxonalar", count: 44 },
    { type: "Boshqa muassasalar", count: 16 },
  ];

  const infrastructure2025 = [
    { type: "Dam olish va turizm tashkilotlari", count: 842 },
    { type: "Mehmon uylari (Guest House)", count: 2316 },
    { type: "Mehmonxonalar", count: 388 },
    { type: "Kurortlar", count: 98 },
    { type: "Sanatoriylar", count: 17 },
    { type: "Sayyohlik agentliklari", count: 102 },
  ];

  const internationalHotels = [
    { name: "Hyatt Regency Bishkek", brand: "Hyatt", rooms: 146, group: "Hyatt Hotels Corporation", region: "Bishkek", stars: "5 yulduz", verified: true },
    { name: "Sheraton Grand Bishkek", brand: "Sheraton", rooms: 182, group: "Marriott International", region: "Bishkek", stars: "5 yulduz", verified: true },
    { name: "Novotel Bishkek City Center", brand: "Novotel", rooms: 155, group: "Accor / Novotel", region: "Bishkek", stars: "4/5 yulduz", verified: true },
    { name: "Ramada by Wyndham Bishkek Centre", brand: "Ramada", rooms: 62, group: "Wyndham Hotels & Resorts", region: "Bishkek", stars: "4 yulduz", verified: true },
  ];

  const hotelGroupsList = [
    { group: "Hyatt Hotels Corporation", brand: "Hyatt Regency" },
    { group: "Marriott International", brand: "Sheraton" },
    { group: "Wyndham Hotels & Resorts", brand: "Ramada" },
    { group: "Accor", brand: "Novotel" },
  ];

  const sanatoriumData2024 = [
    { type: "Turistik bazalar", guests: 147690 },
    { type: "Sanatoriylar", guests: 135630 },
    { type: "Bolalar sanatoriylari", guests: 3826 },
    { type: "Sanatoriy-profilaktoriylar", guests: 18625 },
    { type: "Dam olish uylari", guests: 17084 },
    { type: "Dam olish pansionatlari", guests: 326617 },
    { type: "Davolanish pansionatlari", guests: 2275 },
    { type: "Turistik markazlar va boshqa dam olish muassasalari", guests: 78654 },
    { type: "Sport-sog‘lomlashtirish lagerlari", guests: 20889 },
    { type: "Bolalar sog‘lomlashtirish komplekslari", guests: 7333 },
  ];

  const worldTravelAwards = [
    { year: 2023, award: "Kyrgyzstan's Leading Hotel", winner: "Hyatt Regency Bishkek" },
    { year: 2024, award: "Kyrgyzstan's Leading Hotel", winner: "Hyatt Regency Bishkek" },
    { year: 2025, award: "Kyrgyzstan's Leading Hotel", winner: "Hyatt Regency Bishkek" },
    { year: 2026, award: "Kyrgyzstan's Leading Hotel", winner: "Hyatt Regency Bishkek" },
  ];

  const nominees2025_2026 = [
    "Hyatt Regency Bishkek",
    "Burana Grand Hotel",
    "Golden Dragon Hotel",
    "Sheraton Bishkek"
  ];

  const otherAwards = [
    "World Luxury Hotel Awards",
    "International Hotel Awards",
    "International Travel Awards",
    "Green Hotel Awards",
    "Central Asia Tourism Awards"
  ];

  const natureParks2025 = [
    { category: "Mahalliy aholi", count: 250580 },
    { category: "MDH davlatlari fuqarolari", count: 13700 },
    { category: "Boshqa xorijiy fuqarolar", count: 6800 },
  ];

  const halalHotels = [
    { id: 1, name: "NOMAD Halal Hotel", feature: "Halal yo‘nalishidagi mehmonxona", level: "Halal nomi bilan faoliyat yuritadi", region: "Bishkek" },
    { id: 2, name: "Soluxe Bishkek Hotel", feature: "Halal Friendly, Ramazon oyida saharlik", level: "Mehmonxonaning o‘z ma’lumoti", region: "Bishkek" },
    { id: 3, name: "KOCHEVNIK NOMAD Hotel", feature: "Alkogolsiz muhit haqida mehmonlar ma’lumoti", level: "Mustaqil sertifikat tasdiqlanmagan", region: "Bishkek" },
    { id: 4, name: "Five Hotel", feature: "Halal taomlar, halal nonushta", level: "Booking.com katalogi", region: "Bishkek" },
    { id: 5, name: "K Hotel Bishkek", feature: "Halal va vegetarian taomlar", level: "Booking.com katalogi", region: "Bishkek" },
    { id: 6, name: "Golden Hotel", feature: "Halal nonushta", level: "Booking.com katalogi", region: "Bishkek" },
    { id: 7, name: "Olive Hotel Bishkek", feature: "Halal nonushta", level: "Booking.com katalogi", region: "Bishkek" },
    { id: 8, name: "Aisha Hotel", feature: "Halal taomlar va nonushta", level: "Booking.com katalogi", region: "Bishkek" },
    { id: 9, name: "SK Hotel", feature: "Halal, kosher va vegetarian taomlar", level: "Booking.com katalogi", region: "Bishkek" },
    { id: 10, name: "Salamat Hotel", feature: "Halal nonushta", level: "Booking.com katalogi", region: "Bishkek" },
  ];

  const greenAllianceHotels = [
    { name: "Olive Ala-Archa Hotel Spa", region: "Bishkek", level: "Gold", status: "Muddati tugagan" },
    { name: "Alpine Dome Hotel Pamir-Alay", region: "O‘sh", level: "Bronze", status: "Muddati tugagan" },
    { name: "City Hotel", region: "Bishkek", level: "Bronze", status: "Muddati tugagan" },
    { name: "Green Yard Hotel", region: "Karakol", level: "Silver", status: "Muddati tugagan" },
    { name: "Mөngү Hotel", region: "Karakol", level: "Gold", status: "Muddati tugagan" },
    { name: "Tagaytay-Karakol Hotel", region: "Karakol", level: "Gold", status: "Muddati tugagan" },
    { name: "Mаданур Hotel", region: "Karakol", level: "Silver", status: "Muddati tugagan" },
    { name: "Good Night Hotel", region: "Jalolobod", level: "Silver", status: "Muddati tugagan" },
    { name: "Hotel Bridges Bishkek", region: "Bishkek", level: "Silver", status: "Muddati tugagan" },
    { name: "Osh Nuru Hotel", region: "O‘sh", level: "Silver", status: "Muddati tugagan" },
    { name: "San Rice Hotel", region: "O‘sh", level: "Silver", status: "Muddati tugagan" },
    { name: "Baytur Resort & SPA", region: "Bosteri", level: "Platinum", status: "2024-yilda berilgan" },
    { name: "Rohat-NBU Health Resort", region: "Issiqko‘l, Kara-Oy", level: "Gold", status: "08.07.2029 gacha amal qiladi" },
  ];

  const glassStyle = isDarkMode ? 'glass-panel-dark text-slate-100' : 'glass-panel-light text-slate-900';
  const cardBgStyle = isDarkMode ? 'bg-slate-900/40 border-sky-500/20 text-slate-200' : 'bg-white/60 border-sky-400/30 text-slate-800';

  const currentSlide = heroSlides[heroSlide];
  const currentHeroImg = getImg(currentSlide.id, currentSlide.defaultImage);

  return (
    <div className={`min-h-screen relative flex flex-col font-sans transition-colors duration-300 overflow-x-hidden ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-sky-50 text-slate-900'}`}>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {/* BACKGROUND WAVING KYRGYZSTAN FLAG */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className={`absolute inset-0 z-10 transition-colors duration-300 ${isDarkMode ? 'bg-slate-950/20' : 'bg-sky-100/25'}`}></div>
        <img
          src="/public/assets/aistudio/image_d02a53f9.png"
          alt="Qirg'iziston bayrog'i"
          className="w-full h-full object-cover animate-flag-wave opacity-90 scale-110"
        />
        <div className={`absolute top-1/4 left-1/4 w-72 sm:w-96 h-72 sm:h-96 rounded-full blur-3xl z-10 opacity-35 ${isDarkMode ? 'bg-sky-400' : 'bg-sky-300'}`}></div>
        <div className={`absolute bottom-1/4 right-1/4 w-72 sm:w-96 h-72 sm:h-96 rounded-full blur-3xl z-10 opacity-35 ${isDarkMode ? 'bg-indigo-500' : 'bg-blue-300'}`}></div>
      </div>

      {/* FLOATING GLASS NAVIGATION */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? (isDarkMode ? 'py-3 bg-slate-950/75 backdrop-blur-2xl border-b border-sky-500/30 shadow-2xl' : 'py-3 bg-white/75 backdrop-blur-2xl border-b border-sky-400/30 shadow-xl') : 'py-4 sm:py-6 bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center space-x-2.5 sm:space-x-3 cursor-pointer" onClick={() => setActiveTab('overview')}>
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-sky-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/30 border border-sky-300/40 animate-float shrink-0">
              <Compass className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <span className={`font-heading font-bold text-sm sm:text-base lg:text-lg tracking-tight bg-gradient-to-r ${isDarkMode ? 'from-sky-200 via-white to-sky-400' : 'from-blue-700 via-indigo-800 to-sky-600'} bg-clip-text text-transparent`}>
                QIRG'IZISTON TURIZM
              </span>
              <p className={`text-[10px] sm:text-xs tracking-widest uppercase ${isDarkMode ? 'text-sky-400' : 'text-blue-600 font-semibold'}`}>Tahliliy Markaz</p>
            </div>
          </div>

          <nav className={`hidden xl:flex items-center space-x-1 px-3 py-1.5 rounded-full border ${isDarkMode ? 'glass-panel-dark border-sky-500/30' : 'glass-panel-light border-sky-400/40'}`}>
            {[
              { id: 'overview', label: 'Statistika', icon: Activity },
              { id: 'infrastructure', label: 'Infratuzilma', icon: Building2 },
              { id: 'brands', label: 'Brendlar', icon: Globe },
              { id: 'performance', label: 'Sig‘im va Faoliyat', icon: TrendingUp },
              { id: 'awards', label: 'Mukofotlar', icon: Award },
              { id: 'nature', label: 'Tabiat', icon: Trees },
              { id: 'halal_eco', label: 'Halal & Ekologiya', icon: ShieldCheck },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/40 border border-sky-300/50'
                      : (isDarkMode ? 'text-slate-300 hover:text-white hover:bg-slate-800/40' : 'text-slate-700 hover:text-slate-900 hover:bg-white/50')
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 sm:p-2.5 rounded-xl border transition-all ${isDarkMode ? 'bg-slate-900/60 border-sky-500/40 text-amber-400 hover:bg-slate-800' : 'bg-white/70 border-sky-400/40 text-indigo-700 hover:bg-white'}`}
              title="Dark / Light Mode"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Submenu bar */}
        <div className={`xl:hidden flex overflow-x-auto space-x-2 px-3 py-2 mt-2 backdrop-blur-md border-t ${isDarkMode ? 'bg-slate-900/80 border-sky-500/20' : 'bg-white/80 border-sky-400/20'} scrollbar-none`}>
          {[
            { id: 'overview', label: 'Statistika' },
            { id: 'infrastructure', label: 'Infratuzilma' },
            { id: 'brands', label: 'Brendlar' },
            { id: 'performance', label: 'Faoliyat' },
            { id: 'awards', label: 'Mukofotlar' },
            { id: 'nature', label: 'Tabiat' },
            { id: 'halal_eco', label: 'Halal & Ekologiya' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1 rounded-lg text-xs whitespace-nowrap transition-all shrink-0 ${
                activeTab === tab.id
                  ? 'bg-sky-500 text-white font-medium shadow'
                  : (isDarkMode ? 'text-slate-300 bg-slate-800/40' : 'text-slate-700 bg-white/50')
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="relative z-10 flex-grow pt-24 sm:pt-28 pb-16 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8 sm:space-y-12">
        {/* CINEMATIC HERO SLIDER & KPI SYSTEM */}
        {activeTab === 'overview' && (
          <div className="space-y-8 sm:space-y-12">
            <InteractiveCard className={`${glassStyle} p-5 sm:p-8 lg:p-12 rounded-3xl relative overflow-hidden shadow-2xl`}>
              <div 
                className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none cursor-pointer"
                onClick={() => handleImageUploadTrigger(currentSlide.id)}
                title="Rasmni almashtirish uchun bosing"
              >
                <img src={currentHeroImg} alt="Kyrgyzstan landscape" className="w-full h-full object-cover" />
              </div>

              <div className="absolute top-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-gradient-to-br from-sky-400/20 to-indigo-500/0 rounded-full blur-3xl pointer-events-none"></div>
              
              <div className="relative z-10 max-w-3xl space-y-4 sm:space-y-6">
                <div className={`inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border text-[11px] sm:text-xs font-semibold tracking-wide uppercase shadow ${isDarkMode ? 'bg-sky-500/20 border-sky-400/40 text-sky-200' : 'bg-blue-500/20 border-blue-400/40 text-blue-800'}`}>
                  <Sparkles className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>Qirg‘iziston Respublikasi Turizm Sanoati</span>
                </div>

                <h1 className={`text-2xl sm:text-4xl lg:text-6xl font-heading font-extrabold tracking-tight leading-tight drop-shadow-md ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {currentSlide.title}
                </h1>

                <p className={`text-sm sm:text-base lg:text-lg leading-relaxed font-light drop-shadow ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                  {currentSlide.subtitle}
                </p>

                <div className="flex flex-wrap gap-3 sm:gap-4 pt-2">
                  <button
                    onClick={() => setActiveTab('infrastructure')}
                    className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-medium text-xs sm:text-sm transition-all shadow-lg shadow-sky-500/40 flex items-center space-x-2 border border-sky-300/50"
                  >
                    <span>Infratuzilmani Ko'rish</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveTab('brands')}
                    className={`px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl border font-medium text-xs sm:text-sm transition-all flex items-center space-x-2 ${isDarkMode ? 'glass-panel-dark border-sky-400/30 text-sky-100 hover:bg-slate-800/50' : 'glass-panel-light border-sky-400/40 text-slate-800 hover:bg-white/80'}`}
                  >
                    <span>Xalqaro Brendlar</span>
                    <Globe className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 4 Major KPI Cards inside Hero */}
              <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-8 sm:mt-12 pt-6 sm:pt-8 border-t ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
                {[
                  { title: currentSlide.kpi1, sub: currentSlide.kpi1Sub, icon: Users, color: isDarkMode ? "text-sky-300" : "text-blue-700" },
                  { title: currentSlide.kpi2, sub: currentSlide.kpi2Sub, icon: DollarSign, color: isDarkMode ? "text-violet-300" : "text-indigo-700" },
                  { title: currentSlide.kpi3, sub: currentSlide.kpi3Sub, icon: Building2, color: isDarkMode ? "text-cyan-300" : "text-sky-700" },
                  { title: currentSlide.kpi4, sub: currentSlide.kpi4Sub, icon: Award, color: isDarkMode ? "text-emerald-300" : "text-emerald-700" },
                ].map((kpi, idx) => {
                  const Icon = kpi.icon;
                  return (
                    <InteractiveCard key={idx} className={`${glassStyle} p-4 sm:p-5 rounded-2xl relative group border ${isDarkMode ? 'border-sky-500/25' : 'border-sky-400/40'}`}>
                      <div className="flex items-center justify-between mb-2 sm:mb-3">
                        <span className={`text-[10px] sm:text-xs uppercase tracking-wider font-mono ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>KPI 0{idx+1}</span>
                        <div className={`p-1.5 sm:p-2 rounded-xl border ${isDarkMode ? 'bg-sky-500/20 border-sky-400/30 text-sky-300' : 'bg-blue-500/20 border-blue-400/30 text-blue-700'}`}>
                          <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </div>
                      </div>
                      <div className={`text-xl sm:text-2xl lg:text-3xl font-heading font-bold ${kpi.color} mb-1`}>{kpi.title}</div>
                      <div className={`text-[11px] sm:text-xs ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>{kpi.sub}</div>
                    </InteractiveCard>
                  );
                })}
              </div>
            </InteractiveCard>

            {/* KYRGYZSTAN DESTINATIONS PHOTO SHOWCASE */}
            <div className="space-y-6">
              <div>
                <h3 className={`text-lg sm:text-xl lg:text-2xl font-heading font-bold flex items-center space-x-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  <Mountain className="w-5 h-5 sm:w-6 sm:h-6 text-sky-400 shrink-0" />
                  <span>Qirg‘izistonning Asosiy Turistik Maskani va Manzaralari</span>
                </h3>
                <p className={`text-xs mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Istalgan rasm ustiga bosib yangi rasm yuklashingiz mumkin (doimiy saqlanadi)</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {kyrgyzstanDestinations.map((dest) => {
                  const imgUrl = getImg(dest.key, dest.defaultImage);
                  return (
                    <InteractiveCard key={dest.key} className={`${glassStyle} rounded-2xl overflow-hidden border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'} flex flex-col group`}>
                      <div 
                        className="h-44 sm:h-48 overflow-hidden relative cursor-pointer"
                        onClick={() => handleImageUploadTrigger(dest.key)}
                        title="Rasmni almashtirish uchun bosing"
                      >
                        <img src={imgUrl} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/75 backdrop-blur-md border border-sky-400/40 text-[10px] text-sky-300 font-mono">
                          {dest.region}
                        </span>
                      </div>
                      <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between">
                        <div>
                          <h4 className={`font-heading font-bold text-sm sm:text-base mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{dest.name}</h4>
                          <p className={`text-xs line-clamp-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>{dest.desc}</p>
                        </div>
                        <div className={`mt-4 pt-3 border-t flex items-center justify-between text-xs font-medium ${isDarkMode ? 'border-sky-500/20 text-sky-300' : 'border-sky-400/30 text-blue-700'}`}>
                          <span>Batafsil ko'rish</span>
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>
                    </InteractiveCard>
                  );
                })}
              </div>
            </div>

            {/* PANEL 1 CONTENT: NATIONAL TOURISM OVERVIEW */}
            <div className="space-y-8">
              <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4`}>
                <div>
                  <div className={`text-xs font-semibold uppercase tracking-wider mb-1 flex items-center space-x-2 ${isDarkMode ? 'text-sky-300' : 'text-blue-700'}`}>
                    <Activity className="w-4 h-4" />
                    <span>Panel 1 - Umumiy Statistika</span>
                  </div>
                  <h2 className={`text-xl sm:text-2xl lg:text-3xl font-heading font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Qirg‘iziston Turizmining To‘liq Sanoat Tahlili</h2>
                  <p className={`text-xs sm:text-sm mt-1 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>Barcha aniq statistik ma'lumotlar, sayyohlar oqimi, iqtisodiy ulush va asosiy kapital investitsiyalari.</p>
                </div>
                <span className={`px-3 py-1.5 rounded-xl border text-xs font-mono shrink-0 ${isDarkMode ? 'bg-sky-500/20 border-sky-400/40 text-sky-200' : 'bg-blue-500/20 border-blue-400/40 text-blue-800'}`}>
                  Manba: Milliy statistika qo‘mitasi
                </span>
              </InteractiveCard>

              {/* Tourist Arrivals & Economic Stats Tables */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
                  <h3 className={`text-base sm:text-lg font-heading font-semibold mb-4 flex items-center space-x-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    <Users className="w-5 h-5 text-sky-400 shrink-0" />
                    <span>2023–2025-yillarda dam olgan turistlar soni</span>
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm min-w-[320px]">
                      <thead>
                        <tr className={`border-b font-mono text-[11px] sm:text-xs uppercase ${isDarkMode ? 'border-sky-500/30 text-sky-200' : 'border-sky-400/40 text-blue-800'}`}>
                          <th className="py-2.5 px-3">Ko‘rsatkich</th>
                          <th className="py-2.5 px-3">2023</th>
                          <th className="py-2.5 px-3">2024</th>
                          <th className="py-2.5 px-3">2025</th>
                        </tr>
                      </thead>
                      <tbody className={`divide-y ${isDarkMode ? 'divide-sky-500/20' : 'divide-sky-400/30'}`}>
                        {generalStats2025.map((row, idx) => (
                          <tr key={idx} className={isDarkMode ? 'hover:bg-sky-500/10' : 'hover:bg-sky-100/50'}>
                            <td className={`py-3 px-3 font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{row.indicator}</td>
                            <td className={`py-3 px-3 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>{row.y2023}</td>
                            <td className={`py-3 px-3 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>{row.y2024}</td>
                            <td className="py-3 px-3 text-sky-400 font-semibold">{row.y2025}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className={`mt-4 p-3 rounded-xl border text-xs ${isDarkMode ? 'bg-amber-500/20 border-amber-500/30 text-amber-100' : 'bg-amber-100 border-amber-300 text-amber-900'}`}>
                    <strong>Metodologik izoh:</strong> 2023–2024-yil ochiq statistik jadvali bilan 2025-yil bo‘yicha e’lon qilingan 5.31 mln ko‘rsatkichining hisoblash kesimi bir xil ekanligi alohida tekshirilishi kerak. Ularni avtomatik ravishda yagona uzluksiz qator deb qabul qilmaslik lozim.
                  </div>
                </InteractiveCard>

                <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
                  <h3 className={`text-base sm:text-lg font-heading font-semibold mb-4 flex items-center space-x-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    <DollarSign className="w-5 h-5 text-violet-400 shrink-0" />
                    <span>2023–2025-yillarda turizmning iqtisodiy ko‘rsatkichlari</span>
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm min-w-[320px]">
                      <thead>
                        <tr className={`border-b font-mono text-[11px] sm:text-xs uppercase ${isDarkMode ? 'border-sky-500/30 text-sky-200' : 'border-sky-400/40 text-blue-800'}`}>
                          <th className="py-2.5 px-3">Ko‘rsatkich</th>
                          <th className="py-2.5 px-3">2023</th>
                          <th className="py-2.5 px-3">2024</th>
                          <th className="py-2.5 px-3">2025</th>
                        </tr>
                      </thead>
                      <tbody className={`divide-y ${isDarkMode ? 'divide-sky-500/20' : 'divide-sky-400/30'}`}>
                        {economicStats.map((row, idx) => (
                          <tr key={idx} className={isDarkMode ? 'hover:bg-sky-500/10' : 'hover:bg-sky-100/50'}>
                            <td className={`py-3 px-3 font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{row.indicator}</td>
                            <td className={`py-3 px-3 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>{row.y2023}</td>
                            <td className={`py-3 px-3 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>{row.y2024}</td>
                            <td className="py-3 px-3 text-violet-400 font-semibold">{row.y2025}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </InteractiveCard>
              </div>

              {/* 2026 Jan-Sep Results Block */}
              <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <div>
                    <h3 className={`text-lg sm:text-xl font-heading font-bold flex items-center space-x-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      <Sparkles className="w-5 h-5 text-sky-400 shrink-0" />
                      <span>2026-yil Yanvar–Sentabr To‘liq Natijalari</span>
                    </h3>
                    <p className={`text-xs mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Joriy davr uchun barcha rasmiy iqtisodiy va turistik transport ko‘rsatkichlari</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full border text-xs font-mono shrink-0 w-max ${isDarkMode ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200' : 'bg-emerald-100 border-emerald-300 text-emerald-800'}`}>
                    Faol Ma'lumot
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
                  {janSep2026Stats.map((stat, idx) => (
                    <div key={idx} className={`p-4 rounded-xl border ${cardBgStyle}`}>
                      <span className={`text-xs block mb-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>{stat.indicator}</span>
                      <span className={`text-base sm:text-xl font-heading font-bold font-mono ${isDarkMode ? 'text-sky-300' : 'text-blue-700'}`}>{stat.value}</span>
                    </div>
                  ))}
                </div>
              </InteractiveCard>
            </div>
          </div>
        )}

        {/* PANEL 2 CONTENT: HOTEL & ACCOMMODATION INFRASTRUCTURE */}
        {activeTab === 'infrastructure' && (
          <div className="space-y-8">
            <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl`}>
              <div className={`text-xs font-semibold uppercase tracking-wider mb-1 flex items-center space-x-2 ${isDarkMode ? 'text-sky-300' : 'text-blue-700'}`}>
                <Building2 className="w-4 h-4" />
                <span>Panel 2 - Infratuzilma</span>
              </div>
              <h2 className={`text-xl sm:text-2xl lg:text-3xl font-heading font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Mehmonxonalar va Joylashtirish Infratuzilmasi</h2>
              <p className={`text-xs sm:text-sm mt-1 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>2023, 2024 va 2025-yillardagi barcha tasdiqlangan aniq obyektlar va turlar.</p>
            </InteractiveCard>

            <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
              <h3 className={`text-base sm:text-lg font-heading font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>2023-yilgi Asosiy Sanoat Ko‘rsatkichlari</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {infrastructure2023_details.map((item, idx) => (
                  <div key={idx} className={`p-4 rounded-xl border ${cardBgStyle}`}>
                    <span className={`text-xs block mb-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>{item.type}</span>
                    <span className="text-base sm:text-lg font-heading font-bold text-sky-400 font-mono">{item.count}</span>
                  </div>
                ))}
              </div>
            </InteractiveCard>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <h3 className={`text-base sm:text-lg font-heading font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>2024-yil: Dam olish muassasalari (Jami 179 ta)</h3>
                  <span className={`text-xs font-mono px-2.5 py-1 rounded-lg shrink-0 w-max ${isDarkMode ? 'bg-sky-500/20 text-sky-200' : 'bg-blue-100 text-blue-800'}`}>Rasmiy ro‘yxat</span>
                </div>
                <div className="space-y-2.5">
                  {infrastructure2024.map((item, idx) => (
                    <div key={idx} className={`flex justify-between items-center p-3 rounded-xl border ${cardBgStyle}`}>
                      <span className={`text-xs sm:text-sm ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>{item.type}</span>
                      <span className="text-xs sm:text-sm font-bold font-mono text-sky-400">{item.count} ta</span>
                    </div>
                  ))}
                </div>
              </InteractiveCard>

              <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <h3 className={`text-base sm:text-lg font-heading font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>2025-yil: Kengaytirilgan Infratuzilma</h3>
                  <span className={`text-xs font-mono px-2.5 py-1 rounded-lg shrink-0 w-max ${isDarkMode ? 'bg-emerald-500/20 text-emerald-200' : 'bg-emerald-100 text-emerald-800'}`}>Issiqko‘l: 2,316 ta mehmon uyi</span>
                </div>
                <div className="space-y-2.5">
                  {infrastructure2025.map((item, idx) => (
                    <div key={idx} className={`flex justify-between items-center p-3 rounded-xl border ${cardBgStyle}`}>
                      <span className={`text-xs sm:text-sm ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>{item.type}</span>
                      <span className="text-xs sm:text-sm font-bold font-mono text-emerald-400">{item.count}</span>
                    </div>
                  ))}
                </div>
                <div className={`mt-4 p-3 rounded-xl border text-xs ${isDarkMode ? 'bg-sky-500/20 border-sky-400/30 text-sky-100' : 'bg-blue-100 border-blue-300 text-blue-900'}`}>
                  <strong>Muhim:</strong> 2023-yildagi 600 ta, 2024-yildagi 179 ta va 2025-yildagi 842 ta ko‘rsatkichlar turli statistik toifalarni qamrab oladi. Ular bir xil obyektlar sonining to‘g‘ridan-to‘g‘ri yillik dinamikasi sifatida ko‘rsatilmasin.
                </div>
              </InteractiveCard>
            </div>

            <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
              <h3 className={`text-base sm:text-lg font-heading font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Joylashtirish obyektlarining asosiy turlari</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {[
                  "Mehmonxonalar", "Guest House (Mehmon uylari)", "Resort (Kurortlar)", 
                  "Sanatoriylar", "Pansionatlar", "Yurt Camp (O‘tov lagerlari)", 
                  "Glamping", "Turistik bazalar", "Dam olish maskanlari", "Apartamentlar"
                ].map((type, idx) => (
                  <div key={idx} className={`p-3.5 rounded-xl border text-center flex flex-col items-center justify-center ${cardBgStyle}`}>
                    <Building2 className="w-5 h-5 text-sky-400 mb-2 shrink-0" />
                    <span className={`text-xs font-medium ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>{type}</span>
                  </div>
                ))}
              </div>
            </InteractiveCard>
          </div>
        )}

        {/* PANEL 3 CONTENT: INTERNATIONAL HOTEL BRANDS */}
        {activeTab === 'brands' && (
          <div className="space-y-8">
            <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl`}>
              <div className={`text-xs font-semibold uppercase tracking-wider mb-1 flex items-center space-x-2 ${isDarkMode ? 'text-sky-300' : 'text-blue-700'}`}>
                <Globe className="w-4 h-4" />
                <span>Panel 3 - Xalqaro Brendlar</span>
              </div>
              <h2 className={`text-xl sm:text-2xl lg:text-3xl font-heading font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Xalqaro Mehmonxona Brendlari va Franchayzing</h2>
              <p className={`text-xs sm:text-sm mt-1 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>CMWP 2025 mehmonxona bozori tadqiqotiga ko‘ra to‘liq ma'lumotlar va guruhlar.</p>
            </InteractiveCard>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <InteractiveCard className={`${glassStyle} p-5 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
                <span className={`text-xs uppercase font-mono ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Xalqaro xonalar fondi</span>
                <div className="text-2xl sm:text-3xl font-heading font-bold text-sky-400 mt-1">585 ta</div>
                <span className={`text-xs mt-1 block ${isDarkMode ? 'text-slate-200' : 'text-slate-600'}`}>2020–2025 yillarda 38% o'sish</span>
              </InteractiveCard>
              <InteractiveCard className={`${glassStyle} p-5 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
                <span className={`text-xs uppercase font-mono ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Xalqaro brendlar</span>
                <div className="text-2xl sm:text-3xl font-heading font-bold text-violet-400 mt-1">4 ta</div>
                <span className={`text-xs mt-1 block ${isDarkMode ? 'text-slate-200' : 'text-slate-600'}`}>Hyatt, Sheraton, Novotel, Ramada</span>
              </InteractiveCard>
              <InteractiveCard className={`${glassStyle} p-5 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
                <span className={`text-xs uppercase font-mono ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Bishkekdagi ulushi</span>
                <div className="text-2xl sm:text-3xl font-heading font-bold text-emerald-400 mt-1">100%</div>
                <span className={`text-xs mt-1 block ${isDarkMode ? 'text-slate-200' : 'text-slate-600'}`}>Poytaxtda markazlashgan</span>
              </InteractiveCard>
            </div>

            <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
              <h3 className={`text-base sm:text-lg font-heading font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Xalqaro mehmonxona guruhlari va brendlari</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm min-w-[300px]">
                  <thead>
                    <tr className={`border-b font-mono text-[11px] sm:text-xs uppercase ${isDarkMode ? 'border-sky-500/30 text-sky-200' : 'border-sky-400/40 text-blue-800'}`}>
                      <th className="py-2.5 px-3">Mehmonxona guruhi</th>
                      <th className="py-2.5 px-3">Brend</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${isDarkMode ? 'divide-sky-500/20' : 'divide-sky-400/30'}`}>
                    {hotelGroupsList.map((item, idx) => (
                      <tr key={idx} className={isDarkMode ? 'hover:bg-sky-500/10' : 'hover:bg-sky-100/50'}>
                        <td className={`py-3 px-3 font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{item.group}</td>
                        <td className={`py-3 px-3 text-sky-400 font-semibold`}>{item.brand}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </InteractiveCard>

            <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
              <h3 className={`text-base sm:text-lg font-heading font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Bishkekdagi xalqaro mehmonxonalar va xonalar soni (Jami 545 ta)</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm min-w-[340px]">
                  <thead>
                    <tr className={`border-b font-mono text-[11px] sm:text-xs uppercase ${isDarkMode ? 'border-sky-500/30 text-sky-200' : 'border-sky-400/40 text-blue-800'}`}>
                      <th className="py-2.5 px-3">Mehmonxona</th>
                      <th className="py-2.5 px-3">Brend</th>
                      <th className="py-2.5 px-3">Xonalar soni</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${isDarkMode ? 'divide-sky-500/20' : 'divide-sky-400/30'}`}>
                    {internationalHotels.map((hotel, idx) => (
                      <tr key={idx} className={`${isDarkMode ? 'hover:bg-sky-500/10' : 'hover:bg-sky-100/50'} cursor-pointer`} onClick={() => setSelectedProperty(hotel)}>
                        <td className={`py-3 px-3 font-medium flex items-center space-x-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          <Building2 className="w-4 h-4 text-sky-400 shrink-0" />
                          <span className="truncate max-w-[160px] sm:max-w-none">{hotel.name}</span>
                        </td>
                        <td className={`py-3 px-3 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>{hotel.brand}</td>
                        <td className="py-3 px-3 text-sky-400 font-mono font-bold">{hotel.rooms} ta</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </InteractiveCard>
          </div>
        )}

        {/* PANEL 4 CONTENT: HOTEL CAPACITY & PERFORMANCE */}
        {activeTab === 'performance' && (
          <div className="space-y-8">
            <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl`}>
              <div className={`text-xs font-semibold uppercase tracking-wider mb-1 flex items-center space-x-2 ${isDarkMode ? 'text-sky-300' : 'text-blue-700'}`}>
                <TrendingUp className="w-4 h-4" />
                <span>Panel 4 - Sig‘im va Faoliyat</span>
              </div>
              <h2 className={`text-xl sm:text-2xl lg:text-3xl font-heading font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Mehmonxona Sig‘imi va Operatsion Faoliyati</h2>
              <p className={`text-xs sm:text-sm mt-1 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>2024-yil sanatoriy va dam olish muassasalarida xizmat ko‘rsatilgan jami 758,623 nafar mehmonlarning to‘liq taqsimoti.</p>
            </InteractiveCard>

            <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
              <h3 className={`text-base sm:text-lg font-heading font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>2024-yil sanatoriy va dam olish muassasalari bo‘yicha batafsil statistika</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm min-w-[340px]">
                  <thead>
                    <tr className={`border-b font-mono text-[11px] sm:text-xs uppercase ${isDarkMode ? 'border-sky-500/30 text-sky-200' : 'border-sky-400/40 text-blue-800'}`}>
                      <th className="py-2.5 px-3">Muassasa turi</th>
                      <th className="py-2.5 px-3 text-right">Mehmonlar soni</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${isDarkMode ? 'divide-sky-500/20' : 'divide-sky-400/30'}`}>
                    {sanatoriumData2024.map((item, idx) => (
                      <tr key={idx} className={isDarkMode ? 'hover:bg-sky-500/10' : 'hover:bg-sky-100/50'}>
                        <td className={`py-3 px-3 ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>{item.type}</td>
                        <td className="py-3 px-3 text-right font-mono font-bold text-sky-400">{item.guests.toLocaleString()} kishi</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className={`mt-4 p-3 rounded-xl border flex justify-between items-center text-xs sm:text-sm font-bold ${cardBgStyle}`}>
                <span>Jami xizmat ko‘rsatilganlar:</span>
                <span className="text-sky-400 font-mono">758,623 kishi</span>
              </div>
            </InteractiveCard>
          </div>
        )}

        {/* PANEL 5 CONTENT: HOTEL AWARDS */}
        {activeTab === 'awards' && (
          <div className="space-y-8">
            <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl`}>
              <div className={`text-xs font-semibold uppercase tracking-wider mb-1 flex items-center space-x-2 ${isDarkMode ? 'text-sky-300' : 'text-blue-700'}`}>
                <Award className="w-4 h-4" />
                <span>Panel 5 - Mukofotlar</span>
              </div>
              <h2 className={`text-xl sm:text-2xl lg:text-3xl font-heading font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Xalqaro Mehmonxona Mukofotlari va E’tirof</h2>
              <p className={`text-xs sm:text-sm mt-1 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>World Travel Awards va boshqa xalqaro mukofotlar bo'yicha to'liq statistika.</p>
            </InteractiveCard>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
                <h3 className={`text-base sm:text-lg font-heading font-semibold mb-4 flex items-center space-x-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  <Star className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>World Travel Awards G‘oliblari (2023–2026)</span>
                </h3>
                <div className="space-y-3">
                  {worldTravelAwards.map((item, idx) => (
                    <div key={idx} className={`p-4 rounded-xl border ${cardBgStyle} flex items-center justify-between`}>
                      <div>
                        <span className="text-xs font-mono text-sky-400 block mb-1">{item.year} - {item.award}</span>
                        <span className={`text-sm sm:text-base font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{item.winner}</span>
                      </div>
                      <Award className="w-6 h-6 text-amber-400 shrink-0" />
                    </div>
                  ))}
                </div>
              </InteractiveCard>

              <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
                <h3 className={`text-base sm:text-lg font-heading font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>2025–2026 Yillar Nominantlari</h3>
                <div className="space-y-3">
                  {nominees2025_2026.map((nominee, idx) => (
                    <div key={idx} className={`p-3.5 rounded-xl border ${cardBgStyle} flex items-center justify-between`}>
                      <span className={`text-xs sm:text-sm font-medium ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>{nominee}</span>
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-mono ${isDarkMode ? 'bg-sky-500/20 text-sky-200' : 'bg-blue-100 text-blue-800'}`}>Rasmiy Nomizod</span>
                    </div>
                  ))}
                </div>
              </InteractiveCard>
            </div>

            <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
              <h3 className={`text-base sm:text-lg font-heading font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Boshqa Xalqaro Mukofot Yo‘nalishlari</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {otherAwards.map((award, idx) => (
                  <div key={idx} className={`p-3.5 rounded-xl border ${cardBgStyle} flex items-center space-x-3`}>
                    <Award className="w-5 h-5 text-amber-400 shrink-0" />
                    <span className={`text-xs sm:text-sm font-medium ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>{award}</span>
                  </div>
                ))}
              </div>
            </InteractiveCard>
          </div>
        )}

        {/* PANEL 6 CONTENT: NATURE PARKS */}
        {activeTab === 'nature' && (
          <div className="space-y-8">
            <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl`}>
              <div className={`text-xs font-semibold uppercase tracking-wider mb-1 flex items-center space-x-2 ${isDarkMode ? 'text-sky-300' : 'text-blue-700'}`}>
                <Trees className="w-4 h-4" />
                <span>Panel 6 - Tabiat Bog‘lari</span>
              </div>
              <h2 className={`text-xl sm:text-2xl lg:text-3xl font-heading font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>2025-yil Milliy Tabiat Bog‘lari Statistikasi</h2>
              <p className={`text-xs sm:text-sm mt-1 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>Qirg‘izistonning 8 ta asosiy tabiat bog‘iga tashrif buyurgan 271,000+ kishining to‘liq toifalar bo‘yicha taqsimoti.</p>
            </InteractiveCard>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {natureParks2025.map((item, idx) => (
                <InteractiveCard key={idx} className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'} text-center`}>
                  <span className={`text-xs block mb-2 font-mono uppercase ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>{item.category}</span>
                  <div className="text-2xl sm:text-3xl font-heading font-bold text-emerald-400">{item.count.toLocaleString()}</div>
                  <span className={`text-xs mt-1 block ${isDarkMode ? 'text-slate-200' : 'text-slate-600'}`}>Tashrif buyuruvchilar</span>
                </InteractiveCard>
              ))}
            </div>

            <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'} text-center`}>
              <span className={`text-xs block mb-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Jami Tabiat Bog‘lari Tashriflari (8 ta bog‘)</span>
              <div className={`text-3xl sm:text-4xl font-heading font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>271,080 nafar</div>
              <p className={`text-xs mt-2 ${isDarkMode ? 'text-slate-200' : 'text-slate-600'}`}>Mahalliy va xorijiy sayyohlar uchun maxsus qo‘riqlanadigan hududlar.</p>
            </InteractiveCard>
          </div>
        )}

        {/* PANEL 7 CONTENT: HALAL & ECO HOTELS */}
        {activeTab === 'halal_eco' && (
          <div className="space-y-8">
            <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl`}>
              <div className={`text-xs font-semibold uppercase tracking-wider mb-1 flex items-center space-x-2 ${isDarkMode ? 'text-sky-300' : 'text-blue-700'}`}>
                <ShieldCheck className="w-4 h-4" />
                <span>Panel 7 - Halal va Ekologiya</span>
              </div>
              <h2 className={`text-xl sm:text-2xl lg:text-3xl font-heading font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Halal, Muslim-Friendly va Green Alliance Ekologik Reyestri</h2>
              <p className={`text-xs sm:text-sm mt-1 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>Barcha 10 ta halal mehmonxonalar, 5 yulduzli Sanatorium Kazakhstan va Green Alliance KG tomonidan sertifikatlangan barcha obyektlar.</p>
            </InteractiveCard>

            {/* Search and Filters */}
            <div className={`${glassStyle} p-4 rounded-2xl flex flex-col sm:flex-row gap-3 items-center justify-between`}>
              <div className="relative w-full sm:w-96">
                <Search className={`absolute left-3.5 top-3 w-4 h-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-500'}`} />
                <input
                  type="text"
                  placeholder="Mehmonxona yoki obyektni qidirish..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full rounded-xl pl-10 pr-4 py-2 text-sm border focus:outline-none ${isDarkMode ? 'bg-slate-900/50 border-sky-500/30 text-white placeholder-slate-300 focus:border-sky-300' : 'bg-white/70 border-sky-400/40 text-slate-900 placeholder-slate-500 focus:border-blue-500'}`}
                />
              </div>
              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <Filter className="w-4 h-4 text-sky-400 shrink-0" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className={`w-full sm:w-auto rounded-xl px-4 py-2 text-sm border focus:outline-none ${isDarkMode ? 'bg-slate-900/50 border-sky-500/30 text-white focus:border-sky-300' : 'bg-white/70 border-sky-400/40 text-slate-900 focus:border-blue-500'}`}
                >
                  <option value="all">Barcha toifalar</option>
                  <option value="halal">Halal & Muslim-Friendly</option>
                  <option value="eco">Green Alliance Ekologik</option>
                  <option value="fivestar">5 Yulduzli</option>
                </select>
              </div>
            </div>

            {/* Halal Hotels Table */}
            <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
              <h3 className={`text-base sm:text-lg font-heading font-semibold mb-4 flex items-center space-x-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                <Heart className="w-5 h-5 text-rose-400 shrink-0" />
                <span>Bishkek shahridagi Halal / Muslim-Friendly Mehmonxonalar (10 ta)</span>
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm min-w-[340px]">
                  <thead>
                    <tr className={`border-b font-mono text-[11px] sm:text-xs uppercase ${isDarkMode ? 'border-sky-500/30 text-sky-200' : 'border-sky-400/40 text-blue-800'}`}>
                      <th className="py-2.5 px-3">№</th>
                      <th className="py-2.5 px-3">Mehmonxona</th>
                      <th className="py-2.5 px-3">Halal xususiyati</th>
                      <th className="py-2.5 px-3">Tasdiqlash</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${isDarkMode ? 'divide-sky-500/20' : 'divide-sky-400/30'}`}>
                    {halalHotels
                      .filter(h => h.name.toLowerCase().includes(searchQuery.toLowerCase()))
                      .map((hotel) => (
                      <tr key={hotel.id} className={isDarkMode ? 'hover:bg-sky-500/10' : 'hover:bg-sky-100/50'}>
                        <td className={`py-3 px-3 font-mono ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>{hotel.id}</td>
                        <td className={`py-3 px-3 font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{hotel.name}</td>
                        <td className={`py-3 px-3 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>{hotel.feature}</td>
                        <td className="py-3 px-3 text-sky-400">{hotel.level}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </InteractiveCard>

            {/* 5 Star Special Object */}
            <InteractiveCard className={`p-5 sm:p-6 rounded-2xl border border-amber-500/40 ${isDarkMode ? 'bg-gradient-to-r from-amber-500/20 to-transparent glass-panel-dark' : 'bg-gradient-to-r from-amber-100 to-transparent glass-panel-light'}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-amber-400 uppercase">Rasmiy 5 Yulduzli Obyekt</span>
                  <h4 className={`text-lg sm:text-xl font-heading font-bold mt-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Sanatorium Kazakhstan</h4>
                  <p className={`text-xs sm:text-sm mt-1 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>Issiqko‘l viloyati — Hozircha aniqlangan rasmiy 5 yulduzli obyekt.</p>
                </div>
                <div className="flex items-center space-x-1 text-amber-400 shrink-0">
                  <Star className="w-5 h-5 sm:w-6 sm:h-6 fill-amber-400" />
                  <Star className="w-5 h-5 sm:w-6 sm:h-6 fill-amber-400" />
                  <Star className="w-5 h-5 sm:w-6 sm:h-6 fill-amber-400" />
                  <Star className="w-5 h-5 sm:w-6 sm:h-6 fill-amber-400" />
                  <Star className="w-5 h-5 sm:w-6 sm:h-6 fill-amber-400" />
                </div>
              </div>
            </InteractiveCard>

            {/* Green Alliance Eco-certified Properties */}
            <InteractiveCard className={`${glassStyle} p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'border-emerald-500/40' : 'border-emerald-400/40'}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className={`text-base sm:text-lg font-heading font-semibold flex items-center space-x-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    <Trees className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span>Qirg‘iziston Green Alliance Ekologik Reyestri</span>
                  </h3>
                  <p className={`text-xs mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>green-alliance.kg bo‘yicha barcha ro‘yxatga olingan mehmonxonalar va kurortlar</p>
                </div>
                <span className={`px-3 py-1 rounded-full border text-xs font-mono shrink-0 w-max ${isDarkMode ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200' : 'bg-emerald-100 border-emerald-300 text-emerald-800'}`}>
                  green-alliance.kg
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm min-w-[340px]">
                  <thead>
                    <tr className={`border-b font-mono text-[11px] sm:text-xs uppercase ${isDarkMode ? 'border-sky-500/30 text-sky-200' : 'border-sky-400/40 text-blue-800'}`}>
                      <th className="py-2.5 px-3">Mehmonxona / Obyekt</th>
                      <th className="py-2.5 px-3">Hudud</th>
                      <th className="py-2.5 px-3">Ekologik daraja</th>
                      <th className="py-2.5 px-3">Sertifikat holati</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${isDarkMode ? 'divide-sky-500/20' : 'divide-sky-400/30'}`}>
                    {greenAllianceHotels
                      .filter(g => g.name.toLowerCase().includes(searchQuery.toLowerCase()))
                      .map((item, idx) => (
                      <tr key={idx} className={isDarkMode ? 'hover:bg-sky-500/10' : 'hover:bg-sky-100/50'}>
                        <td className={`py-3 px-3 font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{item.name}</td>
                        <td className={`py-3 px-3 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>{item.region}</td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold ${
                            item.level === 'Platinum' ? 'bg-cyan-500/30 text-cyan-300 border border-cyan-400/40' :
                            item.level === 'Gold' ? 'bg-amber-500/30 text-amber-300 border border-amber-400/40' :
                            item.level === 'Silver' ? 'bg-slate-400/30 text-slate-200 border border-slate-400/30' :
                            'bg-orange-500/30 text-orange-300 border border-orange-400/40'
                          }`}>
                            {item.level}
                          </span>
                        </td>
                        <td className={`py-3 px-3 text-xs font-mono ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>{item.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </InteractiveCard>
          </div>
        )}
      </main>

      {/* PROPERTY DETAIL MODAL */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
          <div className={`${glassStyle} p-6 sm:p-8 rounded-3xl max-w-lg w-full border ${isDarkMode ? 'border-sky-500/50' : 'border-sky-400/60'} relative shadow-2xl animate-float`}>
            <button
              onClick={() => setSelectedProperty(null)}
              className={`absolute top-4 right-4 p-2 rounded-full ${isDarkMode ? 'text-slate-300 hover:text-white bg-slate-900/50' : 'text-slate-700 hover:text-slate-900 bg-white/60'}`}
            >
              ✕
            </button>
            <div className="flex items-center space-x-3 mb-4">
              <div className={`p-3 rounded-2xl border ${isDarkMode ? 'bg-sky-500/25 text-sky-300 border-sky-400/40' : 'bg-blue-500/20 text-blue-700 border-blue-300'}`}>
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-sky-400 uppercase font-mono">Xalqaro Mehmonxona</span>
                <h3 className={`text-xl font-heading font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{selectedProperty.name}</h3>
              </div>
            </div>

            <div className={`space-y-3 py-4 border-y text-sm ${isDarkMode ? 'border-sky-500/30' : 'border-sky-400/40'}`}>
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>Mehmonxona guruhi:</span>
                <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{selectedProperty.group}</span>
              </div>
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>Xonalar fondi:</span>
                <span className="font-semibold text-sky-400 font-mono">{selectedProperty.rooms} ta xona</span>
              </div>
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>Hudud:</span>
                <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{selectedProperty.region}</span>
              </div>
              <div className="flex justify-between">
                <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>Toifa / Yulduz:</span>
                <span className="font-semibold text-amber-400">{selectedProperty.stars}</span>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedProperty(null)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-sm font-medium shadow-lg shadow-sky-500/40"
              >
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className={`relative z-10 border-t backdrop-blur-xl py-6 sm:py-8 mt-12 text-center text-xs ${isDarkMode ? 'border-sky-500/30 bg-slate-950/70 text-slate-300' : 'border-sky-400/30 bg-white/70 text-slate-700'}`}>
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Compass className="w-5 h-5 text-sky-400 shrink-0" />
            <span className={`font-heading font-bold ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>Qirg‘iziston Turizm Intellektual Markazi</span>
          </div>
          <p>© 2026 Barcha huquqlar himoyalangan. Milliy statistika qo‘mitasi va CMWP ma’lumotlari asosida.</p>
        </div>
      </footer>
    </div>
  );
}
