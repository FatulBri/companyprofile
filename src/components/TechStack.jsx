import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const TechStack = () => {
    const { t } = useLanguage();

    const tech = [
        { name: "React", category: "Frontend", color: "text-[#61DAFB]" },
        { name: "Node.js", category: "Backend", color: "text-[#339933]" },
        { name: "PHP", category: "Language", color: "text-[#777BB4]" },
        { name: "Laravel", category: "Framework", color: "text-[#FF2D20]" },
        { name: "CodeIgniter", category: "Framework", color: "text-[#EF4223]" },
        { name: "Next.js", category: "Framework", color: "text-slate-900 dark:text-white" },
        { name: "MySQL", category: "Database", color: "text-[#4479A1]" },
        { name: "PostgreSQL", category: "Database", color: "text-[#4169E1]" },
        { name: "AWS", category: "Cloud", color: "text-[#FF9900]" },
        { name: "Docker", category: "DevOps", color: "text-[#2496ED]" },
        { name: "TypeScript", category: "Language", color: "text-[#3178C6]" },
        { name: "Framer", category: "Animation", color: "text-[#0055FF]" }
    ];

    return (
        <div className="w-full max-w-7xl mx-auto px-6">
            <div className="text-center mb-16 space-y-4">
                <span className="text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase text-xs">
                    {t.techstack.badge}
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                    {t.techstack.title}
                </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {tech.map((item, index) => (
                    <motion.div
                        key={index}
                        whileHover={{ y: -5 }}
                        className="group p-8 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 hover:border-blue-500/30 transition-all duration-300 shadow-sm hover:shadow-lg"
                    >
                        <div className="text-center space-y-3">
                            <div className={`text-xl md:text-2xl font-bold ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                                {item.name}
                            </div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                {item.category}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default TechStack;
