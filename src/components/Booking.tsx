'use client';

import { motion } from 'framer-motion';

export default function Booking() {
    return (
        <section id="booking" className="py-32 bg-[#050505] relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

            <div className="container mx-auto px-6 max-w-4xl text-center">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="text-4xl md:text-7xl font-bold tracking-tighter mb-12"
                >
                    Let’s build systems<br />that <span className="text-accent text-glow">scale.</span>
                </motion.h2>

                <div className="glass rounded-[3rem] overflow-hidden min-h-[600px] border-white/10 flex items-center justify-center p-8 relative">
                    <div className="absolute inset-0 bg-mesh opacity-10" />

                    {/* Cal.com Embed Placeholder */}
                    <div className="relative z-10 w-full text-center">
                        <p className="text-white/40 mb-8 font-mono text-sm uppercase tracking-widest">Integrating Cal.com Scheduler...</p>
                        <button className="bg-white text-black px-12 py-5 rounded-full font-black text-xl hover:scale-105 transition-transform shadow-2xl shadow-accent/20">
                            Schedule Now
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
