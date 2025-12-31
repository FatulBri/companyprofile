import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Code2, Rocket } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Process = () => {
    const { t } = useLanguage();

    const icons = [
        <Search className="w-6 h-6" />,
        <PenTool className="w-6 h-6" />,
        <Code2 className="w-6 h-6" />,
        <Rocket className="w-6 h-6" />
    ];

    return (
        <div className="w-full max-w-7xl mx-auto px-6">
            <div className="text-center mb-16 space-y-4">
                <span className="text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase text-xs">
                    {t.process.badge}
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                    {t.process.title}
                </h2>
                <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden lg:block absolute top-10 left-0 w-full h-px bg-slate-200 dark:bg-white/10 -z-10" />

                {t.process.steps.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative group text-center"
                    >
                        <div className="relative z-10 w-20 h-20 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 mx-auto mb-8 shadow-xl border border-slate-200 dark:border-white/10 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110">
                            {icons[index]}
                            <div className="absolute -top-3 -right-3 w-8 h-8 bg-slate-950 dark:bg-slate-950 text-white text-[10px] font-bold rounded-lg flex items-center justify-center border-2 border-white dark:border-slate-800">
                                {index + 1}
                            </div>
                        </div>

                        <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {step.title}
                        </h4>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-400 leading-relaxed px-2">
                            {step.desc}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Process;
