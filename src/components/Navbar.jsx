import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, Sun, Moon, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import Magnetic from './Magnetic';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { lang, setLang, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);

    // Scroll Spy Logic
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-20% 0px -50% 0px" } // Adjust threshold for better detection
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const navLinks = [
    { name: t.navbar.about, href: '#about' },
    { name: t.navbar.services, href: '#services' },
    { name: t.navbar.portfolio, href: '#portfolio' },
    { name: t.navbar.whyUs, href: '#whyus' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'}`}>
      <div className={`max-w-7xl mx-auto px-6`}>
        <div className={`rounded-2xl transition-all duration-300 ${scrolled ? 'glass px-6 py-4 shadow-lg' : 'bg-transparent px-0 py-2'}`}>
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Magnetic>
              <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <div className="w-10 h-10 bg-blue-600 dark:bg-blue-500 rounded-xl flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-blue-500/20 transform group-hover:rotate-12 transition-transform duration-300">
                  N
                </div>
                <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Nusa<span className="text-blue-600 dark:text-blue-500 italic">Tech</span>
                </span>
              </div>
            </Magnetic>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              <div className="flex items-center space-x-8">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`text-sm font-medium transition-colors relative group ${activeSection === link.href
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400'
                      }`}
                  >
                    {link.name}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 bg-blue-600 dark:bg-blue-500 transition-all duration-300 ${activeSection === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                    />
                  </a>
                ))}
              </div>

              <div className="w-px h-6 bg-slate-200 dark:bg-white/10" />

              <div className="flex items-center space-x-2">
                <Magnetic>
                  <button
                    onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-slate-500 dark:text-slate-400"
                  >
                    <Globe className="w-4 h-4" />
                  </button>
                </Magnetic>

                <Magnetic>
                  <button
                    onClick={toggleTheme}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-slate-500 dark:text-slate-400"
                  >
                    {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  </button>
                </Magnetic>

                <Magnetic>
                  <a
                    href="#contact"
                    className="ml-4 px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold text-sm transition-all hover:scale-105 active:scale-95 flex items-center shadow-lg hover:shadow-xl"
                  >
                    {t.navbar.contact}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </Magnetic>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute top-24 left-6 right-6 p-6 glass rounded-2xl md:hidden shadow-2xl"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-base font-semibold transition-colors ${activeSection === link.href
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400'
                    }`}
                >
                  {link.name}
                </a>
              ))}

              <div className="h-px bg-slate-200 dark:bg-white/10 my-4" />

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
                  className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 font-medium text-sm"
                >
                  <Globe className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Bahasa' : 'English'}</span>
                </button>
                <button
                  onClick={toggleTheme}
                  className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300"
                >
                  {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </div>

              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="w-full py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-xl font-bold text-center shadow-lg shadow-blue-500/20"
              >
                {t.navbar.contact}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
