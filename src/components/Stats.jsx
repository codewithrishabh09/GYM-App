import React from 'react';
import CountUp from 'react-countup';
import { Users, UserCheck, Calendar, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
    { id: 1, target: 500, suffix: '+', title: 'Members', icon: Users },
    { id: 2, target: 20, suffix: '+', title: 'Expert Trainers', icon: UserCheck },
    { id: 3, target: 10, suffix: '', title: 'Years Experience', icon: Calendar },
    { id: 4, target: 1000, suffix: '+', title: 'Transformations', icon: Trophy },
];

export default function Stats() {
    return (
        <section id="stats" className="py-20 bg-background relative z-20 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={stat.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="bg-cardbg rounded-xl p-8 text-center border border-white/5 hover:border-accent/30 transition-colors group group-hover:-translate-y-1 transform duration-300"
                            >
                                <div className="flex justify-center mb-4 text-gray-500 group-hover:text-accent transition-colors">
                                    <Icon size={40} />
                                </div>
                                <div className="text-4xl lg:text-5xl font-black text-accent mb-2">
                                    <CountUp
                                        end={stat.target}
                                        suffix={stat.suffix}
                                        duration={3}
                                        enableScrollSpy
                                        scrollSpyOnce
                                    />
                                </div>
                                <h3 className="text-gray-400 font-medium uppercase tracking-wider text-sm">{stat.title}</h3>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
