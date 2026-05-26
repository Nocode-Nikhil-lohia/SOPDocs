'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroAnimation() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext('2d');
        if (!canvas || !context) return;

        const frameCount = 240;
        const currentFrame = (index: number) =>
            `/animation/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;

        const images: HTMLImageElement[] = [];
        const state = { frame: 0 };

        for (let i = 0; i < frameCount; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            images.push(img);
        }

        const render = () => {
            const dpr = window.devicePixelRatio || 1;
            context.clearRect(0, 0, canvas.width, canvas.height);
            const img = images[state.frame];
            if (img && img.complete && img.naturalWidth > 0) {
                const imgRatio = img.naturalWidth / img.naturalHeight;
                const cW = canvas.width / dpr;
                const cH = canvas.height / dpr;
                const cRatio = cW / cH;

                // scale = 0.68 → slightly more zoomed in than before
                const scale = 0.68;
                let dW, dH;
                if (cRatio > imgRatio) {
                    dH = cH * scale;
                    dW = dH * imgRatio;
                } else {
                    dW = cW * scale;
                    dH = dW / imgRatio;
                }

                const x = (cW - dW) / 2;
                // position in upper-center of viewport
                const y = (cH - dH) / 3;

                context.drawImage(img, x * dpr, y * dpr, dW * dpr, dH * dpr);
            }
        };

        const handleResize = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
            render();
        };

        window.addEventListener('resize', handleResize);
        handleResize();
        images[0].onload = render;

        // scroll-driven frame animation
        gsap.to(state, {
            frame: frameCount - 1,
            snap: 'frame',
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: '+=400%',
                scrub: 0.5,
                pin: true,
            },
            onUpdate: render,
        });

        // Fade-out the second phrase on scroll
        gsap.fromTo('.hero-phrase-2',
            { opacity: 0, y: 40 },
            {
                opacity: 1, y: 0,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: '50% top',
                    end: '65% top',
                    scrub: true,
                }
            }
        );

        return () => {
            window.removeEventListener('resize', handleResize);
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div ref={containerRef} className="relative w-full bg-black overflow-hidden">
            {/* Canvas — animation layer */}
            <canvas ref={canvasRef} className="absolute inset-0 z-0" style={{ display: 'block' }} />

            {/* Permanent tagline overlay — always on top of animation */}
            <div className="fixed inset-0 z-20 flex flex-col items-center justify-end pb-[12vh] pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                    className="text-center px-6"
                >
                    {/* Main Tagline */}
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-tight mb-4">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="block"
                        >
                            YOUR BUSINESS RUNS
                        </motion.span>
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.65 }}
                            className="block"
                        >
                            BETTER WITH{' '}
                            <span className="text-accent text-glow">SYSTEMS.</span>
                        </motion.span>
                    </h1>

                    {/* Subline */}
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.9 }}
                        className="text-base md:text-lg text-white/55 max-w-xl mx-auto font-medium mb-8"
                    >
                        Premium SOPs, training systems &amp; operational documentation<br className="hidden md:block" /> designed to scale modern businesses.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.1 }}
                        className="flex gap-4 justify-center pointer-events-auto"
                    >
                        <a
                            href="#booking"
                            className="bg-white text-black px-7 py-3 rounded-full font-bold text-sm hover:bg-accent hover:text-black transition-all duration-300 shadow-lg shadow-white/10"
                        >
                            Book a Call
                        </a>
                        <a
                            href="#services"
                            className="glass px-7 py-3 rounded-full font-bold text-sm hover:bg-white/10 transition-all duration-300 border border-white/20"
                        >
                            View Case Studies
                        </a>
                    </motion.div>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.6, duration: 1 }}
                    className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
                >
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                        className="w-[1px] h-8 bg-gradient-to-b from-white/30 to-transparent"
                    />
                </motion.div>
            </div>

            {/* Scroll height spacer */}
            <div className="relative z-10 min-h-[400vh] w-full" />
        </div>
    );
}
