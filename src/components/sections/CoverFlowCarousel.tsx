import { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { IMAGEKIT_URL } from '../../config';
import { projects } from '../../lib/projects';

const CATEGORIES = [
  'All',
  'Celebrity Engagement',
  'Media Consulting',
  'Entertainment Partnerships',
  'Sports Partnerships',
  'Content & Ad Film Production',
  'PR & Communications'
];

export function CoverFlowCarousel() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const filteredProjects = projects.filter(p => {
    if (activeCategory === 'All') return true;
    return p.categories.includes(activeCategory);
  });

  // Reset index when category changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  const total = filteredProjects.length;

  const prevSlide = useCallback(() => {
    setCurrentIndex(prev => (prev === 0 ? total - 1 : prev - 1));
  }, [total]);

  const nextSlide = useCallback(() => {
    setCurrentIndex(prev => (prev === total - 1 ? 0 : prev + 1));
  }, [total]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevSlide, nextSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX > 45) {
      prevSlide();
    } else if (deltaX < -45) {
      nextSlide();
    }
    touchStartX.current = null;
  };

  if (total === 0) return null;

  return (
    <section className="relative w-full bg-[#080808] text-white pt-2 pb-20 select-none overflow-hidden">
      {/* Category Pills Filter */}
      <div className="max-w-7xl mx-auto px-5 mb-10 md:mb-14 flex flex-wrap justify-center gap-2 relative z-30">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 md:px-5 py-2 rounded-full text-xs md:text-sm font-body tracking-wider transition-all duration-300 border ${
              activeCategory === cat
                ? 'bg-brand-red border-brand-red text-white shadow-[0_0_15px_rgba(232,35,42,0.4)] font-medium'
                : 'bg-white/[0.04] border-white/10 text-white/70 hover:text-white hover:border-white/30 hover:bg-white/[0.08]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main 3D Cover Flow Stage */}
      <div 
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full max-w-[1400px] mx-auto h-[480px] sm:h-[560px] md:h-[640px] lg:h-[700px] flex items-center justify-center touch-pan-y"
      >
        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          aria-label="Previous Project"
          className="absolute left-2 sm:left-6 md:left-12 lg:left-16 top-1/2 -translate-y-1/2 z-40 p-3 md:p-4 text-white/70 hover:text-white transition-all duration-300 hover:scale-125 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] focus:outline-none"
        >
          <ChevronLeft className="w-8 h-8 md:w-12 md:h-12 stroke-[2.5]" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          aria-label="Next Project"
          className="absolute right-2 sm:right-6 md:right-12 lg:right-16 top-1/2 -translate-y-1/2 z-40 p-3 md:p-4 text-white/70 hover:text-white transition-all duration-300 hover:scale-125 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] focus:outline-none"
        >
          <ChevronRight className="w-8 h-8 md:w-12 md:h-12 stroke-[2.5]" />
        </button>

        {/* Cover Flow Cards Container */}
        <div className="relative w-full h-full flex items-center justify-center">
          {filteredProjects.map((project, index) => {
            let offset = index - currentIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const isCenter = offset === 0;
            const absOffset = Math.abs(offset);
            const isVisible = absOffset <= 3;

            if (!isVisible) return null;

            const stepX = windowWidth < 640 ? 75 : windowWidth < 1024 ? 140 : 200;
            const xOffset = offset * stepX;
            const scale = isCenter ? 1 : Math.max(0.88 - (absOffset - 1) * 0.08, 0.68);
            const zIndex = 30 - absOffset * 5;
            const opacity = isCenter ? 1 : Math.max(0.7 - (absOffset - 1) * 0.18, 0.25);

            return (
              <motion.div
                key={project.slug}
                onClick={() => {
                  if (!isCenter) setCurrentIndex(index);
                }}
                className={`absolute top-1/2 left-1/2 w-[250px] sm:w-[310px] md:w-[370px] lg:w-[410px] h-[370px] sm:h-[460px] md:h-[550px] lg:h-[600px] rounded-lg md:rounded-xl overflow-hidden cursor-pointer transition-all duration-300 select-none ${
                  isCenter
                    ? 'shadow-[0_25px_70px_rgba(0,0,0,0.95)] ring-1 ring-white/20'
                    : 'shadow-[0_15px_40px_rgba(0,0,0,0.8)] hover:brightness-110'
                }`}
                animate={{
                  x: `calc(-50% + ${xOffset}px)`,
                  y: '-50%',
                  scale,
                  zIndex,
                  opacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 280,
                  damping: 30,
                }}
              >
                {/* Poster Container */}
                <div className="relative w-full h-full bg-[#111]">
                  <img
                    src={`${IMAGEKIT_URL}${project.thumbnail}?tr=w-800,q-85,f-auto`}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />

                  {/* Dimming overlay for side cards */}
                  {!isCenter && (
                    <div 
                      className="absolute inset-0 pointer-events-none transition-colors duration-300" 
                      style={{ backgroundColor: `rgba(0, 0, 0, ${0.25 + absOffset * 0.15})` }}
                    />
                  )}

                  {/* Center Card Details */}
                  {isCenter && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end items-center text-center p-6 md:p-8 z-20">
                      {project.categories.length > 0 && (
                        <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.2em] text-white/80 mb-2 drop-shadow-md">
                          {project.categories[0]}
                        </span>
                      )}

                      <h2 className="text-xl sm:text-2xl md:text-3xl font-display font-extrabold text-white tracking-tight uppercase leading-[1.1] mb-5 max-w-sm drop-shadow-2xl">
                        {project.title}
                      </h2>

                      <Link
                        to={`/work/${project.slug}`}
                        className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-sm bg-[#FFCC00] hover:bg-[#ffe043] text-black font-extrabold uppercase tracking-[0.16em] text-xs sm:text-sm transition-all duration-200 shadow-[0_4px_24px_rgba(255,204,0,0.4)] hover:scale-105 active:scale-95"
                      >
                        <Play size={14} className="fill-black stroke-none" />
                        <span>WATCH NOW</span>
                      </Link>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Pagination & Indicators */}
      <div className="max-w-md mx-auto px-5 mt-6 flex flex-col items-center gap-3 relative z-30">
        <div className="text-xs tracking-[0.25em] font-mono text-white/50">
          <span className="text-white font-bold text-sm">
            {String(currentIndex + 1).padStart(2, '0')}
          </span>{' '}
          / {String(total).padStart(2, '0')}
        </div>

        {/* Thumbnail Preview Pager */}
        <div className="flex items-center gap-1.5 max-w-full overflow-x-auto py-2 px-4 no-scrollbar">
          {filteredProjects.map((p, idx) => (
            <button
              key={p.slug}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Jump to project ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentIndex === idx
                  ? 'w-8 bg-[#FFCC00]'
                  : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
