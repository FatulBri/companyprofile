import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, Zap, Headphones } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const WhyUs = () => {
    const { t } = useLanguage();

    const icons = [
        <Zap className="w-6 h-6 text-primary" />,
        <ShieldCheck className="w-6 h-6 text-cyan-500" />,
        <Star className="w-6 h-6 text-primary" />,
        <Headphones className="w-6 h-6 text-cyan-500" />
    ];

    return (
        <div className="max-w-7xl mx-auto px-6">
            <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/5 rounded-[3rem] p-12 md:p-24 relative overflow-hidden shadow-xl dark:shadow-none">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
                    <div className="space-y-10">
                        <div className="space-y-4">
                            <span className="text-cyan-500 font-bold tracking-[0.2em] uppercase text-[10px]">{t.whyUs.badge}</span>
                            <h3 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white leading-tight">
                                {t.whyUs.title} <br /> <span className="text-primary italic font-serif">{t.whyUs.title_accent}</span>
                            </h3>
                        </div>

                        <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed max-w-xl font-medium">
                            {t.whyUs.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-4">
                            {t.whyUs.reasons.map((reason, index) => (
                                <div key={index} className="space-y-4 group">
                                    <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-white/5 shadow-sm dark:shadow-none flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                                        {icons[index]}
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{reason.title}</h4>
                                        <p className="text-slate-500 text-sm leading-relaxed font-medium">{reason.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="hidden lg:block relative">
                        <div className="absolute -inset-4 border border-slate-200 dark:border-white/10 rounded-[2.5rem] -rotate-3" />
                        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80"
                                alt="Operational Success"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WhyUs;
