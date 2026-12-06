import { useState } from 'react';
import { motion } from 'motion/react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CoverFlowCarousel } from '../components/sections/CoverFlowCarousel';
import { WorkGrid } from '../components/sections/WorkGrid';
import { Layers, LayoutGrid } from 'lucide-react';

export function Work() {
  const [viewMode, setViewMode] = useState<'coverflow' | 'grid'>('coverflow');

  return (
    <div className="min-h-screen bg-[#080808] text-white selection:bg-brand-red selection:text-white">
      <Navbar />

      {/* Page Header */}
      <section className="relative pt-36 pb-8 md:pt-44 md:pb-12 px-5 md:px-8 max-w-7xl mx-auto text-center">
        <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-brand-red/10 via-transparent to-transparent pointer-events-none blur-3xl" />
        
        <div className="relative z-10 flex flex-col items-center">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-red text-xs md:text-sm uppercase tracking-[0.25em] font-semibold mb-3 block"
          >
            Selected Portfolio &amp; Case Studies
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-display font-medium tracking-tight mb-4"
          >
            Our <span className="text-brand-red">Work</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 font-body text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Over 20 years of creating impactful brand experiences, high-profile celebrity engagements, and content that drives influence.
          </motion.p>

          {/* View Mode Toggle */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 }}
            className="inline-flex items-center p-1 rounded-full bg-white/[0.05] border border-white/10 backdrop-blur-md"
          >
            <button
              onClick={() => setViewMode('coverflow')}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs md:text-sm font-body tracking-wider transition-all duration-300 ${
                viewMode === 'coverflow'
                  ? 'bg-brand-red text-white shadow-[0_0_15px_rgba(232,35,42,0.4)] font-medium'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Layers size={15} />
              <span>Cover Flow</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs md:text-sm font-body tracking-wider transition-all duration-300 ${
                viewMode === 'grid'
                  ? 'bg-brand-red text-white shadow-[0_0_15px_rgba(232,35,42,0.4)] font-medium'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <LayoutGrid size={15} />
              <span>Grid View</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Main Work Display */}
      <main className="relative z-10 min-h-[600px]">
        {viewMode === 'coverflow' ? (
          <CoverFlowCarousel />
        ) : (
          <WorkGrid hasFilters={true} />
        )}
      </main>

      <Footer />
    </div>
  );
}
