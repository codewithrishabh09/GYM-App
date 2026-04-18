import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const scheduleData = {
    Monday: [
        { time: '06:00 AM', name: 'Boxing Power', trainer: 'David Chen', duration: '45 Min', status: 'Available' },
        { time: '08:00 AM', name: 'Yoga Flow', trainer: 'Sarah Jenkins', duration: '60 Min', status: 'Full' },
        { time: '05:30 PM', name: 'CrossFit WOD', trainer: 'Marcus Thorne', duration: '60 Min', status: 'Available' },
    ],
    Tuesday: [
        { time: '07:00 AM', name: 'HIIT Cardio', trainer: 'Sarah Jenkins', duration: '45 Min', status: 'Available' },
        { time: '06:00 PM', name: 'Heavy Strength', trainer: 'Marcus Thorne', duration: '90 Min', status: 'Full' },
    ],
    Wednesday: [
        { time: '06:00 AM', name: 'Mobility & Core', trainer: 'Sarah Jenkins', duration: '45 Min', status: 'Available' },
        { time: '07:30 PM', name: 'Boxing Technik', trainer: 'David Chen', duration: '60 Min', status: 'Available' },
    ],
    Thursday: [
        { time: '08:00 AM', name: 'CrossFit WOD', trainer: 'Marcus Thorne', duration: '60 Min', status: 'Full' },
        { time: '05:30 PM', name: 'Power Yoga', trainer: 'Sarah Jenkins', duration: '60 Min', status: 'Available' },
    ],
    Friday: [
        { time: '06:00 AM', name: 'HIIT Cardio', trainer: 'Sarah Jenkins', duration: '45 Min', status: 'Available' },
        { time: '06:30 PM', name: 'Fight Conditioning', trainer: 'David Chen', duration: '60 Min', status: 'Full' },
    ],
    Saturday: [
        { time: '09:00 AM', name: 'Weekend Warrior (CrossFit)', trainer: 'Marcus Thorne', duration: '90 Min', status: 'Available' },
        { time: '11:00 AM', name: 'Recovery Yoga', trainer: 'Sarah Jenkins', duration: '60 Min', status: 'Available' },
    ],
    Sunday: [
        { name: 'Off Day', status: 'Unavailable' },
    ]
};

export default function Schedule() {
    const [activeDay, setActiveDay] = useState('Monday');

    return (
        <section id="schedule" className="py-24 bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl font-black text-white uppercase tracking-tight mb-4"
                    >
                        Class <span className="text-accent">Schedule</span>
                    </motion.h2>
                </div>

                {/* Days Filter */}
                <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
                    {days.map((day) => (
                        <button
                            key={day}
                            onClick={() => setActiveDay(day)}
                            className={`px-4 md:px-6 py-2 md:py-3 rounded-full font-bold text-sm uppercase tracking-wide transition-all duration-300 ${activeDay === day
                                    ? 'bg-accent text-white shadow-[0_0_15px_rgba(230,60,47,0.4)]'
                                    : 'bg-cardbg text-gray-400 hover:text-white border border-white/5 hover:border-white/20'
                                }`}
                        >
                            {day.slice(0, 3)}<span className="hidden sm:inline">{day.slice(3)}</span>
                        </button>
                    ))}
                </div>

                {/* Schedule Table Component */}
                <div className="bg-cardbg rounded-2xl border border-white/5 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-black/50 text-gray-400 text-sm uppercase tracking-wider">
                                    <th className="py-5 px-6 font-semibold">Time</th>
                                    <th className="py-5 px-6 font-semibold">Class Name</th>
                                    <th className="py-5 px-6 font-semibold">Trainer</th>
                                    <th className="py-5 px-6 font-semibold">Duration</th>
                                    <th className="py-5 px-6 font-semibold">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                <AnimatePresence mode="wait">
                                    {scheduleData[activeDay]?.map((item, index) => (
                                        <motion.tr
                                            key={`${activeDay}-${index}`}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 10 }}
                                            transition={{ duration: 0.3, delay: index * 0.05 }}
                                            className="hover:bg-white/5 transition-colors group"
                                        >
                                            <td className="py-6 px-6 whitespace-nowrap text-white font-bold tracking-wider">
                                                {item.time}
                                            </td>
                                            <td className="py-6 px-6">
                                                <span className="text-lg font-bold text-white uppercase tracking-wide group-hover:text-accent transition-colors">
                                                    {item.name}
                                                </span>
                                            </td>
                                            <td className="py-6 px-6 text-gray-400 font-medium">
                                                {item.trainer}
                                            </td>
                                            <td className="py-6 px-6 text-gray-400 font-medium whitespace-nowrap">
                                                {item.duration}
                                            </td>
                                            <td className="py-6 px-6 whitespace-nowrap">
                                                <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${item.status === 'Full'
                                                        ? 'bg-accent/20 text-accent border border-accent/30'
                                                        : 'bg-green-500/20 text-green-400 border border-green-500/30'
                                                    }`}>
                                                    {item.status}
                                                </span>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                                {(!scheduleData[activeDay] || scheduleData[activeDay].length === 0) && (
                                    <tr>
                                        <td colSpan="5" className="py-12 text-center text-gray-500 font-medium">No classes scheduled for this day.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>
    );
}
