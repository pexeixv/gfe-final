import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { YouTubeBackground } from '../ui/YouTubeBackground';
import { StaticVideoBackground } from '../ui/StaticVideoBackground';
import {
  HERO_VIDEO_TYPE,
  HERO_YOUTUBE_VIDEO_ID,
  HERO_STATIC_VIDEO_URL,
} from '../../config';

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Initial state (scrollY = 0):
  // Video plays cleanly in full glory.
  // When scrolled a little (0 to 60px):
  // Video dims and overlay darkens, superimposing the hero text over the video.
  const videoBrightness = useTransform(scrollY, [0, 60], [1, 0.32]);
  const overlayOpacity = useTransform(scrollY, [0, 60], [0, 0.85]);
  const textY = useTransform(scrollY, [0, 60], [35, 0]);
  const textOpacity = useTransform(scrollY, [5, 55], [0, 1]);
  const cueOpacity = useTransform(scrollY, [0, 25], [1, 0]);

  return (
    <div ref={heroRef} className="relative bg-black">
      <div className="sticky top-0 w-full min-h-[420px] sm:min-h-0 sm:aspect-video overflow-hidden bg-black">
        {/* Background Video - uncropped 16:9 frame so top of video is never cut */}
        <motion.div
          className="absolute inset-0"
          style={{ filter: useTransform(videoBrightness, (v) => `brightness(${v})`) }}
        >
          {HERO_VIDEO_TYPE === 'static' ? (
            <StaticVideoBackground src={HERO_STATIC_VIDEO_URL} />
          ) : (
            <YouTubeBackground videoId={HERO_YOUTUBE_VIDEO_ID} uncropped />
          )}
        </motion.div>

        {/* Cinematic Vignette Overlay that fades in on scroll */}
        <motion.div
          className="absolute inset-0 z-[2] bg-gradient-to-b from-black/75 via-black/55 to-[#080808] pointer-events-none"
          style={{ opacity: overlayOpacity }}
        />

        {/* Visible viewport overlay bounds so scroll cue & text stay centered even when hero > 100vh */}
        <div className="absolute inset-x-0 top-0 h-full max-h-[100vh] z-20 flex items-center justify-center">
          {/* Initial Scroll Cue when the video is playing untouched */}
          <motion.div
            className="absolute bottom-6 sm:bottom-8 inset-x-0 z-30 flex flex-col items-center pointer-events-none text-center select-none"
            style={{ opacity: cueOpacity }}
          >
            <span className="text-[11px] font-semibold text-white/80 tracking-[0.3em] uppercase mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              Scroll To Explore
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="text-brand-red drop-shadow"
            >
              <ChevronDown size={20} />
            </motion.div>
          </motion.div>

          {/* Hero Content Superimposed on Video on Scroll */}
          <motion.div
            className="relative z-20 w-full flex flex-col justify-center items-center text-center px-5 sm:px-8 pt-20 sm:pt-24 md:pt-28 pb-8 max-w-6xl mx-auto pointer-events-none"
            style={{ y: textY, opacity: textOpacity }}
          >
            {/* Main Headline */}
            <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-[52px] font-display font-medium text-white leading-[1.18] tracking-tight max-w-5xl mb-3 sm:mb-4 md:mb-6 drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-brand-red">
                Go Fish Group
              </span>{" "}
              is an integrated entertainment and brand solutions company.
            </h1>

            {/* Supporting Copy */}
            <p className="text-xs sm:text-base md:text-lg lg:text-[22px] text-white/90 font-body max-w-4xl leading-relaxed md:leading-[1.6] font-light mb-4 sm:mb-6 md:mb-8 drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]">
              With over <span className="text-white font-medium">20 years of industry expertise</span>, we deliver end-to-end solutions across <span className="text-white font-normal">celebrity engagement, strategic media consulting, sports and entertainment partnerships, content and advertising film production, and PR and communications</span>, creating impactful brand experiences that drive engagement, relevance and influence.
            </p>

            {/* 20+ Years Highlight */}
            <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-6 bg-black/60 border border-white/20 px-4 sm:px-8 py-2.5 sm:py-3.5 rounded-2xl sm:rounded-full shadow-2xl backdrop-blur-md">
              <span className="text-lg sm:text-3xl font-display text-brand-red font-bold leading-none tracking-tight">
                20+ YEARS
              </span>
              <div className="w-[1px] h-5 bg-white/25 hidden sm:block" />
              <span className="text-[10px] sm:text-sm uppercase tracking-[0.18em] text-white/90 font-medium">
                Celebrity · Media · Content · Results
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
