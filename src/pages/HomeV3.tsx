import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CTASection } from '../components/sections/CTASection';
import { WorkGrid } from '../components/sections/WorkGrid';
import { YouTubeBackground } from '../components/ui/YouTubeBackground';
import { useInView } from '../hooks/useInView';

export function HomeV3() {
  const words = ["Celebrities.", "Content.", "Culture."];
  
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  const videoBrightness = useTransform(scrollY, [0, 20], [1, 0.3]);
  const textY = useTransform(scrollY, [0, 20], [20, 0]);
  const textOpacity = useTransform(scrollY, [0, 20], [0, 1]);

  return (
    <div className="bg-[#080808]">
      <Navbar />

      <div ref={heroRef} className="h-[150vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
          <motion.div className="absolute inset-0" style={{ filter: useTransform(videoBrightness, v => `brightness(${v})`) }}>
            <YouTubeBackground videoId="I8zxNbUDGCA" />
          </motion.div>

          {/* Red Vignette Overlay */}
          <motion.div 
            className="absolute inset-0 z-[2] pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at center, transparent 50%, rgba(232,35,42,0.15) 100%)', opacity: textOpacity }}
          />

          <motion.div 
            className="absolute bottom-12 left-5 xl:left-12 z-[4] flex flex-col pointer-events-none"
            style={{ y: textY, opacity: textOpacity }}
          >
            {words.map((word, i) => (
              <h1 
                key={i}
                className="text-[12vw] md:text-[9vw] font-display text-white leading-[0.85] tracking-[-0.01em] drop-shadow-2xl"
              >
                <motion.span
                  className="inline-block relative"
                  animate={{ x: [0, -3, 3, 0], opacity: [1, 0.8, 1, 1] }}
                  transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 6 + i * 0.5 }}
                >
                  {word}
                </motion.span>
              </h1>
            ))}
            <h1 className="text-[12vw] md:text-[9vw] font-display text-brand-red leading-[0.85] tracking-[-0.01em] drop-shadow-2xl">
              Results.
            </h1>
          </motion.div>
        </div>
      </div>

      <WorkGrid />

      {/* Signature Marquee Section */}
      <section className="bg-[#080808] py-32 overflow-hidden relative flex flex-col justify-center min-h-screen">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[48px] md:text-[56px] font-display text-white text-center mb-16 relative z-10"
        >
          The Numbers Speak.
        </motion.h2>

        <div className="flex flex-col gap-6 transform -rotate-2 scale-105">
          <MarqueeRow 
            text="CELEBRITY ENGAGEMENT · AD FILM PRODUCTION · MEDIA CONSULTING · PR & COMMS · SPORTS PARTNERSHIPS · BRAND SOLUTIONS ·" 
            className="text-[#1A1A1A]" 
            duration={40} 
            delay={0.1}
          />
          <MarqueeRow 
            text="VIRAT KOHLI · DEEPIKA PADUKONE · RANVEER SINGH · ALIA BHATT · MS DHONI · HARDIK PANDYA · KARAN JOHAR ·" 
            className="text-white" 
            duration={30} 
            reverse
            delay={0.2}
          />
          <MarqueeRow 
            text="ECONOMIC TIMES AWARD · 20 YEARS · 500+ CAMPAIGNS · 200+ CELEBRITIES ·" 
            className="text-brand-red" 
            duration={50} 
            delay={0.3}
          />
        </div>

        <div className="flex justify-center mt-20 relative z-10">
          <motion.button 
            className="group flex items-center gap-3 bg-brand-red text-white text-[16px] font-display tracking-widest px-10 py-5 rounded-full"
            whileHover={{ scale: 1.06, boxShadow: '0 0 40px rgba(232,35,42,0.4)' }}
            whileTap={{ scale: 0.98 }}
          >
            SEE OUR WORK <span className="group-hover:translate-x-2 transition-transform duration-300">&rarr;</span>
          </motion.button>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}

function MarqueeRow({ text, className, duration, reverse, delay }: { text: string, className?: string, duration: number, reverse?: boolean, delay: number }) {
  const [ref, inView] = useInView();
  
  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 1, delay }}
      className="flex whitespace-nowrap overflow-hidden w-full"
    >
      <div 
        className="flex" 
        style={{ animation: `${reverse ? 'marquee-reverse' : 'marquee'} ${duration}s linear infinite` }}
      >
        <span className={`text-[64px] md:text-[80px] font-display shrink-0 pr-8 ${className}`}>{text}</span>
        <span className={`text-[64px] md:text-[80px] font-display shrink-0 pr-8 ${className}`}>{text}</span>
        <span className={`text-[64px] md:text-[80px] font-display shrink-0 pr-8 ${className}`}>{text}</span>
      </div>
    </motion.div>
  );
}
