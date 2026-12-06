import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { useInView } from '../hooks/useInView';
import { staggerContainer, fadeUp } from '../lib/animations';
import { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  Instagram, 
  Facebook, 
  Youtube, 
  Linkedin, 
  Briefcase, 
  Building2, 
  ExternalLink,
  Navigation,
  FileCheck
} from 'lucide-react';

export function Contact() {
  const [heroRef, heroInView] = useInView("-100px");
  const [contentRef, contentInView] = useInView("-100px");

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const services = [
    'Celebrity Engagement',
    'Media Consulting',
    'Sports Partnerships',
    'Content & Ad Films',
    'PR & Communications'
  ];

  const socialLinks = [
    { 
      name: 'Instagram', 
      label: 'IG', 
      icon: Instagram, 
      href: 'https://www.instagram.com/gofishentertainment/', 
      color: 'hover:text-[#E4405F]' 
    },
    { 
      name: 'Facebook', 
      label: 'FB', 
      icon: Facebook, 
      href: 'https://www.facebook.com/gofishentertainment/', 
      color: 'hover:text-[#1877F2]' 
    },
    { 
      name: 'YouTube', 
      label: 'YT', 
      icon: Youtube, 
      href: 'https://www.youtube.com/gofishentertainment', 
      color: 'hover:text-[#FF0000]' 
    },
    { 
      name: 'LinkedIn', 
      label: 'IN', 
      icon: Linkedin, 
      href: 'https://www.linkedin.com/company/go-fish-entertainment-pvt-ltd', 
      color: 'hover:text-[#0A66C2]' 
    }
  ];

  const toggleService = (service: string) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter(s => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    // Simulate high-quality network delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      // Reset form
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
      setSelectedServices([]);
    }, 1800);
  };

  const googleMapsUrl = "https://maps.app.goo.gl/k97y7C8zPfGChtiz7";

  return (
    <div className="min-h-screen bg-[#080808] text-white selection:bg-brand-red selection:text-white overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative pt-36 pb-16 md:pt-48 md:pb-24 px-5 md:px-8 max-w-7xl mx-auto flex flex-col justify-center border-b border-white/5"
      >
        <div className="absolute inset-x-0 top-0 h-[500px] bg-gradient-to-b from-brand-red/5 to-transparent pointer-events-none blur-3xl" />
        
        <motion.div
          initial="hidden"
          animate={heroInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="relative z-10 text-center max-w-4xl mx-auto"
        >
          <motion.span 
            variants={fadeUp}
            className="text-brand-red text-xs md:text-sm uppercase tracking-[0.25em] font-semibold mb-4 block"
          >
            Connect With Us
          </motion.span>
          
          {/* Main Headline: Period removed and padding added to prevent clipping of letter 't' in Next */}
          <motion.h1 
            variants={fadeUp}
            className="text-4xl md:text-7xl font-display font-medium tracking-tight leading-none mb-6"
          >
            Let's Shape What's{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-brand-red pr-2 inline-block">
              Next
            </span>
          </motion.h1>

          {/* Subtitle with exact requested title casing */}
          <motion.p 
            variants={fadeUp}
            className="text-lg md:text-2xl text-white/70 font-body leading-relaxed max-w-3xl mx-auto font-light mb-6"
          >
            Partner with Go Fish Group to Amplify your Brand’s Story through Celebrities, Content, Media, Entertainment and Sports.
          </motion.p>

          {/* Social Follow Us Strip with verified URLs */}
          <motion.div 
            variants={fadeUp}
            className="flex flex-wrap items-center justify-center gap-3 mt-8 pt-8 border-t border-white/10"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-white/40 font-semibold mr-2">
              Follow Us:
            </span>
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 text-white/80 hover:border-brand-red/40 hover:bg-white/[0.06] transition-all duration-300 ${item.color}`}
                  whileHover={{ y: -2, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={14} />
                  <span className="text-xs font-semibold tracking-wider font-mono">{item.label}</span>
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* Main Content Section */}
      <section 
        ref={contentRef}
        className="py-16 md:py-24 px-5 md:px-8 max-w-7xl mx-auto flex flex-col gap-20"
      >
        {/* Top Split: Direct Communications & Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          
          {/* Direct Channels Column */}
          <motion.div 
            initial="hidden"
            animate={contentInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div>
              <span className="text-brand-red text-xs uppercase tracking-[0.25em] font-semibold mb-2 block">Direct Channels</span>
              <h2 className="text-3xl md:text-4xl font-display font-medium tracking-tight mb-2">Contact Information</h2>
              <p className="text-white/50 font-body text-sm leading-relaxed">
                Reach out to our leadership, brand consulting, and production teams.
              </p>
            </div>

            {/* Core Communications Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Email Card */}
              <motion.div 
                variants={fadeUp}
                className="p-5 rounded-xl bg-[#111] border border-white/5 hover:border-brand-red/30 transition-all duration-300 flex flex-col gap-2 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-brand-red/10 border border-brand-red/20 text-brand-red flex items-center justify-center shrink-0 group-hover:bg-brand-red group-hover:text-white transition-all duration-300">
                    <Mail size={16} />
                  </div>
                  <span className="text-xs uppercase tracking-wider text-white/40 font-semibold">General Inquiries</span>
                </div>
                <a href="mailto:info@gofish.co.in" className="text-white group-hover:text-brand-red transition-colors font-medium font-body text-sm mt-1">
                  info@gofish.co.in
                </a>
              </motion.div>

              {/* Boardline Card */}
              <motion.div 
                variants={fadeUp}
                className="p-5 rounded-xl bg-[#111] border border-white/5 hover:border-brand-red/30 transition-all duration-300 flex flex-col gap-2 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-brand-red/10 border border-brand-red/20 text-brand-red flex items-center justify-center shrink-0 group-hover:bg-brand-red group-hover:text-white transition-all duration-300">
                    <Phone size={16} />
                  </div>
                  <span className="text-xs uppercase tracking-wider text-white/40 font-semibold">Boardline</span>
                </div>
                <a href="tel:+919082395576" className="text-white group-hover:text-brand-red transition-colors font-medium font-body text-sm mt-1">
                  +91 9082395576
                </a>
              </motion.div>

              {/* Careers Card (Updated from Careers & Talent to Careers) */}
              <motion.div 
                variants={fadeUp}
                className="p-5 rounded-xl bg-[#111] border border-white/5 hover:border-brand-red/30 transition-all duration-300 flex flex-col gap-2 group sm:col-span-2"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-brand-red/10 border border-brand-red/20 text-brand-red flex items-center justify-center shrink-0 group-hover:bg-brand-red group-hover:text-white transition-all duration-300">
                    <Briefcase size={16} />
                  </div>
                  <span className="text-xs uppercase tracking-wider text-white/40 font-semibold">Careers</span>
                </div>
                <p className="text-white/70 font-body text-xs md:text-sm">
                  For Career: Kindly mail your resume to{' '}
                  <a href="mailto:career@gofish.co.in" className="text-brand-red hover:underline font-medium">
                    career@gofish.co.in
                  </a>
                </p>
              </motion.div>

              {/* Business Hours Card */}
              <motion.div 
                variants={fadeUp}
                className="p-5 rounded-xl bg-[#111] border border-white/5 flex flex-col gap-2 sm:col-span-2"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 text-white/40 flex items-center justify-center shrink-0">
                    <Clock size={16} />
                  </div>
                  <span className="text-xs uppercase tracking-wider text-white/40 font-semibold">Business Hours</span>
                </div>
                <p className="text-white/80 font-body text-sm font-medium">
                  Monday to Friday — 10:00 AM to 7:00 PM IST
                </p>
              </motion.div>

            </div>
          </motion.div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={contentInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="p-8 md:p-12 rounded-2xl bg-[#111] border border-white/5 relative overflow-hidden"
            >
              {/* Submission success animation overlay */}
              <AnimatePresence>
                {submitted && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 bg-[#111] z-20 flex flex-col items-center justify-center text-center p-8 gap-4"
                  >
                    <CheckCircle2 className="text-brand-red w-16 h-16 animate-bounce" />
                    <h3 className="text-2xl md:text-3xl font-display font-medium">Inquiry Dispatched</h3>
                    <p className="text-white/60 font-body text-sm md:text-base max-w-md leading-relaxed">
                      Thank you for contacting Go Fish Group. Our strategic advisory team will review your requirements and reach out to you promptly.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="mt-4 px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold uppercase tracking-wider rounded-full transition-colors duration-200"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <h3 className="text-xl md:text-2xl font-display font-medium mb-1">Send an Inquiry</h3>
                  <p className="text-white/40 font-body text-xs md:text-sm">Please fill out the details below to initiate consulting.</p>
                </div>

                {/* Form Inputs */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/60 text-xs font-semibold uppercase tracking-wider font-body">Full Name *</label>
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Arjun Sharma"
                    className="w-full bg-white/[0.02] border border-white/10 focus:border-brand-red focus:bg-white/[0.04] focus:outline-none rounded-xl px-5 py-4 font-body text-sm text-white transition-all duration-300"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-white/60 text-xs font-semibold uppercase tracking-wider font-body">Email Address *</label>
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g., arjun@brand.com"
                      className="w-full bg-white/[0.02] border border-white/10 focus:border-brand-red focus:bg-white/[0.04] focus:outline-none rounded-xl px-5 py-4 font-body text-sm text-white transition-all duration-300"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-white/60 text-xs font-semibold uppercase tracking-wider font-body">Company / Brand Name</label>
                    <input 
                      type="text" 
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g., Havells India"
                      className="w-full bg-white/[0.02] border border-white/10 focus:border-brand-red focus:bg-white/[0.04] focus:outline-none rounded-xl px-5 py-4 font-body text-sm text-white transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Selection chips */}
                <div className="flex flex-col gap-3">
                  <label className="text-white/60 text-xs font-semibold uppercase tracking-wider font-body">Areas of Interest</label>
                  <div className="flex flex-wrap gap-2">
                    {services.map((service) => {
                      const isSelected = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`px-4 py-2 rounded-full border text-xs font-semibold tracking-wide transition-all duration-300 ${
                            isSelected 
                              ? "bg-brand-red border-brand-red text-white shadow-[0_5px_15px_rgba(232,35,42,0.2)]" 
                              : "bg-white/[0.01] border-white/10 hover:border-white/30 text-white/70"
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-white/60 text-xs font-semibold uppercase tracking-wider font-body">Your Message *</label>
                  <textarea 
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your brief, campaign timeline, or entertainment marketing objectives..."
                    className="w-full bg-white/[0.02] border border-white/10 focus:border-brand-red focus:bg-white/[0.04] focus:outline-none rounded-xl px-5 py-4 font-body text-sm text-white transition-all duration-300 resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 w-full bg-brand-red hover:bg-[#FF3B3B] text-white font-semibold uppercase tracking-[0.08em] text-xs md:text-sm py-4 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 transition-all duration-300 shadow-[0_4px_20px_rgba(232,35,42,0.25)]"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Securing Submission...
                    </>
                  ) : (
                    <>
                      Send Message <Send size={14} />
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>

        </div>

        {/* Addresses Section: 2 Column Grid on Desktop, Stacks on Mobile */}
        <div className="flex flex-col gap-8 pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-brand-red text-xs uppercase tracking-[0.25em] font-semibold mb-2 block">
                Office Locations
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-medium tracking-tight">
                Corporate &amp; Registered Presence
              </h2>
            </div>
            <p className="text-white/50 font-body text-sm max-w-md md:text-right">
              Official addresses and statutory identification details for Go Fish Entertainment Pvt. Ltd.
            </p>
          </div>

          {/* 2-Column Desktop Grid for the Two Addresses (Stacks on Phone) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            
            {/* Corporate Address */}
            <motion.div 
              variants={fadeUp}
              className="p-6 md:p-8 rounded-2xl bg-[#111] border border-white/5 hover:border-brand-red/30 transition-all duration-300 flex flex-col justify-between gap-6 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-brand-red/10 to-transparent rounded-tr-2xl pointer-events-none" />
              
              <div className="flex flex-col gap-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 text-brand-red flex items-center justify-center shrink-0 group-hover:bg-brand-red group-hover:text-white transition-all duration-300">
                      <Building2 size={20} />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-brand-red font-semibold block">Primary Office</span>
                      <h3 className="text-white font-display font-medium text-lg">Corporate Address</h3>
                    </div>
                  </div>

                  <a 
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-brand-red text-white/70 hover:text-white text-xs transition-colors duration-200 shrink-0"
                  >
                    <Navigation size={12} />
                    <span>View Map</span>
                  </a>
                </div>

                {/* Formatted in standard font style, broken into postal address lines */}
                <div className="text-white/80 font-body text-sm sm:text-base leading-relaxed space-y-1">
                  <p>505, Savoy Chambers, Dattatraya Road,</p>
                  <p>Above Porsche / Ducati Showroom, Next to Marks &amp; Spencer,</p>
                  <p>Santacruz West - 400054, Mumbai, Maharashtra.</p>
                </div>
              </div>

              {/* CIN & GST Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-4 border-t border-white/5 text-xs font-mono">
                <div className="flex items-center gap-1.5 text-white/50 bg-white/[0.02] px-3 py-2 rounded-lg border border-white/5">
                  <FileCheck size={14} className="text-brand-red shrink-0" />
                  <span><strong className="text-white/70">CIN:</strong> U92120MH2007PTC172392</span>
                </div>
                <div className="flex items-center gap-1.5 text-white/50 bg-white/[0.02] px-3 py-2 rounded-lg border border-white/5">
                  <FileCheck size={14} className="text-brand-red shrink-0" />
                  <span><strong className="text-white/70">GST:</strong> 27AACCG8953D1ZI</span>
                </div>
              </div>
            </motion.div>

            {/* Registered Address */}
            <motion.div 
              variants={fadeUp}
              className="p-6 md:p-8 rounded-2xl bg-[#111] border border-white/5 hover:border-white/20 transition-all duration-300 flex flex-col justify-between gap-6 group"
            >
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white/60 flex items-center justify-center shrink-0 group-hover:bg-brand-red/20 group-hover:text-brand-red transition-all duration-300">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-white/40 font-semibold block">Statutory Registration</span>
                    <h3 className="text-white font-display font-medium text-lg">Registered Address</h3>
                  </div>
                </div>

                {/* Formatted in standard font style, broken into postal address lines */}
                <div className="text-white/80 font-body text-sm sm:text-base leading-relaxed space-y-1">
                  <p>Ground Floor, B/501, Pioneer Heritage Residency II,</p>
                  <p>Daulat Nagar, Santacruz West,</p>
                  <p>Mumbai, Maharashtra.</p>
                </div>
              </div>

              {/* CIN & GST Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-4 border-t border-white/5 text-xs font-mono">
                <div className="flex items-center gap-1.5 text-white/50 bg-white/[0.02] px-3 py-2 rounded-lg border border-white/5">
                  <FileCheck size={14} className="text-brand-red shrink-0" />
                  <span><strong className="text-white/70">CIN:</strong> U92120MH2007PTC172392</span>
                </div>
                <div className="flex items-center gap-1.5 text-white/50 bg-white/[0.02] px-3 py-2 rounded-lg border border-white/5">
                  <FileCheck size={14} className="text-brand-red shrink-0" />
                  <span><strong className="text-white/70">GST:</strong> 27AACCG8953D1ZI</span>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Google Maps Interactive Card for Go Fish Entertainment */}
          <motion.div 
            variants={fadeUp}
            className="rounded-2xl bg-[#111] border border-white/5 overflow-hidden flex flex-col mt-2"
          >
            <div className="p-4 sm:px-6 bg-white/[0.02] border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-brand-red" />
                <span className="text-xs font-semibold uppercase tracking-wider text-white">Go Fish Entertainment Pin Location</span>
              </div>
              <a 
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-brand-red hover:underline flex items-center gap-1 font-semibold"
              >
                Open in Google Maps <ExternalLink size={12} />
              </a>
            </div>
            <div className="w-full h-72 sm:h-80 relative bg-[#181818]">
              <iframe
                title="Go Fish Entertainment Google Maps Location"
                src="https://maps.google.com/maps?q=Go+Fish+Entertainment+Pvt+Ltd,+Santacruz+West,+Mumbai&ll=19.085446,72.8348851&t=&z=17&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 filter invert-[90%] hue-rotate-180 contrast-125 opacity-80 hover:opacity-100 transition-opacity duration-300"
                loading="lazy"
              />
            </div>
          </motion.div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
