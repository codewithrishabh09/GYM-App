import { Dumbbell, Activity, Heart, Shield, Target, Zap, ArrowRight, Trophy, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

const programs = [
    {
        id: 1,
        title: 'Strength Training',
        desc: 'Build muscle and increase your power with our comprehensive free weights and machine circuits.',
        icon: Dumbbell,
    },
    {
        id: 2,
        title: 'HIIT Cardio',
        desc: 'Burn maximum calories in minimum time with high-intensity interval training sessions.',
        icon: Activity,
    },
    {
        id: 3,
        title: 'Yoga & Flexibility',
        desc: 'Improve mobility, balance, and core strength through guided yoga and stretching routines.',
        icon: Heart,
    },
    {
        id: 4,
        title: 'Boxing',
        desc: 'Learn technique, improve endurance, and relieve stress with heavy bag and mitt work.',
        icon: Shield,
    },
    {
        id: 5,
        title: 'CrossFit',
        desc: 'Constantly varied functional movements executed at high intensity across broad time modalities.',
        icon: Target,
    },
    {
        id: 6,
        title: 'Personal Training',
        desc: 'Get 1-on-1 customized coaching tailored specifically to your unique fitness goals.',
        icon: Zap,
    },
    {
        id: 7,
        title: 'Powerlifting',
        desc: 'Master the squat, bench press, and deadlift under expert guidance to safely maximize your raw strength.',
        icon: Trophy,
    },
    {
        id: 8,
        title: 'Muscle Builder X',
        desc: 'An advanced hypertrophy protocol engineered to absolutely maximize muscle growth and body aesthetics.',
        icon: Flame,
    },
];

export default function Programs() {
    return (
        <section id="programs" className="py-24 bg-[#050505]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl font-black text-white uppercase tracking-tight mb-4"
                    >
                        Elite <span className="text-accent">Programs</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-gray-400 text-lg"
                    >
                        Choose from a variety of targeted programs designed to push your limits and maximize your results.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {programs.map((prog, index) => {
                        const Icon = prog.icon;
                        return (
                            <motion.div
                                key={prog.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative bg-cardbg rounded-xl p-8 border border-white/5 hover:-translate-y-2 transition-all duration-300 hover:border-accent hover:shadow-[0_0_20px_rgba(230,60,47,0.15)] flex flex-col h-full"
                            >
                                <div className="mb-6 inline-block p-4 bg-black/50 rounded-lg text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                                    <Icon size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-3 uppercase tracking-wide">{prog.title}</h3>
                                <p className="text-gray-400 leading-relaxed mb-8 flex-grow">
                                    {prog.desc}
                                </p>
                                <div className="mt-auto">
                                    <a href="#contact" className="inline-flex items-center text-accent font-bold uppercase text-sm tracking-wider hover:text-white transition-colors">
                                        Learn More <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                    </a>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
