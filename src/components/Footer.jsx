import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-black py-16 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

                    {/* Brand Col */}
                    <div>
                        <a href="#home" className="text-3xl font-black tracking-tighter text-textprimary uppercase inline-block mb-4">
                            ELI<span className="text-accent">TE</span>.
                        </a>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Transform your body and mind with elite coaching and world-class facilities. Train hard, live strong.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-cardbg flex items-center justify-center text-gray-400 hover:bg-accent hover:text-white transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-cardbg flex items-center justify-center text-gray-400 hover:bg-accent hover:text-white transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-cardbg flex items-center justify-center text-gray-400 hover:bg-accent hover:text-white transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-cardbg flex items-center justify-center text-gray-400 hover:bg-accent hover:text-white transition-colors">
                                <Youtube size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Quick Links</h3>
                        <ul className="space-y-4">
                            <li><a href="#home" className="text-gray-400 hover:text-accent transition-colors">Home</a></li>
                            <li><a href="#about" className="text-gray-400 hover:text-accent transition-colors">About Us</a></li>
                            <li><a href="#schedule" className="text-gray-400 hover:text-accent transition-colors">Class Schedule</a></li>
                            <li><a href="#pricing" className="text-gray-400 hover:text-accent transition-colors">Membership</a></li>
                            <li><a href="#contact" className="text-gray-400 hover:text-accent transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Programs */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Programs</h3>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Strength Training</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">HIIT Cardio</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Yoga & Flexibility</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Boxing</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Personal Training</a></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Support</h3>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Help Center</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">FAQ</a></li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-white/10 mt-16 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Elite Gym. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
