import React from 'react';
import { motion } from 'framer-motion';
import { Twitter, Linkedin, Github, Instagram, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="relative pt-20 pb-12 overflow-hidden border-t border-slate-200 dark:border-white/10 bg-white dark:bg-slate-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16 text-center md:text-left">
          <div className="space-y-6 col-span-1 lg:col-span-1">
            <div className="flex items-center space-x-3 justify-center md:justify-start">
              <div className="w-10 h-10 bg-blue-600 dark:bg-blue-500 rounded-xl flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-blue-500/20">N</div>
              <span className="text-xl font-bold tracking-tight uppercase text-slate-900 dark:text-white">Nusa<span className="text-blue-600 dark:text-blue-500 italic">Tech</span></span>
            </div>
            <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed text-sm">
              {t.footer.description}
            </p>
            <div className="flex items-center space-x-3 justify-center md:justify-start">
              {[Twitter, Linkedin, Github, Instagram].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -2 }}
                  className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-500 dark:hover:text-white transition-all shadow-sm border border-slate-200 dark:border-slate-800"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-6">{t.footer.sections.platform}</h4>
            <ul className="space-y-3">
              {t.footer.links.platform.map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-500 dark:text-slate-400 font-medium text-sm hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center justify-center md:justify-start group">
                    {link}
                    <ArrowUpRight className="ml-1 w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-6">{t.footer.sections.resources}</h4>
            <ul className="space-y-3">
              {t.footer.links.resources.map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-500 dark:text-slate-400 font-medium text-sm hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center justify-center md:justify-start group">
                    {link}
                    <ArrowUpRight className="ml-1 w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-6">{t.footer.sections.connect}</h4>
            <ul className="space-y-4">
              <li className="flex flex-col items-center md:items-start space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">HQ Office</span>
                <span className="text-slate-900 dark:text-white font-semibold text-sm">Jakarta, Indonesia</span>
              </li>
              <li className="flex flex-col items-center md:items-start space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Work Inquiries</span>
                <span className="text-slate-900 dark:text-white font-semibold text-sm">hello@nusatech.digital</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 dark:text-slate-500 text-[10px] font-bold uppercase tracking-widest text-center md:text-left">
            © {new Date().getFullYear()} PT NusaTech Solusi Digital. {t.footer.rights}
          </p>
          <div className="flex items-center space-x-6 text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-500">
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
