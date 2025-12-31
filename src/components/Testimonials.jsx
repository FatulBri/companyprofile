import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Testimonials = () => {
    const { t } = useLanguage();
    const [index, setIndex] = useState(0);

    const next = () => setIndex((prev) => (prev + 1) % t.testimonials.items.length);
    const prev = () => setIndex((prev) => (prev - 1 + t.testimonials.items.length) % t.testimonials.items.length);

    return (
        <div className="w-full max-w-5xl mx-auto px-6">
            <div className="text-center mb-16 space-y-4">
                <span className="text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase text-xs">What Experts Say</span>
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                    {t.testimonials.title}
                </h2>
            </div>

            <div className="relative">
                <div className="absolute -top-10 -left-10 text-blue-100 dark:text-blue-900/20">
                    <Quote size={200} fill="currentColor" />
                </div>

                <div className="bg-white dark:bg-slate-800 p-10 md:p-16 rounded-3xl relative z-10 text-center shadow-2xl border border-slate-200 dark:border-white/10">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.5 }}
                            className="space-y-8"
                        >
                            <p className="text-xl md:text-2xl font-medium text-slate-700 dark:text-slate-300 leading-relaxed italic">
                                "{t.testimonials.items[index].content}"
                            </p>
                            <div className="space-y-2">
                                <h4 className="text-2xl font-bold text-slate-900 dark:text-white">{t.testimonials.items[index].author}</h4>
                                <p className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">{t.testimonials.items[index].position}</p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    <div className="flex items-center justify-center space-x-6 mt-12">
                        <button onClick={prev} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-700 hover:bg-blue-600 hover:text-white transition-all text-slate-500 dark:text-slate-400 shadow-sm">
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <div className="flex space-x-2">
                            {t.testimonials.items.map((_, i) => (
                                <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-blue-600 dark:bg-blue-500' : 'w-2 bg-slate-200 dark:bg-slate-700'}`} />
                            ))}
                        </div>
                        <button onClick={next} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-700 hover:bg-blue-600 hover:text-white transition-all text-slate-500 dark:text-slate-400 shadow-sm">
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Testimonials;
