'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const cases = [
    {
        title: 'Creator Onboarding System',
        description: 'A comprehensive documentation suite for rapid creator scaling.',
        tags: ['Ops', 'Onboarding'],
        gradient: 'from-blue-500/20 to-cyan-500/20'
    },
    {
        title: 'Agency Operations SOP',
        description: 'Standardizing service delivery for a 7-figure marketing agency.',
        tags: ['Systems', 'Efficiency'],
        gradient: 'from-purple-500/20 to-blue-500/20'
    },
    {
        title: 'Technical Workflows',
        description: 'Bridging the gap between engineering and non-technical teams.',
        tags: ['Technical', 'Documentation'],
        gradient: 'from-cyan-500/20 to-emerald-500/20'
    },
    {
        title: 'Team Training Manual',
        description: 'Reducing ramp-up time for new hires by 60% with structured manuals.',
        tags: ['Training', 'Scale'],
        gradient: 'from-blue-600/20 to-purple-600/20'
    }
];

export default function CaseStudies() {
    return (
        <section id="services" className="py-32 bg-black">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-20 text-center">
                    Proven <span className="text-accent">Systems.</span>
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {cases.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -10 }}
                            className={`group glass p-10 rounded-[2.5rem] relative overflow-hidden flex flex-col justify-between border-white/5`}
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            <div>
                                <div className="flex gap-2 mb-6">
                                    {item.tags.map(tag => (
                                        <span key={tag} className="text-[10px] uppercase tracking-widest font-bold text-accent px-3 py-1 rounded-full border border-accent/20 bg-accent/5">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <h3 className="text-3xl font-bold mb-4 tracking-tight group-hover:text-accent transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-white/50 text-lg leading-relaxed max-w-sm">
                                    {item.description}
                                </p>
                            </div>

                            <div className="mt-12 flex items-center gap-2 font-bold text-sm tracking-widest uppercase text-white/40 group-hover:text-white transition-colors cursor-pointer">
                                View Case Study <ExternalLink size={16} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
