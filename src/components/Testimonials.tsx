"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";

interface Testimonial {
    id: number;
    name: string;
    role: string;
    text: string;
}

const testimonials: Testimonial[] = [
    {
        id: 1,
        name: "Priti Kumari",
        role: "Bride",
        text: "Sunny is absolute magic! I felt so beautiful yet so like myself. The makeup lasted all night through tears and dancing. Highly recommended for any bride.",
    },
    {
        id: 2,
        name: "Sarah Khan",
        role: "Engagement",
        text: "The professionalism and hygiene at the studio are top-notch. Sunny understood exactly the subtle glam look I wanted. Everyone complimented my eyes!",
    },
    {
        id: 3,
        name: "Anjali Verma",
        role: "Reception",
        text: "I was worried about heavy makeup, but Sunny's airbrush technique felt weightless. The photos turned out stunning. Thank you for making my day special.",
    },
];

export default function Testimonials() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="py-24 bg-muted text-foreground relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold via-transparent to-transparent" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center text-center">
                    <Quote className="text-gold mb-8 w-12 h-12 opacity-80" />

                    <div className="h-[300px] flex items-center justify-center max-w-3xl">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={current}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5 }}
                                className="flex flex-col items-center"
                            >
                                <p className="text-xl md:text-3xl font-serif italic mb-8 leading-relaxed">
                                    "{testimonials[current].text}"
                                </p>
                                <h4 className="text-gold font-bold tracking-widest uppercase mb-1">
                                    {testimonials[current].name}
                                </h4>
                                <span className="text-muted-foreground text-sm">
                                    {testimonials[current].role}
                                </span>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Progress Indicators */}
                    <div className="flex gap-2 mt-8">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrent(index)}
                                className="relative h-1 w-12 bg-border rounded-full overflow-hidden"
                            >
                                {index === current && (
                                    <motion.div
                                        layoutId="progress"
                                        className="absolute inset-0 bg-gold"
                                        initial={{ width: "0%" }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 5, ease: "linear" }}
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
