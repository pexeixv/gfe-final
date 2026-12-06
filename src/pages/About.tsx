import { motion } from 'motion/react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { useInView } from '../hooks/useInView';
import { staggerContainer, fadeUp, scaleIn } from '../lib/animations';
import { Award } from 'lucide-react';

const leaders = [
  {
    name: 'Mr. Sajjad Khan',
    role: 'Chairman',
    bio: 'His experience pans across continents thanks to the global assignments that he has handled over 50 years before co-founding Go Fish. He has a fabulous penchant of identifying a potential business opportunity & pursuing it to its fulfilment. Loves being around mother nature as & when he can, he escapes from his busy schedule. He is also an investor in real estate across India.',
    image: 'https://ik.imagekit.io/gfe/temp/leadership/sajjad-1.png?tr=h-400,q-90,f-auto',
  },
  {
    name: 'Mr. Sajay Moolankodan',
    role: 'Managing Director',
    bio: 'Co-founded Go Fish Entertainment at the age of 24, at a time when entrepreneurship was still a racepath. With a clear vision & relentless drive, he navigated the challenges of the evolving media landscape, steadily building Go Fish into one of the leading agencies in the entertainment marketing industry. His strategic leadership has been instrumental in forging strong brand & celebrity partnerships, ensuring Go Fish’s continued growth in this dynamic space.',
    image: 'https://ik.imagekit.io/gfe/temp/leadership/sajay-1.png?tr=h-400,q-90,f-auto',
  },
  {
    name: 'Mrs. Andaleeb Khan',
    role: 'Director',
    bio: 'Her association with the entertainment industry runs deep, as the only child of the late yesteryear Bollywood actress Kum Kum, while her work remains firmly behind the scenes. Co-founding Go Fish Entertainment at a young age, she has been instrumental in shaping its growth, driving all the high-impact celebrity collaborations and ensuring seamless brand partnerships.',
    image: 'https://ik.imagekit.io/gfe/temp/leadership/andaleeb-1.png?tr=h-400,q-90,f-auto',
  },
  {
    name: 'Mr. Mustafa Rangwala',
    role: 'Head of Business Development & Strategy',
    bio: 'Bringing over 16 years of expertise in business development & sales, he is instrumental in driving strategic growth, forging high-value client partnerships, nurturing long-term relationships, & leading impactful entertainment marketing initiatives.',
    image: 'https://ik.imagekit.io/gfe/temp/leadership/mustafa-1.png?tr=h-400,q-90,f-auto',
  },
];

