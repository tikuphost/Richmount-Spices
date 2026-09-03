import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight, 
  FileText, 
  Sparkles, 
  MapPin, 
  Wind,
  ShieldCheck,
  Pause,
  Play,
  Film
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const HeroCarousel: React.FC = () => {
  const { banners, setActivePage, setIsQuoteModalOpen, setIsCertModalOpen } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  }, [banners.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  }, [banners.length]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 6500);
    return () => clearInterval(timer);
  }, [isAutoPlaying, nextSlide]);

  if (!banners || banners.length === 0) return null;
  const currentBanner = banners[currentIndex];
  const hasVideo = Boolean(currentBanner.videoUrl && currentBanner.videoUrl.trim() !== '');

  const handleCtaClick = (action: string) => {
    if (action === 'quote') {
      setIsQuoteModalOpen(true);
    } else if (action === 'certificates') {
      setIsCertModalOpen(true);
    } else if (action === 'story') {
      setActivePage('stories');
    } else if (action === 'products' || action === 'explore') {
      setActivePage('products');
    } else if (action === 'about') {
      setActivePage('about');
    } else if (action === 'faq') {
      setActivePage('faq');
    } else {
      setActivePage('products');
    }
  };

  return (
    <section 
      className="relative bg-[#142419] text-white overflow-hidden"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Background Media (Video or Image) with Motion Fade */}
      <div className="relative h-[560px] sm:h-[620px] lg:h-[700px] w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBanner.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 bg-cover bg-center overflow-hidden"
            style={!hasVideo ? { backgroundImage: `url(${currentBanner.imageUrl})` } : undefined}
          >
            {/* Background Video Element if available */}
            {hasVideo && (
              <video
                ref={videoRef}
                key={currentBanner.videoUrl}
                autoPlay
                loop
                muted
                playsInline
                poster={currentBanner.imageUrl}
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source src={currentBanner.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            )}

            {/* Multi-layered Dark Gradient for high contrast and readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#142419]/95 via-[#142419]/80 to-[#142419]/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#142419] via-transparent to-[#142419]/40" />
          </motion.div>
        </AnimatePresence>

        {/* Content Container */}
        <div className="relative max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <div className="max-w-2xl xl:max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentBanner.id + '-content'}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="space-y-5 sm:space-y-6"
              >
                {/* Highlight Badge & Video Indicator */}
                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#007832]/85 border border-[#76BD1F]/40 text-[#A9D2BB] text-xs font-semibold tracking-wide backdrop-blur-md shadow-xs">
                    <Sparkles className="w-3.5 h-3.5 text-[#76BD1F]" />
                    <span>{currentBanner.highlightBadge}</span>
                  </div>

                  {hasVideo && (
                    <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 border border-white/20 text-[#A9D2BB] text-[11px] font-medium backdrop-blur-xs">
                      <Film className="w-3 h-3 text-[#76BD1F]" />
                      Live Footage
                    </span>
                  )}
                </div>

                {/* Banner Main Title */}
                <h1 className="font-serif-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-[#FFFFFF]">
                  {currentBanner.title}
                </h1>

                {/* Banner Subtitle Description */}
                <p className="text-sm sm:text-base md:text-lg text-[#E2ECE5] max-w-xl font-normal leading-relaxed">
                  {currentBanner.subtitle}
                </p>

                {/* Botanical Origin & Aroma Spec Pills */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/10 backdrop-blur-xs text-xs text-[#A9D2BB] border border-white/15">
                    <MapPin className="w-3.5 h-3.5 text-[#76BD1F]" />
                    <span>Origin: <strong className="text-white font-medium">{currentBanner.originTag}</strong></span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/10 backdrop-blur-xs text-xs text-[#A9D2BB] border border-white/15">
                    <Wind className="w-3.5 h-3.5 text-[#76BD1F]" />
                    <span>Notes: <strong className="text-white font-medium">{currentBanner.aromaTag}</strong></span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3.5 pt-3">
                  <button
                    onClick={() => handleCtaClick(currentBanner.ctaAction)}
                    className="inline-flex items-center gap-2 bg-[#76BD1F] hover:bg-[#68a81b] text-[#142419] font-bold text-sm px-6 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>{currentBanner.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {currentBanner.secondaryCtaText && (
                    <button
                      onClick={() => handleCtaClick(currentBanner.secondaryCtaAction || 'quote')}
                      className="inline-flex items-center gap-2 bg-[#007832]/90 hover:bg-[#007832] text-white border border-[#A9D2BB]/30 font-semibold text-sm px-5 py-3.5 rounded-lg hover:border-[#76BD1F] transition-all cursor-pointer backdrop-blur-xs"
                    >
                      <FileText className="w-4 h-4 text-[#76BD1F]" />
                      <span>{currentBanner.secondaryCtaText}</span>
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Carousel Navigation Arrows & Controls */}
        <div className="absolute bottom-8 right-4 sm:right-8 lg:right-12 z-20 flex items-center gap-3">
          <button
            onClick={prevSlide}
            className="p-2.5 rounded-full bg-black/40 hover:bg-[#007832] text-white border border-white/20 transition-colors backdrop-blur-xs cursor-pointer"
            aria-label="Previous Spice Banner"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Autoplay Pause/Play toggle */}
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="p-2.5 rounded-full bg-black/40 hover:bg-[#007832] text-white border border-white/20 transition-colors backdrop-blur-xs cursor-pointer"
            title={isAutoPlaying ? 'Pause Slideshow' : 'Resume Slideshow'}
            aria-label="Toggle Slideshow Playback"
          >
            {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          <button
            onClick={nextSlide}
            className="p-2.5 rounded-full bg-black/40 hover:bg-[#007832] text-white border border-white/20 transition-colors backdrop-blur-xs cursor-pointer"
            aria-label="Next Spice Banner"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Bottom Banner Indicators (5 dots / bars) - without slide count */}
        <div className="absolute bottom-8 left-4 sm:left-8 lg:left-12 z-20 flex items-center gap-2">
          {banners.map((b, idx) => (
            <button
              key={b.id}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex 
                  ? 'w-10 bg-[#76BD1F]' 
                  : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
              title={`Go to Banner ${idx + 1}: ${b.title}`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Trust pill bottom banner bar */}
        <div className="hidden xl:flex absolute bottom-8 left-1/2 -translate-x-1/2 items-center gap-6 text-xs text-[#A9D2BB] bg-black/50 border border-white/10 px-6 py-2 rounded-full backdrop-blur-md">
          <span className="flex items-center gap-1.5 font-medium text-white">
            <ShieldCheck className="w-4 h-4 text-[#76BD1F]" />
            100% Guaranteed Steam Sterilized
          </span>
          <span className="text-white/20">•</span>
          <span>Zero Radiation / Non-ETO</span>
          <span className="text-white/20">•</span>
          <span>Cryo-Milled Terpene Lock</span>
        </div>
      </div>
    </section>
  );
};
