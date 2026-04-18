import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-[#050505]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Form Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl font-black text-white uppercase tracking-tight mb-4">
                            Join <span className="text-accent">Now</span>
                        </h2>
                        <p className="text-gray-400 mb-10 text-lg">
                            Take the first step towards your transformation. Fill out the form below and we will get back to you within 24 hours.
                        </p>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-cardbg border border-white/10 rounded p-4 text-white focus:outline-none focus:border-accent transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Email</label>
                                    <input
                                        type="email"
                                        className="w-full bg-cardbg border border-white/10 rounded p-4 text-white focus:outline-none focus:border-accent transition-colors"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Phone</label>
                                    <input
                                        type="tel"
                                        className="w-full bg-cardbg border border-white/10 rounded p-4 text-white focus:outline-none focus:border-accent transition-colors"
                                        placeholder="(555) 123-4567"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Fitness Goal</label>
                                    <select className="w-full bg-cardbg border border-white/10 rounded p-4 text-white focus:outline-none focus:border-accent transition-colors appearance-none">
                                        <option value="" disabled selected>Select an option</option>
                                        <option value="weight_loss">Weight Loss</option>
                                        <option value="muscle_gain">Muscle Gain</option>
                                        <option value="endurance">Endurance</option>
                                        <option value="general">General Fitness</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Message</label>
                                <textarea
                                    rows="4"
                                    className="w-full bg-cardbg border border-white/10 rounded p-4 text-white focus:outline-none focus:border-accent transition-colors resize-none"
                                    placeholder="Tell us about yourself..."
                                ></textarea>
                            </div>

                            <button
                                type="button"
                                className="w-full bg-accent text-white font-bold uppercase tracking-widest p-4 rounded hover:bg-accent/90 transition-colors"
                            >
                                Submit Request
                            </button>
                        </form>
                    </motion.div>

                    {/* Info Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col h-full"
                    >
                        <div className="bg-cardbg rounded-2xl p-8 border border-white/5 mb-8">
                            <h3 className="text-2xl font-bold text-white uppercase tracking-wider mb-8">Gym Information</h3>

                            <div className="space-y-6">
                                <div className="flex items-start">
                                    <div className="text-accent mt-1 mr-4 bg-accent/10 p-3 rounded-lg"><MapPin size={24} /></div>
                                    <div>
                                        <h4 className="text-white font-bold uppercase tracking-wider mb-1">Location</h4>
                                        <p className="text-gray-400">Gate No. 3 Sector 15<br />NY Gurugam 10001, New Delhi</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="text-accent mt-1 mr-4 bg-accent/10 p-3 rounded-lg"><Phone size={24} /></div>
                                    <div>
                                        <h4 className="text-white font-bold uppercase tracking-wider mb-1">Phone Number</h4>
                                        <p className="text-gray-400">+91 8858935531</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="text-accent mt-1 mr-4 bg-accent/10 p-3 rounded-lg"><Mail size={24} /></div>
                                    <div>
                                        <h4 className="text-white font-bold uppercase tracking-wider mb-1">Email Address</h4>
                                        <p className="text-gray-400">join@elitegym.com</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="text-accent mt-1 mr-4 bg-accent/10 p-3 rounded-lg"><Clock size={24} /></div>
                                    <div>
                                        <h4 className="text-white font-bold uppercase tracking-wider mb-1">Opening Hours</h4>
                                        <p className="text-gray-400">Mon-Fri: 5:00 AM - 11:00 PM<br />Sat-Sun: 7:00 AM - 9:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Interactive Google Map */}
                        <div className="bg-cardbg flex-grow rounded-2xl border border-white/5 overflow-hidden min-h-[300px] relative">
                            <iframe
                                title="Gym Location"
                                src="https://maps.google.com/maps?q=Sector%2015,%20Gurugram&t=&z=14&ie=UTF8&iwloc=&output=embed"
                                className="absolute inset-0 w-full h-full border-0"
                                style={{ filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