export function About() {
  const [heroRef, heroInView] = useInView();
  const [overviewRef, overviewInView] = useInView();
  const [recRef, recInView] = useInView();
  const [teamRef, teamInView] = useInView();

  return (
    <div className="bg-[#080808] min-h-screen text-white">
      <Navbar />

      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="pt-32 pb-20 md:pt-48 md:pb-28 px-5 md:px-8 max-w-7xl mx-auto border-b border-white/5"
      >
        <motion.div
          initial="hidden"
          animate={heroInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="flex flex-col gap-6"
        >
          <motion.span 
            variants={fadeUp}
            className="text-brand-red text-xs md:text-sm font-semibold tracking-[0.25em] uppercase"
          >
            Who We Are
          </motion.span>
          <motion.h1 
            variants={fadeUp}
            className="text-4xl md:text-7xl font-display font-medium tracking-tight max-w-5xl leading-[1.1]"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white  to-brand-red ">
              Go Fish Group
            </span> is an integrated entertainment and brand solutions company.
          </motion.h1>
          <motion.p 
            variants={fadeUp}
            className="text-lg md:text-2xl text-white/70 font-body max-w-3xl leading-relaxed"
          >
            more than 20 year of creating impactful brand experiences that drive engagement, relevance and influence.
          </motion.p>
        </motion.div>
      </section>

      {/* Company Overview Section */}
      <section 
        ref={overviewRef}
        className="py-20 md:py-32 px-5 md:px-8 max-w-7xl mx-auto"
      >
        <motion.div
          initial="hidden"
          animate={overviewInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start"
        >
          <div className="lg:col-span-5">
            <motion.h2 
              variants={fadeUp}
              className="text-3xl md:text-5xl font-display font-medium tracking-tight sticky top-28"
            >
              Company <br className="hidden lg:block" />
              <span className="text-brand-red">Overview</span>
            </motion.h2>
          </div>
          
          <div className="lg:col-span-7 flex flex-col gap-8 text-base md:text-lg text-white/75 font-body leading-relaxed">
            <motion.p variants={fadeUp} className="text-xl md:text-2xl text-white font-medium leading-snug">
              We specialise in end to end solutions across Celebrity Engagement, Strategic Media Consulting, Sports and Entertainment Partnerships, Content and Advertising Film Production and PR and Communications.
            </motion.p>
            <motion.p variants={fadeUp}>
              What began as a bold bet on the entertainment marketing industry has grown into one of India's leading agencies in the space, built on strong brand and celebrity partnerships and a relentless focus on results.
            </motion.p>

            <motion.div 
              variants={fadeUp}
              className="grid grid-cols-2 gap-6 mt-6 border-t border-white/10 pt-8"
            >
              <div className="flex flex-col">
                <span className="text-3xl md:text-4xl font-display font-bold text-white">20+</span>
                <span className="text-xs uppercase tracking-widest text-white/40 mt-1">Years of Excellence</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl md:text-4xl font-display font-bold text-brand-red">5</span>
                <span className="text-xs uppercase tracking-widest text-white/40 mt-1">Integrated Service Lines</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Recognition Section */}
      <section 
        ref={recRef}
        className="py-16 md:py-24 px-5 md:px-8 bg-gradient-to-b from-white/[0.01] to-transparent border-y border-white/5"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            animate={recInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="flex flex-col items-center text-center max-w-4xl mx-auto"
          >
            <motion.div 
              variants={scaleIn}
              className="w-16 h-16 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center mb-6 text-brand-red"
            >
              <Award size={32} />
            </motion.div>
            
            <motion.span 
              variants={fadeUp}
              className="text-brand-red text-xs uppercase tracking-[0.25em] font-semibold mb-3"
            >
              Industry Recognition
            </motion.span>
            
            <motion.h2 
              variants={fadeUp}
              className="text-2xl md:text-5xl font-display font-medium tracking-tight mb-6 text-white leading-tight"
            >
              Recognised for Leadership Excellence in Celebrity Engagement &amp; Entertainment Marketing
            </motion.h2>

            <motion.div 
              variants={fadeUp}
              className="flex justify-center gap-4 mt-2"
            >
              <span className="px-6 py-2 bg-brand-red/10 text-brand-red border border-brand-red/20 rounded-full text-sm font-semibold tracking-wide">
                WINNER 2024
              </span>
              <span className="px-6 py-2 bg-brand-red/10 text-brand-red border border-brand-red/20 rounded-full text-sm font-semibold tracking-wide">
                WINNER 2025
              </span>
            </motion.div>

            <motion.p 
              variants={fadeUp}
              className="text-white/40 text-sm mt-8 max-w-md font-body"
            >
              Recognised by the Economic Times for Leadership Excellence in Celebrity Engagement &amp; Entertainment Marketing for two consecutive years (2024 and 2025).
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Leadership & Team Section - Flat without cards, hover effects, or badges */}
      <section 
        ref={teamRef}
        className="py-20 md:py-32 px-5 md:px-8 max-w-7xl mx-auto"
      >
        <motion.div
          initial="hidden"
          animate={teamInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="flex flex-col gap-14"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/5 pb-8">
            <div>
              <span className="text-brand-red text-xs uppercase tracking-[0.25em] font-semibold mb-2 block">
                Our Guiding Vision
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight">
                Leadership <span className="text-white/40">&amp;</span> Board
              </h2>
            </div>
            <p className="text-white/40 max-w-md font-body text-sm md:text-right">
              Strategic leaders bringing decades of experience and deep connections to entertainment, brand consulting, and global commerce.
            </p>
          </div>

          {/* Flat Team Showcase: Flat portraits with max height 100px, no cards, no hover effects, no badge */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {leaders.map((leader) => (
              <motion.div
                key={leader.name}
                variants={fadeUp}
                className="flex flex-col items-start"
              >
                {/* Flat Portrait with max height 100px */}
                <div className="mb-5">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    loading="lazy"
                    className="max-h-[200px] w-auto object-contain block"
                    style={{ maxHeight: '200px' }}
                  />
                </div>

                {/* Details Flat Below Image */}
                <div className="flex flex-col">
                  <span className="text-brand-red text-xs uppercase tracking-[0.22em] font-semibold mb-2 block">
                    {leader.role}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-medium text-white mb-3 tracking-tight">
                    {leader.name}
                  </h3>
                  <p className="text-white/75 font-body text-sm sm:text-base leading-relaxed">
                    {leader.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
