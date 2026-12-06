import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Home } from './pages/Home';
import { Work } from './pages/Work';
import { ProjectDetail } from './pages/ProjectDetail';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Testimonials } from './pages/Testimonials';
import { Clients } from './pages/Clients';
import { Contact } from './pages/Contact';
import { UnderRenovationPage } from './components/layout/UnderRenovationPage';
import { CustomCursor } from './components/ui/CustomCursor';
import {
  workUnderRenovation,
  servicesUnderRenovation,
  testimonialsUnderRenovation,
  clientsUnderRenovation,
  aboutUnderRenovation,
  contactUnderRenovation,
} from './config';
import { useEffect } from 'react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
          <Route
            path="/work"
            element={
              <PageWrapper>
                {workUnderRenovation ? (
                  <UnderRenovationPage pageName="Our Work" category="PORTFOLIO & CASE STUDIES" />
                ) : (
                  <Work />
                )}
              </PageWrapper>
            }
          />
          <Route
            path="/work/:slug"
            element={
              <PageWrapper>
                {workUnderRenovation ? (
                  <UnderRenovationPage pageName="Our Work" category="PORTFOLIO & CASE STUDIES" />
                ) : (
                  <ProjectDetail />
                )}
              </PageWrapper>
            }
          />
          <Route
            path="/about"
            element={
              <PageWrapper>
                {aboutUnderRenovation ? (
                  <UnderRenovationPage pageName="About Us" category="WHO WE ARE" />
                ) : (
                  <About />
                )}
              </PageWrapper>
            }
          />
          <Route
            path="/services"
            element={
              <PageWrapper>
                {servicesUnderRenovation ? (
                  <UnderRenovationPage pageName="Services" category="INTEGRATED SOLUTIONS" />
                ) : (
                  <Services />
                )}
              </PageWrapper>
            }
          />
          <Route
            path="/testimonials"
            element={
              <PageWrapper>
                {testimonialsUnderRenovation ? (
                  <UnderRenovationPage pageName="Testimonials" category="CLIENT VOICES" />
                ) : (
                  <Testimonials />
                )}
              </PageWrapper>
            }
          />
          <Route
            path="/clients"
            element={
              <PageWrapper>
                {clientsUnderRenovation ? (
                  <UnderRenovationPage pageName="Clients & Partners" category="BRAND NETWORK" />
                ) : (
                  <Clients />
                )}
              </PageWrapper>
            }
          />
          <Route
            path="/contact"
            element={
              <PageWrapper>
                {contactUnderRenovation ? (
                  <UnderRenovationPage pageName="Contact Us" category="CONNECT WITH US" />
                ) : (
                  <Contact />
                )}
              </PageWrapper>
            }
          />
        </Routes>
      </AnimatePresence>
    </>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <CustomCursor />
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
