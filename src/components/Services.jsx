import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Smartphone, Palette, Cloud, BarChart3, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Services = () => {
    const { t } = useLanguage();

    const icons = [
        <Layout className="w-6 h-6" />,
        <Smartphone className="w-6 h-6" />,
        <Palette className="w-6 h-6" />,
        <Cloud className="w-6 h-6" />,
        <BarChart3 className="w-6 h-6" />,
        <ShieldCheck className="w-6 h-6" />
    ];

    return (
        <div className="w-full max-w-7xl mx-auto px-6">
            <div className="mb-20 text-center max-w-3xl mx-auto space-y-4">
                <span className="text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase text-xs">
                    {t.services.badge}
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                    {t.services.title}
                </h2>
                <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full" />
            </div>

            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                {t.services.items.map((service, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`group relative p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 hover:border-blue-500/30 transition-all duration-500 hover:shadow-2xl overflow-hidden flex flex-col justify-between
                            ${index === 0 || index === 3 ? 'md:col-span-2' : 'md:col-span-1'}
                            ${index === 2 ? 'md:row-span-2' : ''}
                        `}
                    >
                        {/* Decorative Gradient Blob for larger cards */}
                        {(index === 0 || index === 3) && (
                            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-500/10 transition-colors" />
                        )}

                        <div>
                            <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 shadow-sm">
                                {icons[index]}
                            </div>

                            <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                                {service.title}
                            </h4>

                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm max-w-sm">
                                {service.desc}
                            </p>
                        </div>

                        <div className="flex items-center justify-end mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                            <div className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 dark:text-slate-500 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white transition-all">
                                <ArrowUpRight className="w-5 h-5" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Services;
