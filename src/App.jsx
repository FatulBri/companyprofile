import React from 'react'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import CTA from './components/CTA';
import Footer from './components/Footer';
import LogoWall from './components/LogoWall';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import TechStack from './components/TechStack';
import FAQ from './components/FAQ';
import Stats from './components/Stats';
import CustomCursor from './components/CustomCursor';

import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';

import ScrollProgress from './components/ScrollProgress';

// ...

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-navy transition-colors duration-500">
          <ScrollProgress />
          <CustomCursor />
          {/* Noise Texture Overlay */}
          <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.03] dark:opacity-[0.05] mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
            }}
          />

          <Navbar />

          <main className="relative w-full overflow-hidden">
            {/* Elegant Atmospheric Backdrops */}
            <div className="fixed inset-0 pointer-events-none -z-10">
              <div className="absolute top-0 right-0 w-[60%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full animate-blob" />
              <div className="absolute bottom-0 left-0 w-[60%] h-[40%] bg-sky-500/5 blur-[120px] rounded-full animate-blob [animation-delay:4s]" />
            </div>

            <section id="hero" className="relative z-10 pt-32 pb-20 lg:pt-48 lg:pb-32">
              <Hero />
            </section>

            <section className="py-12 border-y border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-900/50">
              <LogoWall />
            </section>

            <section id="stats" className="py-20">
              <Stats />
            </section>

            <section id="about" className="py-20 bg-slate-50 dark:bg-slate-900">
              <About />
            </section>

            <section id="portfolio" className="py-20">
              <Portfolio />
            </section>

            <section id="process" className="py-20 bg-slate-50 dark:bg-slate-900">
              <Process />
            </section>

            <section id="services" className="py-20">
              <Services />
            </section>

            <section id="techstack" className="py-20 bg-slate-50 dark:bg-slate-900">
              <TechStack />
            </section>

            <section id="whyus" className="py-20">
              <WhyUs />
            </section>

            <section id="testimonials" className="py-20 bg-slate-50 dark:bg-slate-900">
              <Testimonials />
            </section>

            <section id="faq" className="py-20">
              <FAQ />
            </section>

            <section id="contact" className="py-20 bg-blue-600/5 dark:bg-blue-900/10">
              <CTA />
            </section>
          </main>

          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
