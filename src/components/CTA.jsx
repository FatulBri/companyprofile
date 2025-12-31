import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, Sparkles, User, Mail, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CTA = () => {
    const { t } = useLanguage();
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
    };

    return (
        <div className="w-full max-w-7xl mx-auto px-6 font-sans">
            <div className="relative overflow-hidden rounded-3xl bg-blue-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-10 md:p-16 shadow-2xl">

                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
                    <div className="space-y-8">
                        <div className="space-y-6">
                            <div className="inline-flex items-center space-x-2 bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-500/20 px-4 py-1.5 rounded-full text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>{t.cta.badge}</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                                {t.cta.title}
                            </h2>
                            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium max-w-lg">
                                {t.cta.description}
                            </p>
                        </div>
                    </div>

                    <div className="relative">
                        <AnimatePresence mode="wait">
                            {!isSubmitted ? (
                                <form
                                    key="contact-form"
                                    onSubmit={handleSubmit}
                                    className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-200 dark:border-white/5 space-y-6"
                                >
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">{t.cta.form.name}</label>
                                        <div className="relative group">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                                            <input
                                                type="text"
                                                required
                                                placeholder={t.cta.form.name_placeholder}
                                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl py-3.5 pl-12 pr-6 text-sm font-semibold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900 dark:text-white placeholder:text-slate-400"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Email Address</label>
                                        <div className="relative group">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                                            <input
                                                type="email"
                                                required
                                                placeholder="hello@company.com"
                                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl py-3.5 pl-12 pr-6 text-sm font-semibold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900 dark:text-white placeholder:text-slate-400"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">{t.cta.form.message}</label>
                                        <div className="relative group">
                                            <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                                            <textarea
                                                required
                                                rows="4"
                                                placeholder={t.cta.form.message_placeholder}
                                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl py-3.5 pl-12 pr-6 text-sm font-semibold focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900 dark:text-white resize-none placeholder:text-slate-400"
                                            />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-blue-600 dark:bg-blue-500 text-white py-4 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center group shadow-lg shadow-blue-500/20 hover:bg-blue-700 dark:hover:bg-blue-400 transition-all"
                                    >
                                        {t.cta.form.submit}
                                        <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </button>
                                </form>
                            ) : (
                                <motion.div
                                    key="success-message"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-white dark:bg-slate-800 p-12 rounded-2xl text-center space-y-6 shadow-xl border border-slate-200 dark:border-white/5"
                                >
                                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-500" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{t.cta.success_title}</h3>
                                    <p className="text-slate-600 dark:text-slate-400 font-medium">{t.cta.success_desc}</p>
                                    <button
                                        onClick={() => setIsSubmitted(false)}
                                        className="text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider text-xs hover:underline"
                                    >
                                        Send another message
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CTA;
