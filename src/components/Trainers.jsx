import React from 'react';
import { Instagram, Twitter } from 'lucide-react';
import { motion } from 'framer-motion';

const trainers = [
    {
        id: 1,
        name: 'Marcus Thorne',
        spec: 'Head Strength Coach',
        bio: 'Former competitive bodybuilder with 15 years of experience building raw power and elite physiques.',
        image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop',
    },
    {
        id: 2,
        name: 'Sarah Jenkins',
        spec: 'HIIT & Mobility Expert',
        bio: 'Specializes in high-intensity conditioning and foundational mobility to make you move perfectly.',
        image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop',
    },
    {
        id: 3,
        name: 'David Chen',
        spec: 'Fight & Conditioning',
        bio: 'Ex-MMA fighter turning everyday people into relentless athletes through boxing and cross-training.',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
    },
];

export default function Trainers() {
    return (
        <section id="trainers" className="py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl font-black text-white uppercase tracking-tight mb-4"
                    >
                        Meet Your <span className="text-accent">Trainers</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-gray-400 text-lg"
                    >
                        Train under the guidance of elite professionals dedicated to your success and transformation.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {trainers.map((trainer, index) => (
                        <motion.div
                            key={trainer.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            className="bg-cardbg rounded-xl overflow-hidden border border-white/5 hover:border-white/10 transition-colors group"
                        >
                            {/* Image Placeholder */}
                            <div className="h-64 w-full relative overflow-hidden flex items-center justify-center bg-black">
                                <img src={trainer.image} alt={trainer.name} className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                                {/* Subtle texture/vignette effect for premium feel */}
                                <div className="absolute inset-0 bg-gradient-to-t from-cardbg to-transparent opacity-80"></div>
                            </div>

                            <div className="p-8 relative -mt-10 bg-cardbg rounded-t-3xl border-t border-white/5">
                                <h3 className="text-2xl font-bold text-white uppercase tracking-wider mb-1">{trainer.name}</h3>
                                <p className="text-accent font-semibold tracking-wide text-sm mb-4">{trainer.spec}</p>
                                <p className="text-gray-400 mb-6 leading-relaxed">
                                    {trainer.bio}
                                </p>
                                <div className="flex space-x-4 border-t border-white/10 pt-6">
                                    <a href="#" className="text-gray-500 hover:text-white hover:bg-accent p-2 rounded-full transition-all bg-black/50">
                                        <Instagram size={18} />
                                    </a>
                                    <a href="#" className="text-gray-500 hover:text-white hover:bg-accent p-2 rounded-full transition-all bg-black/50">
                                        <Twitter size={18} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
