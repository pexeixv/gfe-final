import { motion, useScroll, useTransform, animate } from 'motion/react';
import { useRef, useEffect } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CTASection } from '../components/sections/CTASection';
import { WorkGrid } from '../components/sections/WorkGrid';
import { YouTubeBackground } from '../components/ui/YouTubeBackground';
import { useInView } from '../hooks/useInView';

function AnimatedNumber({ value }: { value: number }) {
  const [ref, inView] = useInView();
  const nodeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (inView && nodeRef.current) {
      animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (v) => {
          if (nodeRef.current) nodeRef.current.textContent = String(Math.round(v));
        }
      });
    }
  }, [inView, value]);

  return <span ref={(node) => { ref.current = node as any; nodeRef.current = node; }}>0</span>;
}

export function HomeV1() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  const videoBrightness = useTransform(scrollY, [0, 20], [1, 0.3]);
  const textY = useTransform(scrollY, [0, 20], [20, 0]);
  const textOpacity = useTransform(scrollY, [0, 20], [0, 1]);

  const h1Text = "We Make Brands Impossible to Ignore".split(" ");
  const [statsRef, statsInView] = useInView("-100px");

  return (
    <div className="bg-[#080808]">
      <Navbar />
      
      <div ref={heroRef} className="h-[150vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
          <motion.div className="absolute inset-0" style={{ filter: useTransform(videoBrightness, v => `brightness(${v})`) }}>
            <YouTubeBackground videoId="I8zxNbUDGCA" />
          </motion.div>

          <motion.div 
            className="absolute inset-x-0 bottom-[20%] flex flex-col items-center text-center px-5 z-20 pointer-events-none"
            style={{ y: textY, opacity: textOpacity }}
          >
            <span className="text-[11px] font-semibold text-brand-red tracking-[0.15em] uppercase mb-6 drop-shadow-md">
              CELEBRITIES · CONTENT · CULTURE · RESULTS
            </span>
            
            <h1 className="text-[12vw] md:text-[120px] font-display text-white leading-[0.95] tracking-[-0.02em] max-w-6xl flex flex-wrap justify-center gap-x-4 mb-8 drop-shadow-2xl">
              {h1Text.map((word, i) => (
                <div key={i} className="overflow-hidden">
                  <div>
                    {word}
                  </div>
                </div>
              ))}
            </h1>
            
            <p className="text-[18px] text-white font-body max-w-[600px] mx-auto drop-shadow-lg">
              20 years. Countless campaigns. One relentless pursuit — turning brands into cultural moments.
            </p>
          </motion.div>
        </div>
      </div>

      <WorkGrid />

      <section className="bg-[#0D0D0D] py-32 px-5 md:px-10" ref={statsRef}>
        <div className="max-w-7xl mx-auto flex flex-col gap-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
            {[
              { num: 20, suffix: "+", label: "Years in Business" },
              { num: 500, suffix: "+", label: "Campaigns Delivered" },
              { num: 200, suffix: "+", label: "Celebrity Partnerships" },
              { num: 2, suffix: "×", label: "ET Excellence Award" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                className="flex flex-col gap-2"
                initial={{ opacity: 0, y: 40 }}
                animate={statsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              >
                <div className="text-[64px] md:text-[80px] font-display text-brand-red leading-none">
                  {statsInView ? <AnimatedNumber value={stat.num} /> : "0"}{stat.suffix}
                </div>
                <div className="text-[14px] text-[#888] font-body uppercase tracking-[0.05em]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
          
          <div className="w-full h-[1px] bg-[#1A1A1A]" />
          
          <motion.h2 
            className="text-[40px] md:text-[56px] font-display text-white text-center max-w-4xl mx-auto leading-tight"
            initial={{ opacity: 0 }}
            animate={statsInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            "From boardrooms to blockbusters — we bridge brands and culture."
          </motion.h2>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}
