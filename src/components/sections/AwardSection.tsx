import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { IMAGEKIT_URL } from '../../config';
import { Award, Sparkles } from 'lucide-react';

export function AwardSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [50, 0, -50]);

  return (
    <section 
      ref={containerRef}
      className="bg-[#080808] py-20 md:py-32 px-5 md:px-8 w-full overflow-hidden flex flex-col justify-center items-center relative"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#E8293B] opacity-[0.04] blur-[150px] rounded-full pointer-events-none" />
      
      {/* Creative Award Header Mention */}
      <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-red/10 border border-brand-red/20 text-brand-red text-xs uppercase tracking-[0.2em] font-semibold mb-5 shadow-[0_0_20px_rgba(232,35,42,0.15)]"
        >
          <Award size={14} />
          <span>Industry Recognition</span>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-2xl sm:text-3xl md:text-5xl font-display font-medium text-white/95 leading-[1.3] tracking-tight"
        >
          Recognised by the <span className="text-white font-semibold">Economic Times</span> for <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-brand-red font-semibold">Leadership Excellence</span> in Celebrity Engagement &amp; Entertainment Marketing for two Consecutive years ( 2024 and 2025).
        </motion.h2>
      </div>

      <motion.div 
        style={{ scale, opacity, y }}
        className="w-full max-w-[1200px] relative rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/50 z-10 pointer-events-none opacity-40" />
        <div className="absolute inset-0 bg-gradient-r from-[#080808]/80 via-transparent to-[#080808]/80 z-10 pointer-events-none hidden md:block" />
        
        <img 
          src={`${IMAGEKIT_URL}award.png?tr=w-1600,q-90`}
          alt="Leadership Excellence in Celebrity Engagement & Entertainment Marketing - Economic Times Award"
          className="hidden w-full h-auto object-cover relative z-0 transform hover:scale-105 transition-transform duration-1000 ease-out"
          draggable={false}
          referrerPolicy="no-referrer"
        />
        
        <div className="absolute inset-0 border-[1px] border-white/10 rounded-[2rem] md:rounded-[3rem] z-20 pointer-events-none" />
      </motion.div>

      {/* 3-Column Responsive Awards Showcase */}
      <div className="w-full max-w-[1200px] mt-8 md:mt-14">
        <div className="flex flex-wrap items-stretch justify-center gap-6 md:gap-8">
          {[
            {
              src: `${IMAGEKIT_URL}award1.png?tr=w-800,q-90`,
              alt: 'Economic Times Leadership Award 1',
            },
            // {
            //   src: `${IMAGEKIT_URL}award2.png?tr=w-800,q-90`,
            //   alt: 'Economic Times Leadership Award 2',
            // },
            {
              src: `${IMAGEKIT_URL}award3.png?tr=w-800,q-90`,
              alt: 'Economic Times Leadership Award 3',
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 * index }}
              className="flex-1 min-w-[280px] max-w-full md:max-w-[calc(33.333%-1.5rem)] rounded-2xl md:rounded-3xl bg-white/[0.02] border border-white/10 hover:border-brand-red/40 p-4 md:p-6 flex items-center justify-center overflow-hidden transition-all duration-500 hover:shadow-[0_10px_35px_rgba(232,35,42,0.12)] group relative"
            >
              <div className="w-full h-full flex items-center justify-center min-h-[260px] md:min-h-[340px]">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-auto max-h-[380px] object-contain rounded-xl transform group-hover:scale-[1.03] transition-transform duration-500"
                  draggable={false}
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
