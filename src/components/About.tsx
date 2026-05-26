'use client';

import { motion } from 'framer-motion';

export default function About() {
    const stats = [
        { label: 'Projects', value: '500+' },
        { label: 'Happy Clients', value: '20+' },
        { label: 'Years Experience', value: '4+' }
    ];

    return (
        <section id="about" className="py-32 bg-[#050505] relative overflow-hidden">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
                <div>
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="text-4xl md:text-6xl font-bold tracking-tight mb-8"
                    >
                        Hi, I’m <span className="text-accent">Nikhil Lohia.</span>
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="space-y-6 text-white/70 text-lg md:text-xl leading-relaxed font-medium"
                    >
                        <p>
                            Over the last 4+ years, I’ve helped creators and businesses build structured operational systems through premium SOPs, internal documentation, and training workflows.
                        </p>
                        <p>
                            From startups to scaling teams, I’ve completed 500+ writing and documentation projects focused on clarity, consistency, and scalable execution.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-3 gap-8 mt-16">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className="text-3xl md:text-4xl font-black text-white mb-1">{stat.value}</div>
                                <div className="text-white/40 text-sm uppercase tracking-widest font-bold">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="relative aspect-square rounded-3xl overflow-hidden glass border border-white/10 flex items-center justify-center p-12"
                >
                    <div className="absolute inset-0 bg-accent/5" />
                    <div className="relative text-center">
                        <div className="w-32 h-32 rounded-full border-4 border-dashed border-accent/30 animate-spin-slow mx-auto mb-8" />
                        <div className="text-accent font-mono text-sm tracking-widest uppercase">System Architect</div>
                        <div className="text-white/20 text-xs mt-2 uppercase">Operational Integrity Since 2020</div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
