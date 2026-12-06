import { motion, animate } from 'motion/react';
import { useRef, useEffect } from 'react';
import { useInView } from '../../hooks/useInView';
  const [statsRef, statsInView] = useInView("-100px");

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

export const StatsSection = () =>{
  return (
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
  )
}