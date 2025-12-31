import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Portfolio = () => {
    const { t } = useLanguage();

    const projectImages = [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80"
    ];

    const projectTags = [
        ["React Native", "Node.js", "AWS"],
        ["Next.js", "Strapi", "Tailwind"],
        ["TypeScript", "D3.js", "GraphQL"]
    ];

    return (
        <div className="w-full max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                <div className="space-y-4 max-w-2xl">
                    <span className="text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase text-xs">
                        {t.portfolio.badge}
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                        {t.portfolio.title}
                    </h2>
                </div>
                <p className="text-slate-600 dark:text-slate-400 font-medium max-w-xs leading-relaxed">
                    {t.portfolio.description}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {t.portfolio.projects.map((project, index) => (
                    <motion.div
                        key={index}
                        whileHover={{ y: -5 }}
                        className="group relative"
                    >
                        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-white/10 shadow-lg transition-all duration-500">
                            <img
                                src={projectImages[index]}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-90 transition-opacity duration-300" />

                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                <div className="space-y-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <div className="flex flex-wrap gap-2">
                                        {projectTags[index].map(tag => (
                                            <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white/10 backdrop-blur-md rounded-lg text-white border border-white/10">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <h3 className="text-2xl font-bold text-white leading-tight">{project.title}</h3>
                                    <p className="text-slate-300 text-sm font-medium line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        {project.desc}
                                    </p>
                                    <div className="flex items-center text-blue-400 font-bold text-xs uppercase tracking-wider pt-2">
                                        {t.portfolio.case_study}
                                        <ArrowUpRight className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-16 text-center">
                <button className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center mx-auto shadow-lg hover:-translate-y-1">
                    {t.portfolio.cta}
                    <ExternalLink className="ml-3 w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

export default Portfolio;
