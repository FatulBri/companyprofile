import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const Counter = ({ value, suffix = "" }) => {
    const [displayValue, setDisplayValue] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });

    useEffect(() => {
        if (isInView) {
            const controls = animate(0, value, {
                duration: 2,
                onUpdate: (latest) => setDisplayValue(Math.floor(latest))
            });
            return () => controls.stop();
        }
    }, [isInView, value]);

    return <span ref={ref}>{displayValue}{suffix}</span>;
}

const Stats = () => {
    const { t } = useLanguage();

    const stats = [
        { label: t.stats.projects, value: 250, suffix: "+" },
        { label: t.stats.clients, value: 100, suffix: "+" },
        { label: t.stats.engineers, value: 50, suffix: "+" },
        { label: t.stats.experience, value: 12, suffix: "+" }
    ];

    return (
        <div className="w-full max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-20">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.8 }}
                        className="text-center group"
                    >
                        <div className="relative inline-block mb-2">
                            <div className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight transition-all duration-500 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                                <Counter value={stat.value} suffix={stat.suffix} />
                            </div>
                        </div>
                        <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mt-2">
                            {stat.label}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Stats;
