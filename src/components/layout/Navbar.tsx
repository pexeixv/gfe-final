import { motion, useScroll, useTransform } from 'motion/react';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IMAGEKIT_URL } from '../../config.ts'

const navLinks = [
  { name: 'Work', href: '/work' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Clients', href: '/clients' },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const backgroundColor = useTransform(scrollY, [0, 60], ['rgba(8, 8, 8, 0)', 'rgba(8, 8, 8, 0.96)']);
  const backdropFilter = useTransform(scrollY, [0, 60], ['blur(0px)', 'blur(20px)']);
  const borderBottom = useTransform(
    scrollY,
    [0, 60],
    ['1px solid rgba(255, 255, 255, 0)', '1px solid rgba(255, 255, 255, 0.08)']
  );

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-[100] px-5 xl:px-8 py-3.5 sm:py-4 flex items-center justify-between"
        style={{
          backgroundColor,
          backdropFilter,
          borderBottom,
        }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      >
        <Link to="/" className="z-10 flex items-center">
          <img 
            src={IMAGEKIT_URL + 'logo-white.png'}
            alt="Go Fish Logo" 
            className="h-[56px] sm:h-[68px] md:h-[84px] lg:h-[96px] w-auto object-contain transition-transform duration-300 hover:scale-[1.02]" 
            draggable={false}
          />
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.name}
              to={link.href}
              className="relative text-white text-[13px] font-medium uppercase tracking-[0.08em] group block"
            >
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="flex flex-col"
              >
                {link.name}
                <motion.span
                  className="absolute -bottom-1 left-0 w-full h-[1px] bg-brand-red origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </Link>
          ))}
        </div>

        <Link to="/contact" className="hidden md:block">
          <motion.button
            className="bg-brand-red text-white text-[13px] font-medium uppercase tracking-[0.08em] px-6 py-2.5 rounded-full"
            whileHover={{ 
              scale: 1.04, 
              boxShadow: '0 0 30px rgba(232,35,42,0.4)',
              backgroundColor: '#FF3B3B'
            }}
            whileTap={{ scale: 0.98 }}
          >
            Contact Us &rarr;
          </motion.button>
        </Link>

        <button 
          className="md:hidden text-white z-10 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Menu size={24} />
        </button>
      </motion.nav>

      {mobileMenuOpen && (
        <motion.div
          className="fixed inset-0 bg-[#080808] z-[90] flex flex-col items-center justify-center gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {navLinks.map((link, i) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={link.href}
                className="text-white text-3xl font-display uppercase tracking-wider block"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            </motion.div>
          ))}
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
            <motion.button
              className="mt-4 bg-brand-red text-white text-sm font-medium uppercase tracking-wider px-8 py-4 rounded-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.1 }}
            >
              Contact Us &rarr;
            </motion.button>
          </Link>
        </motion.div>
      )}
    </>
  );
}
