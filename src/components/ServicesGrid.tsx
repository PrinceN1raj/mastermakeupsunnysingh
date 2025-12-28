"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FadeIn, StaggerContainer } from "./motion/anim-wrappers";

interface Service {
    id: string;
    title: string;
    description: string;
    image: string;
}

const services: Service[] = [
    {
        id: "bridal",
        title: "Bridal Artistry",
        description: "The signature look. Flawless HD & Airbrush makeup designed to last through tears and laughter.",
        image: "https://makeupmastersunnysingh.com/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-15-at-11.37.32-PM-3.jpeg",
    },
    {
        id: "engagement",
        title: "The Engagement",
        description: "Subtle glam that captures the excitement of your new journey. Radiant and camera-ready.",
        image: "https://makeupmastersunnysingh.com/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-15-at-11.37.40-PM-2-1.jpeg",
    },
    {
        id: "party",
        title: "Party & Occasion",
        description: "From cocktail nights to family receptions, turn heads with our bespoke party looks.",
        image: "https://makeupmastersunnysingh.com/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-15-at-11.37.34-PM-3-1.jpeg",
    },
];

export default function ServicesGrid() {
    return (
        <section className="py-24 bg-muted relative overflow-hidden">
            <div className="container mx-auto px-6">
                <FadeIn className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif mb-6 text-foreground">
                        Our Expertise
                    </h2>
                    <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
                </FadeIn>

                <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <Link href="/services" key={service.id} className="group block">
                            <motion.div
                                variants={{
                                    hidden: { opacity: 0, y: 50 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
                                }}
                                className="relative h-[500px] overflow-hidden rounded-2xl md:rounded-full md:aspect-[3/4] md:h-auto group-hover:rounded-2xl transition-all duration-700 ease-in-out shadow-md hover:shadow-gold/10"
                            >
                                {/* Image Background */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                                    style={{
                                        backgroundImage: `url('${service.image}')`,
                                        backgroundColor: "var(--background)",
                                    }}
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-500" />

                                {/* Content */}
                                <div className="absolute inset-0 flex flex-col justify-end p-8 text-white opacity-90 group-hover:opacity-100 transition-opacity">
                                    <h3 className="text-3xl font-serif mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        {service.title}
                                    </h3>
                                    <p className="font-light text-gray-200 mb-6 max-w-xs translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                                        {service.description}
                                    </p>

                                    <div className="flex items-center gap-2 text-gold font-medium tracking-wide uppercase text-sm translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                                        View Details <ArrowRight size={16} />
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    );
}
