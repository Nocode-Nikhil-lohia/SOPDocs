import { Mail, Globe, Send } from 'lucide-react';

export default function Footer() {
    return (
        <footer id="contact" className="py-20 bg-black border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="text-2xl font-black tracking-tighter">SOPdocs</div>

                    <div className="flex gap-12 text-sm font-bold uppercase tracking-widest text-white/40">
                        <a href="mailto:nikhillohia08@gmail.com" className="flex items-center gap-2 hover:text-accent transition-colors">
                            <Mail size={16} /> nikhillohia08@gmail.com
                        </a>
                        <a href="#" className="flex items-center gap-2 hover:text-accent transition-colors">
                            <Globe size={16} /> LinkedIn
                        </a>
                        <a href="#" className="flex items-center gap-2 hover:text-accent transition-colors">
                            <Send size={16} /> Twitter
                        </a>
                    </div>

                    <div className="text-white/20 text-xs font-mono">
                        &copy; 2026 SOPDOCS. ALL RIGHTS RESERVED.
                    </div>
                </div>
            </div>
        </footer>
    );
}
