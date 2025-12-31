import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
    const { t } = useLanguage();

    const stats = [
        { label: t.stats.projects, value: "250+" },
        { label: t.stats.clients, value: "100+" },
        { label: t.stats.engineers, value: "50+" }
    ];

    return (
        <div className="w-full max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                <motion.div
                    initial={{ opacity: 0.5, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative order-2 lg:order-1"
                >
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-white/10">
                        <img
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                            alt="Agency Culture"
                            className="w-full aspect-[4/5] object-cover"
                        />
                    </div>

                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 5, repeat: Infinity }}
                        className="absolute -bottom-6 -right-6 md:right-10 bg-white dark:bg-slate-800 p-8 rounded-xl shadow-xl border border-slate-200 dark:border-white/10 max-w-[200px]"
                    >
                        <div className="text-4xl font-bold text-blue-600 dark:text-blue-500 mb-1">10+</div>
                        <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Years Experience</div>
                    </motion.div>
                </motion.div>

                <div className="space-y-8 order-1 lg:order-2">
                    <div className="space-y-4">
                        <span className="text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase text-xs">{t.about.badge}</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                            {t.about.title}
                        </h2>
                    </div>

                    <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                        {t.about.description}
                    </p>

                    <div className="space-y-4">
                        {t.about.points.map((point, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center space-x-4 group"
                            >
                                <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <CheckCircle2 className="w-4 h-4" />
                                </div>
                                <span className="text-slate-700 dark:text-slate-200 font-medium">{point}</span>
                            </motion.div>
                        ))}
                    </div>

                    <div className="pt-8 grid grid-cols-3 gap-8 border-t border-slate-200 dark:border-white/10">
                        {stats.map((stat, i) => (
                            <div key={i}>
                                <div className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
                                <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
