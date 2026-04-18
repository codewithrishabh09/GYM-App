import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Programs', href: '#programs' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Schedule', href: '#schedule' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/95 backdrop-blur-md shadow-lg shadow-black/50 py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    <div className="flex-shrink-0">
                        <a href="#home" className="text-3xl font-black tracking-tighter text-textprimary uppercase">
                            ELI<span className="text-accent">TE</span>.
                        </a>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-textprimary hover:text-accent font-medium transition-colors text-sm uppercase tracking-wider"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <a
                                href="#join"
                                className="bg-accent text-white px-6 py-2.5 rounded hover:bg-accent/90 transition-all duration-300 font-bold uppercase tracking-wide text-sm"
                            >
                                Join Now
                            </a>
                        </div>
                    </div>

                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-textprimary hover:text-accent transition-colors focus:outline-none"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-cardbg shadow-xl border-t border-white/5 pb-4">
                    <div className="px-4 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="block px-3 py-3 rounded-md text-base font-medium text-textprimary hover:text-accent hover:bg-white/5 transition-colors uppercase tracking-wider"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#join"
                            onClick={() => setIsOpen(false)}
                            className="block w-full text-center mt-4 bg-accent text-white px-6 py-3 rounded hover:bg-accent/90 transition-all font-bold uppercase tracking-wide text-sm"
                        >
                            Join Now
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
