import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { IMAGEKIT_URL } from '../config.ts'

const variants = [
  {
    id: '01',
    name: 'Cinematic',
    desc: 'Dark. Dramatic. Cinematic scroll storytelling.',
    route: '/v1'
  },
  {
    id: '02',
    name: 'Editorial',
    desc: 'Minimal. Editorial. Precision-crafted grid layout.',
    route: '/v2'
  },
  {
    id: '03',
    name: 'Electric',
    desc: 'Electric. Neon. High-energy immersive experience.',
    route: '/v3'
  }
];

export function VariantSelector() {
  return (
    <div className="min-h-screen bg-[#080808] flex flex-col items-center justify-center p-5">
      <motion.img 
        src={IMAGEKIT_URL + '/logo-white.png'} 
        alt="Go Fish Logo" 
        className="h-[60px] w-auto object-contain mb-20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      />
      
      <motion.span 
        className="text-[11px] font-semibold text-brand-red tracking-[0.15em] uppercase mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Choose Your Experience
      </motion.span>
      
      <div className="flex flex-col md:flex-row gap-6 w-full max-w-5xl mb-8">
        {variants.map((v, i) => (
          <Link to={v.route} key={v.id} className="flex-1 block outline-none">
            <motion.div 
              className="h-[280px] border border-[rgba(255,255,255,0.08)] rounded-2xl p-8 flex flex-col justify-between group transition-colors duration-300"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.2, ease: "easeOut" }}
              whileHover={{ 
                scale: 1.02, 
                backgroundColor: '#111111',
              }}
            >
              <span className="text-[48px] font-display text-[#1A1A1A] group-hover:text-brand-red transition-colors duration-300">
                {v.id}
              </span>
              <div>
                <h3 className="text-[32px] font-display text-white mb-2">{v.name}</h3>
                <p className="text-[13px] text-[#555] font-body">{v.desc}</p>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
      
      <motion.p 
        className="text-[13px] text-[#444] font-body text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Each homepage is a unique creative direction for Go Fish Entertainment.
      </motion.p>
    </div>
  );
}
