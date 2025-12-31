import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const logos = [
    { name: "GlobalTech" },
    { name: "CloudScale" },
    { name: "NextGen" },
    { name: "FinFlow" },
    { name: "DataCore" },
    { name: "SafeNet" }
];

// Duplicate logos to create seamless loop
const marqueeLogos = [...logos, ...logos, ...logos, ...logos];

const LogoWall = () => {
    const { t } = useLanguage();

    return (
        <div className="w-full max-w-7xl mx-auto px-6 overflow-hidden relative">
            <p className="text-center text-slate-400 dark:text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em] mb-12">
                {t.logowall.title}
            </p>

            {/* Gradient Masks for Fade Effect */}
            <div className="absolute top-0 left-0 w-20 md:w-40 h-full bg-gradient-to-r from-slate-50 to-transparent dark:from-slate-900 z-10 pointer-events-none" />
            <div className="absolute top-0 right-0 w-20 md:w-40 h-full bg-gradient-to-l from-slate-50 to-transparent dark:from-slate-900 z-10 pointer-events-none" />

            <div className="relative flex">
                <motion.div
                    className="flex items-center gap-12 md:gap-24 px-4 whitespace-nowrap"
                    animate={{
                        x: [0, -1000],
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 20,
                            ease: "linear",
                        },
                    }}
                >
                    {marqueeLogos.map((logo, i) => (
                        <div
                            key={i}
                            className="group cursor-pointer opacity-50 dark:opacity-40 grayscale hover:grayscale-0 transition-all duration-500"
                        >
                            <span className="text-xl md:text-3xl font-bold text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-all tracking-tighter italic">
                                {logo.name}<span className="text-blue-600 dark:text-blue-400 group-hover:text-slate-900 dark:group-hover:text-white">.</span>
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default LogoWall;
