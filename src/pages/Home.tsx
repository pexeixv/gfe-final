import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/sections/HeroSection';
import { AwardSection } from '../components/sections/AwardSection';
import { BrandLogosMarquee } from '../components/sections/BrandLogosMarquee';

export function Home() {
  return (
    <div className="bg-[#080808]">
      <Navbar />
      {/* 1st Slide: Background Video with Superimposed Hero Content */}
      <HeroSection />
      {/* 2nd Slide: Industry Recognition */}
      <AwardSection />
      {/* Brand Logos Marquee */}
      <BrandLogosMarquee />
      <Footer />
    </div>
  );
}
