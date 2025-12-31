import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const FAQ = () => {
    const { t } = useLanguage();
    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <div className="w-full max-w-4xl mx-auto px-6">
            <div className="text-center mb-16 space-y-4">
                <div className="inline-flex items-center space-x-2 text-blue-600 dark:text-blue-400 font-bold uppercase tracking-widest text-xs mb-2">
                    <HelpCircle className="w-4 h-4" />
                    <span>Support Center</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white">{t.faq.title}</h2>
            </div>

            <div className="space-y-4">
                {t.faq.items.map((item, index) => (
                    <div
                        key={index}
                        className={`rounded-2xl border transition-all duration-300 ${activeIndex === index
                            ? 'bg-white dark:bg-slate-800 border-blue-200 dark:border-white/20 shadow-lg'
                            : 'bg-white dark:bg-slate-800/50 border-slate-200 dark:border-white/10 hover:border-blue-200 dark:hover:border-white/20'
                            }`}
                    >
                        <button
                            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                            className="w-full px-8 py-6 flex items-center justify-between text-left"
                        >
                            <span className={`text-lg font-bold transition-colors ${activeIndex === index ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white'}`}>
                                {item.q}
                            </span>
                            <div className={`p-2 rounded-lg transition-all ${activeIndex === index ? 'bg-blue-600 text-white rotate-90' : 'bg-slate-100 dark:bg-white/5 text-slate-500'}`}>
                                {activeIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                            </div>
                        </button>
                        <AnimatePresence>
                            {activeIndex === index && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="px-8 pb-8 text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                        {item.a}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FAQ;
