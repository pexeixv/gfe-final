import { motion } from 'motion/react';
import { useInView } from '../../hooks/useInView';
import { staggerContainer, fadeUp } from '../../lib/animations';
import { Award, Users, Clock } from 'lucide-react';

export function CTASection() {
  const [ref, inView] = useInView();

  return (
    <section className="relative w-full bg-[#0A0A0A] py-32 overflow-hidden flex flex-col items-center justify-center px-5" ref={ref}>
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: [
            'radial-gradient(ellipse at 40% 40%, rgba(232,35,42,0.12) 0%, transparent 70%)',
            'radial-gradient(ellipse at 60% 60%, rgba(232,35,42,0.12) 0%, transparent 70%)',
            'radial-gradient(ellipse at 40% 40%, rgba(232,35,42,0.12) 0%, transparent 70%)',
          ]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
      
      <motion.div 
        className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        <motion.span variants={fadeUp} className="text-[11px] font-semibold text-brand-red tracking-[0.15em] uppercase mb-4">
          Ready to Make Noise?
        </motion.span>
        
        <h2 className="text-[56px] md:text-[72px] font-display text-white leading-[1.05] tracking-[-0.01em] mb-6">
          <motion.div variants={fadeUp}>Let's Build Something</motion.div>
          <motion.div variants={fadeUp}>The Culture Won't Forget.</motion.div>
        </h2>

        <motion.p variants={fadeUp} className="text-[16px] text-[#888] font-body max-w-[520px] mb-12">
          From your first brief to the final cut — we move fast, we move smart, and we make it matter.
        </motion.p>
        
        <motion.button 
          variants={fadeUp}
          className="relative overflow-hidden bg-gradient-to-br from-brand-red to-[#FF6B35] text-white font-display text-2xl tracking-wide px-12 py-5 rounded-full group"
          whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(232,35,42,0.5)' }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="relative z-10">Start Your Campaign</span>
        </motion.button>
        
        <div className="flex flex-wrap justify-center gap-4 mt-16">
          {[
            { icon: Award, text: "ET Excellence Award × 2" },
            { icon: Users, text: "200+ Celebrities Worked With" },
            { icon: Clock, text: "20+ Years in Entertainment" },
          ].map((item, i) => (
            <motion.div 
              key={i}
              variants={fadeUp}
              className="flex items-center gap-2 bg-[#333] rounded-full px-5 py-2"
            >
              <item.icon size={16} className="text-[#888]" />
              <span className="text-[13px] text-[#ddd] font-body">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
