'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl"
        >
            <div className="glass px-8 py-4 rounded-full flex items-center justify-between">
                <Link href="/" className="text-xl font-bold tracking-tighter flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                        <div className="w-4 h-4 bg-black rounded-sm transform rotate-45" />
                    </div>
                    SOPdocs
                </Link>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
                    <Link href="#overview" className="hover:text-white transition-colors">Overview</Link>
                    <Link href="#services" className="hover:text-white transition-colors">Services</Link>
                    <Link href="#process" className="hover:text-white transition-colors">Process</Link>
                    <Link href="#about" className="hover:text-white transition-colors">About</Link>
                    <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
                </div>

                <Link
                    href="#booking"
                    className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-black hover:text-white border border-white transition-all duration-300"
                >
                    Book Strategy Call
                </Link>
            </div>
        </motion.nav>
    );
}
