import { motion } from 'motion/react';

export interface Brand {
  name: string;
  imageUrl: string;
}

export const brands: Brand[] = [
  { name: 'Indian Racing Festival', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/irf.png' },
  { name: 'Home Centre', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/homecenter.png' },
  { name: 'Formula E', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/formula-e.png' },
  { name: 'Lloyd', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/lloyd.png' },
  { name: 'Radico Khaitan', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/radico.png' },
  { name: 'Tupperware', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/tupperware.png' },
  { name: 'Trident Group', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/trident.png' },
  { name: 'Asus', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/asus.png' },
  { name: 'Philips', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/philips.png' },
  { name: 'Havells', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/havells.png' },
  { name: 'Kabuni', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/kabuni.png' },
  { name: 'Tag Heuer', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/tag-heuer.png' },


  { name: 'Air India', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/air-india.png' },
  { name: 'Calsberg', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/calsberg.png' },
  { name: 'Dairy Milk', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/dairy-milk.png' },
  { name: 'Mitsubishi', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/mitsubishi.png' },
  { name: 'Volvo', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/volvo.png' },
  { name: 'Airtel', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/airtel.png' },
  { name: 'Ceat', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/ceat.png' },
  { name: 'Duracell', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/duracell.png' },
  { name: 'Mountain Dew', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/mountain-dew.png' },
  { name: 'Wave', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/wave.png' },
  { name: 'United Colors of Benetton', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/benetton.png' },
  { name: 'Colgate', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/colgate.png' },

  { name: 'Fila', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/fila.png' },
  { name: 'Reebok', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/reebok.png' },
  { name: 'Delhi Waveriders', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/waveriders.png' },
  { name: 'BMW', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/bmw.png' },
  { name: 'Cycle', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/cycle.png' },
  { name: 'Hero', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/hero.png' },
  { name: 'U Mumba', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/umumba.png' },
  { name: 'WWE', imageUrl: 'https://ik.imagekit.io/gfe/temp/brands/wwe.png' },
];

export function BrandLogosMarquee() {
  // Duplicate array for seamless infinite looping
  const marqueeList = [...brands, ...brands, ...brands];

  return (
    <section className="py-20 md:py-28 bg-[#080808] border-t border-b border-white/5 overflow-hidden relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-red/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-8 mb-10 text-center relative z-10">
        <span className="text-brand-red text-xs uppercase tracking-[0.25em] font-semibold mb-3 block">
          Trusted Brand Ecosystem
        </span>
        <h2 className="text-2xl md:text-4xl font-display font-medium text-white tracking-tight">
          Brands We’ve Empowered
        </h2>
      </div>

      {/* Infinite Marquee Track */}
      <div className="relative w-full overflow-hidden flex items-center">
        {/* Left & Right gradient masks for smooth fade edge */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-[#080808] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-[#080808] to-transparent z-20 pointer-events-none" />

        <motion.div
          className="flex items-center gap-6 whitespace-nowrap will-change-transform py-4"
          animate={{
            x: ['0%', '-33.333%'],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 35,
              ease: 'linear',
            },
          }}
        >
          {marqueeList.map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="inline-flex items-center justify-center shrink-0 group"
            >
              <div className="h-20 w-44 md:w-56 rounded-xl bg-white/[0.04] border border-white/10 hover:border-brand-red/40 hover:bg-white/[0.08] transition-all duration-300 flex items-center justify-center p-4">
                <img
                  src={`${brand.imageUrl}?tr=w-400,q-90,f-auto`}
                  alt={brand.name}
                  loading="lazy"
                  className="max-h-12 max-w-[140px] md:max-w-[160px] object-contain transition-all duration-300"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
