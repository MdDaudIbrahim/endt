/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, MouseEvent } from "react";
import { 
  Phone, 
  MessageSquare, 
  Globe, 
  Instagram, 
  Facebook, 
  MapPin, 
  Mail, 
  Share2, 
  Clock, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  Copy, 
  Check, 
  ArrowUp, 
  QrCode, 
  Download,
  Flame,
  Award,
  Sparkles,
  ShoppingBag,
  ExternalLink,
  ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { config } from "./config";
import Preloader from "./components/Preloader";
import EndtLogo from "./components/EndtLogo";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [showQrModal, setShowQrModal] = useState(false);
  const [showHoursDropdown, setShowHoursDropdown] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // States for counters
  const [daysOpen, setDaysOpen] = useState(0);
  const [satisfaction, setSatisfaction] = useState(0);

  // Auto detect open/closed status
  const [isOpenNow, setIsOpenNow] = useState(false);
  const [todayHours, setTodayHours] = useState("");

  // Tracking refs for manual ripple triggers
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loading) {
      // Slow animate count up for premium feel
      const dInterval = setInterval(() => {
        setDaysOpen(prev => {
          if (prev >= 365) { clearInterval(dInterval); return 365; }
          return prev + 5;
        });
      }, 15);

      const sInterval = setInterval(() => {
        setSatisfaction(prev => {
          if (prev >= 100) { clearInterval(sInterval); return 100; }
          return prev + 1;
        });
      }, 20);

      return () => {
        clearInterval(dInterval);
        clearInterval(sInterval);
      };
    }
  }, [loading]);

  useEffect(() => {
    // Determine live status
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const now = new Date();
    const dayName = days[now.getDay()];
    const todaySchedule = config.businessHours[dayName];

    if (todaySchedule && !todaySchedule.closed) {
      setTodayHours(`${todaySchedule.open} - ${todaySchedule.close}`);
      
      // Calculate active open/closed status
      try {
        const parseTime = (timeStr: string) => {
          const [time, modifier] = timeStr.split(" ");
          let [hours, minutes] = time.split(":").map(Number);
          if (modifier === "PM" && hours < 12) hours += 12;
          if (modifier === "AM" && hours === 12) hours = 0;
          const date = new Date();
          date.setHours(hours, minutes, 0, 0);
          return date;
        };

        const openTime = parseTime(todaySchedule.open);
        const closeTime = parseTime(todaySchedule.close);
        
        if (now >= openTime && now <= closeTime) {
          setIsOpenNow(true);
        } else {
          setIsOpenNow(false);
        }
      } catch (e) {
        // Fallback
        setIsOpenNow(true);
      }
    } else {
      setTodayHours("Closed");
      setIsOpenNow(false);
    }
  }, []);

  // Monitor scroll height for "back to top" button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const handleShare = async () => {
    const shareData = {
      title: `${config.brandName} | Digital Card`,
      text: `${config.brandName} - ${config.tagline}. ${config.subTagline}`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        handleCopy(window.location.href, "share");
      }
    } catch (err) {
      handleCopy(window.location.href, "share");
    }
  };

  const downloadVCard = () => {
    const vcardContent = `BEGIN:VCARD
VERSION:3.0
N:${config.brandName};;;;
FN:${config.brandName}
ORG:${config.brandName} Clothing Brand
TITLE:Premium Wardrobe Concierge
TEL;TYPE=CELL,VOICE:${config.contact.phone}
TEL;TYPE=WORK,FAX:${config.contact.phone}
EMAIL;TYPE=PREF,INTERNET:${config.contact.email}
URL:${config.contact.website}
ADR;TYPE=WORK,POSTAL,PARCEL:;;${config.contact.address}
NOTE:${config.tagline} - ${config.description}
END:VCARD`;

    const blob = new Blob([vcardContent], { type: "text/vcard;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${config.brandName.replace(/\s+/g, "_")}_Contact.vcf`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Button Ripple Micro-interaction handler
  const triggerRipple = (e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ripple = document.createElement("span");
    ripple.className = "ripple-effect";
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    btn.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev === config.gallery.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? config.gallery.length - 1 : prev - 1));
  };

  if (loading) {
    return <Preloader onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#FBFBFB] font-sans pb-24 overflow-x-hidden selection:bg-white selection:text-black">
      {/* Background Ambience decoration strictly in tone with quiet luxury */}
      <div className="luxury-ambient-circle-1" />
      <div className="luxury-ambient-circle-2" />

      {/* Decorative Top Accent Line */}
      <div className="fixed top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent z-40 opacity-70" />

      {/* Main Single Page Responsive Container (Max width designed beautifully for desktop but fully optimized first for Mobile) */}
      <div className="max-w-xl mx-auto px-4 pt-12 sm:pt-16 relative z-10 space-y-6">

        {/* 1. HERO SECTION WITH ANIMATED ENDT LOGO & TEXT */}
        <header className="text-center py-6 flex flex-col items-center">
          
          {/* Animated ENDT Logo */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-6"
          >
            {/* Minimalist geometric frame reflecting Apple x Nike luxury precision */}
            <div className="p-1 rounded-full flex items-center justify-center relative bg-[#050505] gold-glow">
              
              <EndtLogo size={110} showText={false} />
              
              {/* Absolute verified badge element */}
              {config.verified && (
                <div className="absolute bottom-1 right-1 bg-black border border-neutral-800 p-1.5 rounded-full shadow-lg">
                  <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </div>
              )}
            </div>
          </motion.div>

          {/* Tagline details & Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-2"
          >
            <h1 className="font-nexa font-black text-4xl sm:text-5xl text-white tracking-[0.3em] mr-[-0.3em] uppercase" style={{ fontFamily: '"Nexa Bold", "Nexa Heavy", "Nexa", sans-serif', fontWeight: 900 }}>
              ENDT
            </h1>
            <p className="font-display text-xs sm:text-sm tracking-[0.4em] text-neutral-400 uppercase font-semibold">
              NEVER GIVE UP
            </p>
            <p className="text-[11px] sm:text-xs tracking-[0.12em] text-neutral-500 font-medium pt-1 max-w-sm mx-auto leading-relaxed">
              Pure Minimalism • Premium Everyday Wear
              <br />
              Premium Clothing Brand • Made for Everyone
            </p>
            
            {/* Quick status pill and location tag */}
            <div className="flex justify-center items-center gap-3 pt-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900/80 border border-neutral-800/60 text-[10px] font-medium tracking-[0.1em] text-neutral-300">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                VERIFIED BRAND
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-neutral-900/80 border border-neutral-800/60 text-[10px] font-medium tracking-[0.1em] text-neutral-300">
                <MapPin className="w-3 h-3 text-neutral-500" />
                DHAKA, BD
              </span>
            </div>
          </motion.div>
        </header>

        {/* PRIMARY CALL TO ACTION BUTTON (SHOP NOW) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="pt-2"
        >
          <a
            href={config.storeLinks.shopNow}
            target="_blank"
            rel="noopener noreferrer"
            onClick={triggerRipple}
            className="ripple-button w-full py-4.5 px-6 rounded-2xl bg-white text-black hover:bg-neutral-200 font-display font-bold text-center tracking-[0.25em] text-sm uppercase flex items-center justify-center gap-2.5 transition-all duration-300 group shadow-[0_4px_25px_rgba(255,255,255,0.06)] hover:shadow-[0_10px_35px_rgba(255,255,255,0.1)] hover:-translate-y-0.5 active:translate-y-0"
          >
            <ShoppingBag className="w-4 h-4 transition-transform group-hover:scale-110" />
            SHOP NOW
          </a>
        </motion.div>

        {/* 2. CORE FLOATING GRID BUTTONS / CLEAN MICRO-CTAS */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          {/* Call CTA */}
          <motion.a
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            href={`tel:${config.contact.phone.replace(/\s+/g, '')}`}
            onClick={triggerRipple}
            className="ripple-button flex items-center gap-3.5 p-4 rounded-xl glass-card glass-card-hover group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-neutral-950 flex items-center justify-center border border-neutral-800 group-hover:border-white transition-all">
              <Phone className="w-4 h-4 text-neutral-300 group-hover:text-white transition-colors" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display text-[10px] tracking-[0.25em] text-neutral-500 group-hover:text-neutral-300 uppercase">CALL</span>
              <span className="font-sans font-medium text-sm text-neutral-100 truncate">Concierge</span>
            </div>
          </motion.a>

          {/* WhatsApp CTA */}
          <motion.a
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            href={`https://api.whatsapp.com/send?phone=${config.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={triggerRipple}
            className="ripple-button flex items-center gap-3.5 p-4 rounded-xl glass-card glass-card-hover group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-neutral-950 flex items-center justify-center border border-neutral-800 group-hover:border-white transition-all">
              <MessageSquare className="w-4 h-4 text-neutral-300 group-hover:text-white transition-colors" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display text-[10px] tracking-[0.25em] text-neutral-500 group-hover:text-neutral-300 uppercase">WHATSAPP</span>
              <span className="font-sans font-medium text-sm text-neutral-100 truncate">Direct Chat</span>
            </div>
          </motion.a>

          {/* Website CTA */}
          <motion.a
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            href={config.contact.website}
            target="_blank"
            rel="noopener noreferrer"
            onClick={triggerRipple}
            className="ripple-button flex items-center gap-3.5 p-4 rounded-xl glass-card glass-card-hover group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-neutral-950 flex items-center justify-center border border-neutral-800 group-hover:border-white transition-all">
              <Globe className="w-4 h-4 text-neutral-300 group-hover:text-white transition-colors" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display text-[10px] tracking-[0.25em] text-neutral-500 group-hover:text-neutral-300 uppercase">WEBSITE</span>
              <span className="font-sans font-medium text-sm text-neutral-100 truncate">Official Store</span>
            </div>
          </motion.a>

          {/* Instagram CTA */}
          <motion.a
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            href={config.socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            onClick={triggerRipple}
            className="ripple-button flex items-center gap-3.5 p-4 rounded-xl glass-card glass-card-hover group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-neutral-950 flex items-center justify-center border border-neutral-800 group-hover:border-white transition-all">
              <Instagram className="w-4 h-4 text-neutral-300 group-hover:text-white transition-colors" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display text-[10px] tracking-[0.25em] text-neutral-500 group-hover:text-neutral-300 uppercase">INSTAGRAM</span>
              <span className="font-sans font-medium text-sm text-neutral-100 truncate">@endt_bd</span>
            </div>
          </motion.a>

          {/* Facebook CTA */}
          <motion.a
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            href={config.socialLinks.facebook}
            target="_blank"
            rel="noopener noreferrer"
            onClick={triggerRipple}
            className="ripple-button flex items-center gap-3.5 p-4 rounded-xl glass-card glass-card-hover group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-neutral-950 flex items-center justify-center border border-neutral-800 group-hover:border-white transition-all">
              <Facebook className="w-4 h-4 text-neutral-300 group-hover:text-white transition-colors" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display text-[10px] tracking-[0.25em] text-neutral-500 group-hover:text-neutral-300 uppercase">FACEBOOK</span>
              <span className="font-sans font-medium text-sm text-neutral-100 truncate">Official Page</span>
            </div>
          </motion.a>

          {/* Location CTA */}
          <motion.a
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            href={config.contact.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={triggerRipple}
            className="ripple-button flex items-center gap-3.5 p-4 rounded-xl glass-card glass-card-hover group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-neutral-950 flex items-center justify-center border border-neutral-800 group-hover:border-white transition-all">
              <MapPin className="w-4 h-4 text-neutral-300 group-hover:text-white transition-colors" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display text-[10px] tracking-[0.25em] text-neutral-500 group-hover:text-neutral-300 uppercase">LOCATION</span>
              <span className="font-sans font-medium text-sm text-neutral-100 truncate">Dhaka, BD</span>
            </div>
          </motion.a>
        </div>

        {/* 3. QUICK ACTION UTILITIES (SAVE CONTACT, SHARE, QR CODE) */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          {/* Save Contact Card */}
          <button
            onClick={() => {
              downloadVCard();
            }}
            className="flex flex-col items-center justify-center py-3 px-2 rounded-xl border border-neutral-900 bg-neutral-950 hover:bg-neutral-900 hover:border-neutral-800 cursor-pointer transition-all duration-300 group"
          >
            <Download className="w-4.5 h-4.5 text-neutral-300 group-hover:text-white group-hover:scale-110 transition-transform mb-1.5" />
            <span className="font-display text-[8.5px] tracking-[0.15em] text-neutral-400 group-hover:text-neutral-200">SAVE CONTACT</span>
          </button>

          {/* Dynamic QR Popup Trigger */}
          <button
            onClick={() => setShowQrModal(true)}
            className="flex flex-col items-center justify-center py-3 px-2 rounded-xl border border-neutral-900 bg-neutral-950 hover:bg-neutral-900 hover:border-neutral-800 cursor-pointer transition-all duration-300 group"
          >
            <QrCode className="w-4.5 h-4.5 text-neutral-300 group-hover:text-white group-hover:scale-110 transition-transform mb-1.5" />
            <span className="font-display text-[8.5px] tracking-[0.15em] text-neutral-400 group-hover:text-neutral-200">QR CODE</span>
          </button>

          {/* Share Button */}
          <button
            onClick={handleShare}
            className="flex flex-col items-center justify-center py-3 px-2 rounded-xl border border-neutral-900 bg-neutral-950 hover:bg-neutral-900 hover:border-neutral-800 cursor-pointer transition-all duration-300 group"
          >
            <Share2 className="w-4.5 h-4.5 text-neutral-300 group-hover:text-white group-hover:scale-110 transition-transform mb-1.5" />
            <span className="font-display text-[8.5px] tracking-[0.15em] text-neutral-400 group-hover:text-neutral-200">
              {copiedType === "share" ? "COPIED CARD" : "SHARE CARD"}
            </span>
          </button>
        </div>

        {/* 4. ABOUT ENDT SECTION */}
        <section className="p-6 rounded-2xl glass-card space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-3.5 bg-white rounded-sm" />
            <h2 className="font-display text-[10px] tracking-[0.3em] text-white font-semibold uppercase">ABOUT ENDT</h2>
          </div>
          
          <div className="space-y-4 font-sans text-[14px] leading-relaxed text-neutral-300">
            <p className="text-neutral-100 font-medium">
              {config.description}
            </p>
            <p className="text-neutral-400">
              {config.mission}
            </p>
          </div>

          {/* Premium Animated Counters/Achievements to increase prestige */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-neutral-900/60">
            <div className="space-y-1">
              <span className="font-display text-2xl font-light text-white tracking-wide">
                {daysOpen}+
              </span>
              <p className="font-sans text-[10px] text-neutral-500 uppercase tracking-widest">
                Days of Perfection
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-display text-2xl font-light text-white tracking-wide">
                {satisfaction}%
              </span>
              <p className="font-sans text-[10px] text-neutral-500 uppercase tracking-widest">
                Quality Assurance
              </p>
            </div>
          </div>
        </section>

        {/* 5. FEATURED COLLECTION SECTION (LARGE PRODUCT SLIDER) */}
        <section className="p-6 rounded-2xl glass-card space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-3.5 bg-white rounded-sm" />
              <h2 className="font-display text-[10px] tracking-[0.3em] text-white font-semibold uppercase">FEATURED COLLECTION</h2>
            </div>
            {/* Slider count indicator */}
            <span className="font-display text-[10px] text-neutral-500 tracking-[0.1em]">
              0{activeSlide + 1} / 0{config.gallery.length}
            </span>
          </div>

          {/* Large Slider Frame */}
          <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-neutral-950 group">
            
            {/* Background Ambient Layer */}
            <div className="absolute inset-0 bg-neutral-950" />
            
            {/* Active Image */}
            <img
              src={config.gallery[activeSlide].url}
              alt={config.gallery[activeSlide].title}
              className="w-full h-full object-cover select-none transition-all duration-700 ease-out scale-100 group-hover:scale-105"
            />
            
            {/* Top-left category tag */}
            <span className="absolute top-4 left-4 bg-[#050505]/85 border border-neutral-800 px-3 py-1.5 rounded-full text-[9px] tracking-[0.15em] text-neutral-200 font-display uppercase backdrop-blur-sm">
              {config.gallery[activeSlide].category}
            </span>

            {/* Bottom Info bar with dark gradient protection */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/40 to-transparent p-5 pt-12 flex flex-col gap-1">
              <h3 className="font-serif text-lg sm:text-xl font-medium text-white italic">
                {config.gallery[activeSlide].title}
              </h3>
              <p className="font-display text-[10px] text-neutral-300 tracking-[0.2em] uppercase">
                EXCLUSIVELY AT ATELIER
              </p>
            </div>

            {/* Manual Navigation Controls */}
            <div className="absolute inset-y-0 left-0 flex items-center pl-2">
              <button
                onClick={prevSlide}
                className="w-8 h-8 rounded-full bg-[#050505]/70 hover:bg-white hover:text-[#050505] text-white border border-neutral-800 flex items-center justify-center backdrop-blur-sm transition-all shadow-lg hover:scale-105"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2">
              <button
                onClick={nextSlide}
                className="w-8 h-8 rounded-full bg-[#050505]/70 hover:bg-white hover:text-[#050505] text-white border border-neutral-800 flex items-center justify-center backdrop-blur-sm transition-all shadow-lg hover:scale-105"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick shop slider bottom CTA */}
          <a
            href={config.storeLinks.shopNow}
            target="_blank"
            rel="noopener noreferrer"
            onClick={triggerRipple}
            className="ripple-button w-full py-3.5 rounded-xl border border-neutral-800 bg-[#0A0A0A] hover:bg-neutral-900 text-neutral-100 hover:text-white font-display text-xs tracking-[0.2em] font-medium text-center uppercase flex items-center justify-center gap-2 transition-all"
          >
            EXPLORE THE PRODUCTS
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </section>

        {/* 6. BUSINESS HOURS SECTION */}
        <section className="p-6 rounded-2xl glass-card space-y-4 relative overflow-hidden">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-3.5 bg-white rounded-sm" />
              <h2 className="font-display text-[10px] tracking-[0.3em] text-white font-semibold uppercase">BUSINESS HOURS</h2>
            </div>
            
            {/* Live Status indicator */}
            <div className="flex items-center gap-1.5">
              {isOpenNow ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-900/60 text-[10px] font-semibold tracking-wider text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  OPEN NOW
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/40 border border-red-900/60 text-[10px] font-semibold tracking-wider text-red-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  CLOSED
                </span>
              )}
            </div>
          </div>

          {/* Toggle schedule selector */}
          <button
            onClick={() => setShowHoursDropdown(!showHoursDropdown)}
            className="w-full flex items-center justify-between p-3 rounded-xl border border-neutral-900 bg-[#0A0A0A] hover:bg-[#111] transition-all text-left text-xs"
          >
            <div className="flex items-center gap-2 text-neutral-300">
              <Clock className="w-4 h-4 text-neutral-500" />
              <span>Today's Hours:</span>
              <strong className="text-white font-medium pl-1">{todayHours}</strong>
            </div>
            <div className="flex items-center gap-1 text-neutral-500">
              <span className="text-[10px]">Weekly List</span>
              <ChevronDown className={`w-3.5 h-3.5 transform transition-transform duration-300 ${showHoursDropdown ? "rotate-180" : ""}`} />
            </div>
          </button>

          {/* Weekly Schedule list */}
          <AnimatePresence>
            {(showHoursDropdown || true) && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="space-y-2 pt-1">
                  {Object.entries(config.businessHours).map(([day, hours]) => {
                    const daysList = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
                    const todayName = daysList[new Date().getDay()];
                    const isToday = day === todayName;

                    return (
                      <div
                        key={day}
                        className={`flex justify-between items-center text-xs py-2 px-3 rounded-lg transition-all ${
                          isToday 
                            ? "bg-neutral-900/90 border border-neutral-800 text-white font-medium" 
                            : "text-neutral-400"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {isToday && <span className="w-1 h-1 rounded-full bg-white animate-pulse" />}
                          {day}
                        </span>
                        <span>
                          {hours.closed ? (
                            <span className="text-neutral-600 font-normal">Closed</span>
                          ) : (
                            `${hours.open} – ${hours.close}`
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* 7. CUSTOMER REVIEWS */}
        <section className="p-6 rounded-2xl glass-card space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-3.5 bg-white rounded-sm" />
            <h2 className="font-display text-[10px] tracking-[0.3em] text-white font-semibold uppercase">CUSTOMER REVIEWS</h2>
          </div>

          <div className="space-y-4">
            {config.reviews.map((review, i) => (
              <div 
                key={i} 
                className="p-4 rounded-xl bg-[#090909] border border-neutral-900 space-y-2.5 transition-all hover:border-neutral-800"
              >
                {/* Header info */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 font-display font-medium text-xs flex items-center justify-center">
                      {review.avatarInitials}
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-neutral-200">{review.name}</h4>
                      <span className="text-[10px] text-neutral-500">{review.date}</span>
                    </div>
                  </div>
                  {/* Star counter */}
                  <div className="flex gap-0.5">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-white fill-current" />
                    ))}
                  </div>
                </div>
                {/* Review Text */}
                <p className="text-xs text-neutral-400 leading-relaxed italic">
                  "{review.text}"
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. OUR SOCIALS */}
        <section className="p-6 rounded-2xl glass-card space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-3.5 bg-white rounded-sm" />
            <h2 className="font-display text-[10px] tracking-[0.3em] text-white font-semibold uppercase">OUR SOCIALS</h2>
          </div>

          <div className="space-y-2">
            {/* Instagram Social List item */}
            {config.socialLinks.instagram && (
              <a
                href={config.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl border border-neutral-900 bg-neutral-950 hover:bg-[#0A0A0A] hover:border-white/10 transition-all text-sm group"
              >
                <div className="flex items-center gap-3">
                  <Instagram className="w-4 h-4 text-white" />
                  <span className="font-medium text-neutral-300 group-hover:text-white transition-colors">Instagram</span>
                </div>
                <div className="flex items-center text-neutral-500 group-hover:text-white transition-colors">
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </a>
            )}

            {/* Facebook Social List item */}
            {config.socialLinks.facebook && (
              <a
                href={config.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl border border-neutral-900 bg-neutral-950 hover:bg-[#0A0A0A] hover:border-white/10 transition-all text-sm group"
              >
                <div className="flex items-center gap-3">
                  <Facebook className="w-4 h-4 text-white" />
                  <span className="font-medium text-neutral-300 group-hover:text-white transition-colors">Facebook</span>
                </div>
                <div className="flex items-center text-neutral-500 group-hover:text-white transition-colors">
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </a>
            )}

            {/* Website Direct Social list item */}
            <a
              href={config.contact.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl border border-neutral-900 bg-neutral-950 hover:bg-[#0A0A0A] hover:border-white/10 transition-all text-sm group"
            >
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-white" />
                <span className="font-medium text-neutral-300 group-hover:text-white transition-colors">Official Website</span>
              </div>
              <div className="flex items-center text-neutral-500 group-hover:text-white transition-colors">
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </a>
          </div>
        </section>

        {/* 9. CONTACT INFORMATION DETAILS */}
        <section className="p-6 rounded-2xl glass-card space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-3.5 bg-white rounded-sm" />
            <h2 className="font-display text-[10px] tracking-[0.3em] text-white font-semibold uppercase">CONTACT</h2>
          </div>

          <div className="space-y-3.5">
            {/* Phone contact block */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-900 group">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded bg-neutral-900 flex items-center justify-center border border-neutral-800">
                  <Phone className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[9px] tracking-widest text-neutral-500 uppercase">PHONE</span>
                  <a href={`tel:${config.contact.phone}`} className="text-xs font-semibold text-neutral-200 hover:text-white transition-colors truncate">
                    {config.contact.phone}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy(config.contact.phone, "phone")}
                className="w-7 h-7 rounded border border-neutral-900 bg-neutral-900 flex items-center justify-center hover:bg-neutral-800 text-neutral-400 hover:text-white transition-all"
                title="Copy phone"
              >
                {copiedType === "phone" ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 animate-scale-up" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {/* Email contact block */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-900 group">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded bg-neutral-900 flex items-center justify-center border border-neutral-800">
                  <Mail className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[9px] tracking-widest text-neutral-500 uppercase">EMAIL</span>
                  <a href={`mailto:${config.contact.email}`} className="text-xs font-semibold text-neutral-200 hover:text-white transition-colors truncate">
                    {config.contact.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy(config.contact.email, "email")}
                className="w-7 h-7 rounded border border-neutral-900 bg-neutral-900 flex items-center justify-center hover:bg-neutral-800 text-neutral-400 hover:text-white transition-all"
                title="Copy email"
              >
                {copiedType === "email" ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 animate-scale-up" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {/* Address block with map route helper */}
            <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-900 space-y-2">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded bg-neutral-900 flex items-center justify-center border border-neutral-800 flex-shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] tracking-widest text-neutral-500 uppercase block">ATELIER ADDRESS</span>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    {config.contact.address}
                  </p>
                </div>
              </div>
              <div className="pt-2 border-t border-neutral-900/60 flex gap-2">
                <a
                  href={config.contact.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white text-xs font-medium text-center transition-all flex items-center justify-center gap-1.5"
                >
                  <MapPin className="w-3 h-3 text-white" />
                  Open in Maps
                </a>
                <button
                  onClick={() => handleCopy(config.contact.address, "address")}
                  className="px-3 rounded-lg border border-neutral-900 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-all"
                  title="Copy address"
                >
                  {copiedType === "address" ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 10. FAQ SECTION ACCORDION */}
        <section className="p-6 rounded-2xl glass-card space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-3.5 bg-white rounded-sm" />
            <h2 className="font-display text-[10px] tracking-[0.3em] text-white font-semibold uppercase">FAQ</h2>
          </div>

          <div className="space-y-2">
            {config.faqs.map((faq, i) => {
              const isActive = activeFaq === i;
              return (
                <div 
                  key={i}
                  className="rounded-xl border border-neutral-900/80 bg-neutral-950/40 overflow-hidden"
                >
                  <button
                    onClick={() => setActiveFaq(isActive ? null : i)}
                    className="w-full flex justify-between items-center p-4 text-left transition-colors hover:bg-neutral-950 cursor-pointer"
                  >
                    <span className="text-xs font-medium text-neutral-200 pr-4">{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 text-neutral-500 flex-shrink-0 transition-transform duration-300 ${isActive ? "rotate-180 text-white" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                        >
                          <div className="p-4 pt-0 border-t border-neutral-900/40 text-xs text-neutral-400 leading-relaxed">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>

          {/* FOOTER */}
          <footer className="text-center py-12 space-y-6 relative z-10">
            <div className="flex flex-col items-center gap-2">
              <span className="font-display font-semibold text-lg tracking-[0.25em] text-white">
                {config.brandName}
              </span>
              <p className="font-sans text-[9px] tracking-[0.18em] text-neutral-300 uppercase">
                {config.logoSubtext}
              </p>
            </div>

            <div className="flex justify-center gap-6 text-[10px] tracking-[0.12em] text-neutral-500 uppercase">
              <a href="#about" className="hover:text-white transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#about" className="hover:text-white transition-colors">Terms of Service</a>
            </div>

            <div className="space-y-1.5">
              <p className="font-sans text-[10px] text-neutral-600">
                © {new Date().getFullYear()} {config.brandName}. All Rights Reserved.
              </p>
              <p className="font-sans text-[9px] text-neutral-700 tracking-[0.1em]">
                Designed with precision by <span className="font-semibold text-neutral-600">ENDT</span>
              </p>
            </div>
          </footer>

        </div>

        {/* FLOATING WHATSAPP BUTTON WITH PULSE EFFECT */}
        <a
          href={`https://api.whatsapp.com/send?phone=${config.contact.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-neutral-900 hover:bg-white text-white hover:text-black border border-neutral-800 flex items-center justify-center shadow-2xl transition-all duration-300 group hover:scale-110 active:scale-95"
          title="Chat on WhatsApp"
        >
          <span className="absolute inset-0 rounded-full border border-neutral-800 group-hover:border-white animate-ping opacity-25" />
          <MessageSquare className="w-5.5 h-5.5" />
        </a>

        {/* FLOATING BACK TO TOP BUTTON */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="fixed bottom-6 left-6 z-40 w-11 h-11 rounded-full bg-black/90 border border-neutral-800 text-neutral-400 hover:text-white hover:border-white flex items-center justify-center shadow-lg cursor-pointer transition-all hover:scale-105"
              title="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* DYNAMIC QR CODE DISPLAY MODAL */}
        <AnimatePresence>
          {showQrModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="w-full max-w-sm rounded-2xl border border-neutral-800 bg-[#0A0A0A] p-6 text-center space-y-6 relative"
              >
                {/* Close button */}
                <button
                  onClick={() => setShowQrModal(false)}
                  className="absolute top-4 right-4 text-neutral-500 hover:text-white font-sans text-lg font-light cursor-pointer"
                >
                  ✕
                </button>

                <div className="space-y-1 pt-2">
                  <span className="font-display text-[9px] tracking-[0.3em] text-white font-semibold uppercase">SCAN AND SHARE</span>
                  <h3 className="font-display font-medium text-lg text-white">{config.brandName} Brand Card</h3>
                </div>

                {/* Dynamic QR code container */}
                <div className="w-52 h-52 mx-auto bg-white p-3.5 rounded-xl flex items-center justify-center shadow-xl border border-neutral-800">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(window.location.href)}&color=050505`}
                    alt="Dynamic QR Code"
                    className="w-full h-full object-contain"
                  />
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed max-w-[240px] mx-auto">
                  Scan this code on any device to instantly save our card, boutique shop, and verified messenger links.
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopy(window.location.href, "qr-link")}
                    className="flex-1 py-3 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs font-display tracking-[0.1em] font-medium text-neutral-200 transition-all flex items-center justify-center gap-1.5"
                  >
                    {copiedType === "qr-link" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        COPIED
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-neutral-400" />
                        COPY CARD LINK
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

    </div>
  );
}
