import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const pricingPlans = [
    {
        name: 'Basic',
        monthlyPrice: 999,
        features: [
            'Access to Gym Floor',
            'Free Weights & Machines',
            'Locker Room Access',
            '1 Free Assessment',
            'Standard Support'
        ],
        popular: false,
    },
    {
        name: 'Pro',
        monthlyPrice: 1999,
        features: [
            'All Basic Features',
            'All Group Classes',
            'Monthly Body Analyze',
            'Free Towel Service',
            'Nutrition Layout'
        ],
        popular: true,
    },
    {
        name: 'Premium',
        monthlyPrice: 3499,
        features: [
            'All Pro Features',
            '4 Personal Training Sessions/mo',
            'Unlimited Guest Passes',
            'Private Locker',
            'Priority Priority Support'
        ],
        popular: false,
    }
];

export default function Pricing() {
    const [isYearly, setIsYearly] = useState(false);

    return (
        <section id="pricing" className="py-24 bg-[#050505]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl font-black text-white uppercase tracking-tight mb-4"
                    >
                        Membership <span className="text-accent">Plans</span>
                    </motion.h2>

                    <div className="flex items-center justify-center mt-8 space-x-4">
                        <span className={`text-lg font-bold uppercase transition-colors ${!isYearly ? 'text-white' : 'text-gray-500'}`}>Monthly</span>
                        <button
                            onClick={() => setIsYearly(!isYearly)}
                            className="relative w-16 h-8 bg-cardbg rounded-full border border-white/20 focus:outline-none transition-colors duration-300"
                        >
                            <div className={`absolute top-1 left-1 bg-accent w-6 h-6 rounded-full transition-transform duration-300 ${isYearly ? 'translate-x-8' : ''}`}></div>
                        </button>
                        <span className={`text-lg font-bold uppercase flex items-center transition-colors ${isYearly ? 'text-white' : 'text-gray-500'}`}>
                            Yearly <span className="ml-2 text-xs bg-accent text-white px-2 py-0.5 rounded-full lowercase tracking-wider font-semibold">-20%</span>
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                    {pricingPlans.map((plan, index) => {
                        const price = isYearly ? Math.floor(plan.monthlyPrice * 0.8) : plan.monthlyPrice;

                        return (
                            <motion.div
                                key={plan.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.15 }}
                                className={`relative bg-cardbg rounded-2xl p-8 border transition-all duration-500 ${plan.popular
                                    ? 'border-accent shadow-[0_0_30px_rgba(230,60,47,0.15)] transform md:-translate-y-4 z-10 hover:-translate-y-6 hover:scale-105 hover:shadow-[0_0_50px_rgba(230,60,47,0.8)] hover:z-20'
                                    : 'border-white/5 z-0 hover:-translate-y-2 hover:scale-105 hover:shadow-[0_0_50px_rgba(230,60,47,0.8)] hover:border-accent hover:z-20'
                                    }`}
                            >
                                {plan.popular && (
                                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-accent text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                                        Most Popular
                                    </div>
                                )}

                                <h3 className="text-2xl font-bold text-white uppercase tracking-wider mb-2 text-center">{plan.name}</h3>

                                <div className="text-center my-8">
                                    <span className="text-gray-400 font-bold text-3xl align-top mr-1">₹</span>
                                    <span className="text-5xl font-black text-white">{price}</span>
                                    <span className="text-gray-500 font-medium"> / mo</span>
                                    {isYearly && <div className="text-sm text-accent mt-2 font-medium">Billed annually</div>}
                                </div>

                                <ul className="space-y-4 mb-8">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start text-gray-300">
                                            <Check size={20} className="text-accent shrink-0 mr-3 mt-0.5" />
                                            <span className="font-medium">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <a
                                    href="#contact"
                                    className={`block w-full text-center py-4 rounded font-bold uppercase tracking-wider transition-all duration-300 ${plan.popular
                                        ? 'bg-accent text-white hover:bg-accent/90 shadow-lg shadow-accent/20'
                                        : 'bg-white/5 text-white hover:bg-white/10'
                                        }`}
                                >
                                    Choose Plan
                                </a>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
