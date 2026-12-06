import { motion } from 'motion/react';
import { Instagram, Linkedin, Facebook, Youtube } from 'lucide-react';
import { useInView } from '../../hooks/useInView';
import { staggerContainer, fadeUp } from '../../lib/animations';
import { IMAGEKIT_URL } from '../../config.ts';

export function Footer() {
  const [ref, inView] = useInView("-50px");

  return (
    <motion.footer 
      ref={ref}
      className="bg-[#050505] border-t border-[rgba(255,255,255,0.05)] pt-20 px-5 xl:px-8 pb-6"
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={staggerContainer}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        
        <motion.div variants={fadeUp} className="flex flex-col gap-6">
          <img 
            src={IMAGEKIT_URL + 'logo-white.png'}
            alt="Go Fish Logo" 
            className="h-[90px] w-auto self-start object-contain mb-2" 
          />
          <p className="text-[14px] text-[#555] font-body">Celebrities. Content. Culture. Results.</p>
          <div className="flex gap-4 mt-2">
            {[
              { icon: Instagram, href: 'https://www.instagram.com/gofishentertainment/' },
              { icon: Facebook, href: 'https://www.facebook.com/gofishentertainment/' },
              { icon: Youtube, href: 'https://www.youtube.com/gofishentertainment' },
              { icon: Linkedin, href: 'https://www.linkedin.com/company/go-fish-entertainment-pvt-ltd' }
            ].map(({ icon: Icon, href }, i) => (
              <motion.a 
                key={i} 
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#555] hover:text-brand-red transition-colors"
                whileHover={{ scale: 1.2 }}
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="flex flex-col gap-4">
          <span className="text-[11px] font-semibold text-brand-red tracking-[0.15em] uppercase">Services</span>
          <div className="flex flex-col gap-3">
            {['Celebrity Engagement', 'Content Production', 'AD Films', 'PR & Comms', 'Media Consulting', 'Sports Partnerships'].map((item) => (
              <motion.a 
                key={item} 
                href="/services" 
                className="text-[13px] text-[#666] font-body hover:text-white inline-block w-fit"
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="flex flex-col gap-4">
          <span className="text-[11px] font-semibold text-brand-red tracking-[0.15em] uppercase">Company</span>
          <div className="flex flex-col gap-3">
            {['About Us', 'Our Work', 'The Team', 'Awards', 'Ideas & Insights', 'Careers'].map((item) => (
              <motion.a 
                key={item} 
                href="#" 
                className="text-[13px] text-[#666] font-body hover:text-white inline-block w-fit"
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="flex flex-col gap-4">
          <span className="text-[11px] font-semibold text-brand-red tracking-[0.15em] uppercase">Get In Touch</span>
          <div className="flex flex-col gap-3 text-[13px] text-[#666] font-body">
            <p>505, Savoy Chambers, Santacruz West, Mumbai</p>
            <a href="mailto:info@gofish.co.in" className="hover:text-brand-red hover:underline inline-block w-fit">info@gofish.co.in</a>
            <a href="tel:+919082395576" className="hover:text-brand-red hover:underline inline-block w-fit">+91 9082395576</a>
            <p className="text-[#444]">Mon–Fri, 10am – 7pm IST</p>
          </div>
        </motion.div>
      </div>

      <motion.div 
        variants={fadeUp}
        className="max-w-7xl mx-auto w-full border-t border-[rgba(255,255,255,0.04)] mt-16 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[12px] text-[#333] font-body"
      >
        <p>© 2024 Go Fish Entertainment Pvt. Ltd. All rights reserved.</p>
        <p>CIN: U92120MH2007PTC172392 | GST: 27AACCG8953D1ZI</p>
      </motion.div>
    </motion.footer>
  );
}

