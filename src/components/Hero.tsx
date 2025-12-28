"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SplitText } from "./motion/anim-wrappers";
import { ChevronDown } from "lucide-react";

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={ref} className="relative h-screen overflow-hidden flex items-center justify-center bg-background">
            {/* Parallax Background */}
            <motion.div
                style={{ y }}
                className="absolute inset-0 z-0"
            >
                <div
                    className="absolute inset-0 bg-cover bg-[center_top]"
                    style={{
                        backgroundImage: "url('https://makeupmastersunnysingh.com/wp-content/uploads/2025/07/WhatsApp-Image-2025-06-30-at-6.45.14-PM-1-e1751369195347.jpeg')",
                        backgroundColor: "var(--background)"
                    }}
                />

                {/* Localized Radial Overlay - Focus behind text */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-background/70 via-background/40 to-transparent opacity-100" />

                {/* Secondary Bottom Gradient for depth */}
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background via-background/50 to-transparent" />
            </motion.div>

            {/* Content */}
            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <p className="text-gold tracking-[0.3em] uppercase text-sm md:text-base mb-4 font-medium drop-shadow-md">
                        Karnal&apos;s Premium Artistry
                    </p>
                </motion.div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight drop-shadow-xl">
                    <SplitText text="Unveil Your Inner Radiance" delay={0.4} />
                </h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="text-white/90 text-lg md:text-xl font-medium max-w-2xl mx-auto mb-10 drop-shadow-lg"
                >
                    Experience the transformative touch of Sunny Singh, where traditional elegance meets modern mastery.
                </motion.p>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                style={{ opacity }}
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
            >
                <span className="text-xs uppercase tracking-widest">Scroll</span>
                <ChevronDown size={20} />
            </motion.div>
        </section>
    );
}
