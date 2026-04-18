import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: 'James Anderson',
        initials: 'JA',
        since: 'Member since 2021',
        text: '"Joining Elite Gym was the best decision of my life. The trainers are incredibly knowledgeable and the community keeps you accountable. I have lost 30lbs and never felt better."',
        rating: 5,
    },
    {
        id: 2,
        name: 'Emily Roberts',
        initials: 'ER',
        since: 'Member since 2022',
        text: '"The facilities here are world-class. From the Olympic lifting platforms to the recovery sauna, everything is designed for serious athletes. Absolutely premium experience."',
        rating: 5,
    },
    {
        id: 3,
        name: 'Michael Chang',
        initials: 'MC',
        since: 'Member since 2020',
        text: '"The functional fitness programming is unmatched. Everyday is a new challenge and I have seen massive gains in my conditioning and absolute strength. 10/10 would recommend."',
        rating: 5,
    }
];

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="testimonials" className="py-24 bg-background overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl font-black text-white uppercase tracking-tight mb-4"
                    >
                        Member <span className="text-accent">Stories</span>
                    </motion.h2>
                </div>

                <div className="relative w-full max-w-4xl mx-auto h-[350px] sm:h-[250px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                            className="absolute inset-0 flex flex-col items-center text-center"
                        >
                            <div className="flex mb-6 text-accent">
                                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                    <Star key={i} size={24} fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-xl md:text-2xl text-white font-medium italic leading-relaxed mb-8">
                                {testimonials[currentIndex].text}
                            </p>

                            <div className="flex items-center space-x-4">
                                <div className="w-14 h-14 bg-gradient-to-br from-accent to-[#800000] rounded-full flex items-center justify-center text-xl font-black text-white border border-white/20">
                                    {testimonials[currentIndex].initials}
                                </div>
                                <div className="text-left">
                                    <h4 className="text-white font-bold uppercase tracking-wider">{testimonials[currentIndex].name}</h4>
                                    <p className="text-gray-500 text-sm font-medium">{testimonials[currentIndex].since}</p>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Carousel Dots */}
                <div className="flex justify-center mt-12 space-x-3">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${currentIndex === index ? 'bg-accent w-8' : 'bg-white/20 hover:bg-white/50'
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
