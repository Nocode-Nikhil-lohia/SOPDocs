'use client';

import { motion } from 'framer-motion';
import { ArrowDown, AlertCircle, RefreshCcw, Users, FileText, Settings, ShieldCheck, TrendingUp } from 'lucide-react';

const steps = [
    { icon: AlertCircle, text: 'Chaos', color: '#ff4d4d' },
    { icon: RefreshCcw, text: 'Repeated Errors', color: '#ff944d' },
    { icon: Users, text: 'Team Dependency', color: '#ffd14d' },
    { icon: FileText, text: 'Documentation', color: '#4dff88' },
    { icon: Settings, text: 'Structured Operations', color: '#4da6ff' },
    { icon: ShieldCheck, text: 'Scalable Business', color: '#00f2ff' }
];

export default function FeatureFlow() {
    return (
        <section id="process" className="py-32 relative bg-black flex flex-col items-center">
            <div className="absolute inset-0 bg-mesh opacity-30" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
                    >
                        Why every growing business<br />needs <span className="text-accent underline decoration-accent/30 decoration-4 underline-offset-8">SOPs.</span>
                    </motion.h2>
                    <p className="text-white/50 text-lg max-w-2xl mx-auto font-medium">
                        Instead of boring cards, we build an animated operational flow system that visualizes your transformation.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center w-full">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass p-6 md:p-8 rounded-2xl w-full md:w-[600px] flex items-center gap-6 group hover:border-accent/40 transition-all duration-500 relative overflow-hidden"
                            >
                                <div
                                    className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                                    style={{ background: `radial-gradient(circle at center, ${step.color}, transparent)` }}
                                />

                                <div
                                    className="w-16 h-16 rounded-xl flex items-center justify-center p-3 relative z-10"
                                    style={{ backgroundColor: `${step.color}20`, border: `1px solid ${step.color}40` }}
                                >
                                    <step.icon size={32} style={{ color: step.color }} />
                                </div>

                                <div className="relative z-10">
                                    <h3 className="text-2xl font-bold mb-1 tracking-tight">{step.text}</h3>
                                    <p className="text-white/40 text-sm font-medium">Phase {index + 1}</p>
                                </div>

                                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-4 group-hover:translate-x-0">
                                    <TrendingUp size={24} className="text-accent" />
                                </div>
                            </motion.div>

                            {index < steps.length - 1 && (
                                <motion.div
                                    initial={{ height: 0 }}
                                    whileInView={{ height: 32 }}
                                    className="w-[2px] bg-gradient-to-b from-white/20 to-transparent my-2"
                                />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
