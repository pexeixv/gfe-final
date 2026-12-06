import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CTASection } from '../components/sections/CTASection';
import { WorkGrid } from '../components/sections/WorkGrid';
import { YouTubeBackground } from '../components/ui/YouTubeBackground';
import { Star, Film, Radio, Megaphone, Trophy } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export function HomeV2() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  const videoBrightness = useTransform(scrollY, [0, 20], [1, 0.3]);
  const textY = useTransform(scrollY, [0, 20], [20, 0]);
  const textOpacity = useTransform(scrollY, [0, 20], [0, 1]);

  const h1Lines = ["Entertainment", "Reimagined."];

  const servicesRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: servicesProgress } = useScroll({
    target: servicesRef,
    offset: ["start center", "end end"]
  });

  return (
    <div className="bg-[#080808]">
      <Navbar />

      <div ref={heroRef} className="h-[150vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
          <motion.div className="absolute inset-0" style={{ filter: useTransform(videoBrightness, v => `brightness(${v})`) }}>
            <YouTubeBackground videoId="I8zxNbUDGCA" />
          </motion.div>

          <motion.div className="absolute inset-0 z-0 bg-gradient-to-b from-black/20 to-black/80 pointer-events-none" style={{ opacity: textOpacity }} />

          <motion.div 
            className="absolute inset-x-0 bottom-0 top-[20%] max-w-7xl mx-auto px-5 xl:px-8 z-20 flex flex-col justify-between pb-24 pointer-events-none"
            style={{ y: textY, opacity: textOpacity }}
          >
            <div>
              <span className="text-[11px] text-[#ccc] font-semibold tracking-[0.15em] uppercase drop-shadow">EST. 2003 · MUMBAI, INDIA</span>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-end gap-12">
              <h1 className="text-[14vw] md:text-[10vw] font-display text-white leading-none tracking-[-0.01em] drop-shadow-2xl">
                {h1Lines.map((line, i) => (
                  <div key={i} className="overflow-hidden flex">
                    {line.split('').map((char, j) => (
                      <span key={j} className="inline-block">
                        {char === " " ? "\u00A0" : char}
                      </span>
                    ))}
                  </div>
                ))}
              </h1>

              <p className="text-[16px] text-white/90 font-body max-w-[320px] mb-4 drop-shadow-lg">
                Go Fish is where celebrity meets strategy. We don't just place brands in culture — we make them part of it.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <WorkGrid />

      <section ref={servicesRef} className="py-32 px-5 xl:px-8 max-w-7xl mx-auto relative hidden md:block" style={{ minHeight: '150vh' }}>
        <div className="grid grid-cols-12 gap-12 relative h-full">
          {/* Left Column - Sticky */}
          <div className="col-span-5 relative">
            <div className="sticky top-[20vh]">
              <h2 className="text-[56px] font-display text-white mb-6">What We Do</h2>
              <p className="text-[16px] text-[#888] font-body max-w-md">
                Five disciplines. One integrated engine. All aimed at one thing — results that matter.
              </p>
            </div>
            
            <div className="absolute top-0 right-0 w-[2px] h-full bg-[#1A1A1A]">
               <motion.div 
                 className="w-full bg-brand-red origin-top"
                 style={{ height: useTransform(servicesProgress, [0, 1], ["0%", "100%"]) }}
               />
            </div>
          </div>

          {/* Right Column */}
          <div className="col-span-7 flex flex-col pt-[10vh] pb-[20vh]">
            {[
              { icon: Star, title: "Celebrity Engagement", desc: "Authentic partnerships with India's most influential celebrities across film, sports, and music." },
              { icon: Film, title: "Content & AD Film Production", desc: "From concept to cut — cinematic campaigns built to stop the scroll and own the screen." },
              { icon: Radio, title: "Media Consulting", desc: "Strategic media counsel that positions brands at the intersection of culture and commerce." },
              { icon: Megaphone, title: "PR & Communications", desc: "Narratives that protect, promote, and propel — across editorial, digital, and broadcast." },
              { icon: Trophy, title: "Entertainment & Sports Partnerships", desc: "From IPL dugouts to red carpets — we place your brand where the cameras never look away." }
            ].map((service, i) => (
              <ServiceRow key={i} Object={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Services Fallback */}
      <section className="py-20 px-5 md:hidden">
        <h2 className="text-[48px] font-display text-white mb-4">What We Do</h2>
        <p className="text-[16px] text-[#888] font-body mb-10">
          Five disciplines. One integrated engine. All aimed at one thing — results that matter.
        </p>
        <div className="flex flex-col gap-6">
          {[
              { icon: Star, title: "Celebrity Engagement", desc: "Authentic partnerships with India's most influential celebrities across film, sports, and music." },
              { icon: Film, title: "Content & AD Film Production", desc: "From concept to cut — cinematic campaigns built to stop the scroll and own the screen." },
              { icon: Radio, title: "Media Consulting", desc: "Strategic media counsel that positions brands at the intersection of culture and commerce." },
              { icon: Megaphone, title: "PR & Communications", desc: "Narratives that protect, promote, and propel — across editorial, digital, and broadcast." },
              { icon: Trophy, title: "Entertainment & Sports Partnerships", desc: "From IPL dugouts to red carpets — we place your brand where the cameras never look away." }
            ].map((service, i) => (
            <div key={i} className="flex flex-col gap-3 pb-6 border-b border-[#1A1A1A]">
              <service.icon className="text-brand-red w-8 h-8" />
              <h3 className="text-[24px] font-display text-white">{service.title}</h3>
              <p className="text-[14px] text-[#888] font-body">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}

function ServiceRow({ Object }: { Object: any }) {
  const [ref, inView] = useInView();
  
  return (
    <motion.div 
      ref={ref}
      className="h-[160px] border-b border-[rgba(255,255,255,0.06)] flex items-center px-6 group transition-colors duration-300 hover:bg-[#111111]"
      initial={{ x: 80, opacity: 0 }}
      animate={inView ? { x: 0, opacity: 1 } : { x: 80, opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="grid grid-cols-12 gap-6 w-full items-center">
        <div className="col-span-1">
          <Object.icon className="text-brand-red w-8 h-8 transform origin-center transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6" />
        </div>
        <div className="col-span-4">
          <h3 className="text-[28px] font-display text-white group-hover:text-brand-red transition-colors">{Object.title}</h3>
        </div>
        <div className="col-span-7">
          <p className="text-[15px] text-[#888] font-body">
            {Object.desc}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
