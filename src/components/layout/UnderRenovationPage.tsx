import { motion } from 'motion/react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Link } from 'react-router-dom';
import { ArrowRight, Hammer, Mail, Phone } from 'lucide-react';

interface UnderRenovationPageProps {
  pageName: string;
  category?: string;
}

export function UnderRenovationPage({ pageName, category = "SECTION" }: UnderRenovationPageProps) {
  return (
    <div className="bg-[#080808] min-h-screen text-white flex flex-col justify-between selection:bg-brand-red selection:text-white">
      <Navbar />

      <main className="flex-1 flex flex-col justify-center items-center px-5 py-32 md:py-48 text-center relative overflow-hidden">
        {/* Ambient Red Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-red/10 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="max-w-3xl mx-auto relative z-10 flex flex-col items-center">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs uppercase tracking-[0.22em] font-semibold mb-6 shadow-[0_0_20px_rgba(245,158,11,0.15)]"
          >
            <Hammer size={14} className="animate-pulse" />
            <span>{category} · UNDER RENOVATION</span>
          </motion.div>

          {/* Page context */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/40 font-display uppercase tracking-widest text-sm md:text-base mb-2"
          >
            {pageName}
          </motion.h2>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-4xl sm:text-6xl md:text-7xl font-display font-medium text-white tracking-tight leading-none mb-6"
          >
            Under Renovation
          </motion.h1>

          {/* Message */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-white/70 font-body text-base md:text-xl leading-relaxed max-w-2xl mb-10"
          >
            We are currently upgrading this section.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-center gap-4 mb-12"
          >
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(232,35,42,0.4)' }}
                whileTap={{ scale: 0.98 }}
                className="bg-brand-red text-white text-xs md:text-sm font-semibold uppercase tracking-[0.12em] px-8 py-4 rounded-full flex items-center gap-2 shadow-lg"
              >
                <span>Contact Our Team</span>
                <ArrowRight size={16} />
              </motion.button>
            </Link>

            <Link to="/">
              <motion.button
                whileHover={{ scale: 1.04, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
                whileTap={{ scale: 0.98 }}
                className="bg-white/5 border border-white/15 text-white/90 text-xs md:text-sm font-semibold uppercase tracking-[0.12em] px-8 py-4 rounded-full transition-colors"
              >
                Return to Homepage
              </motion.button>
            </Link>
          </motion.div>

          {/* Quick contact strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs text-white/50 border-t border-white/10 pt-8"
          >
            <a 
              href="mailto:info@gofish.co.in" 
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail size={14} className="text-brand-red" />
              <span>info@gofish.co.in</span>
            </a>
            <div className="w-1 h-1 rounded-full bg-white/20 hidden sm:block" />
            <a 
              href="tel:+919082395576" 
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone size={14} className="text-brand-red" />
              <span>+91 9082395576</span>
            </a>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
