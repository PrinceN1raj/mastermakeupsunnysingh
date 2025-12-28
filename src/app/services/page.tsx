"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn, SplitText, StaggerContainer } from "@/components/motion/anim-wrappers";
import { Plus, Minus } from "lucide-react";
import type { Metadata } from 'next';

const serviceList = [
    {
        id: "bridal",
        title: "Signature Bridal Makeup",
        price: "Starts at INR 25,000",
        description: "Our flagship service. Includes premium skin prep, HD/Airbrush application, advanced hairstyling, and draping. Designed to be sweat-resistant and camera-perfect for 12+ hours.",
        features: ["HD or Airbrush Selection", "Premium Lashes", "Hair Extensions included", "Draping (Saree/Lehenga)"],
    },
    {
        id: "engagement",
        title: "Engagement & Roka",
        price: "Starts at INR 15,000",
        description: "A soft-glam approach that enhances your features without being overpowering. Perfect for day events or intimate gatherings.",
        features: ["Soft HD Base", "Textured Hairstyling", "Outfit Draping"],
    },
    {
        id: "party",
        title: "Party & Reception",
        price: "Starts at INR 8,000",
        description: "Glamorous looks for sisters of the bride, friends, and family. We coordinate looks to match the theme of the wedding.",
        features: ["Long-lasting Base", "Basic Hairstyling", "Lashes"],
    },
    {
        id: "academy",
        title: "Professional Makeup Course",
        price: "Inquire for Batches",
        description: "Learn the art of transformation from Sunny Singh. A comprehensive 1-month intensive course covering theory, product knowledge, and hands-on practice.",
        features: ["Certification", "Portfolio Shoot", "Product Kit Assistance"],
    },
];

export default function ServicesPage() {
    const [expanded, setExpanded] = useState<string | null>("bridal");

    return (
        <main className="min-h-screen bg-background pt-32 pb-24">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-16">
                    <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-6">
                        <SplitText text="Service Menu" />
                    </h1>
                    <p className="text-muted-foreground font-light text-lg">
                        Bespoke packages tailored for your special moments.
                    </p>
                </div>

                <StaggerContainer className="flex flex-col gap-6">
                    {serviceList.map((service) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className={`bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-gold/10 transition-all duration-500 border border-border ${expanded === service.id ? "shadow-2xl shadow-gold/10 ring-1 ring-gold/20" : ""
                                }`}
                        >
                            <button
                                onClick={() => setExpanded(expanded === service.id ? null : service.id)}
                                className="w-full flex items-center justify-between p-6 md:p-8 text-left"
                            >
                                <div>
                                    <h3 className={`text-2xl font-serif transition-colors ${expanded === service.id ? "text-gold" : "text-card-foreground"
                                        }`}>
                                        {service.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm mt-1">{service.price}</p>
                                </div>
                                <div className={`p-2 rounded-full transition-colors ${expanded === service.id ? "bg-gold/10 text-gold" : "bg-muted text-muted-foreground"
                                    }`}>
                                    {expanded === service.id ? <Minus size={20} /> : <Plus size={20} />}
                                </div>
                            </button>

                            <AnimatePresence>
                                {expanded === service.id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                                    >
                                        <div className="px-6 pb-8 md:px-8 md:pb-8 pt-0 border-t border-border">
                                            <p className="text-card-foreground/80 leading-relaxed mb-6 pt-6">
                                                {service.description}
                                            </p>
                                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                {service.features.map((feature, i) => (
                                                    <li key={i} className="flex items-center gap-2 text-muted-foreground text-sm">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                            <div className="mt-8">
                                                <button className="bg-foreground text-background px-8 py-3 rounded text-sm uppercase tracking-widest hover:bg-gold hover:text-white transition-colors">
                                                    Book This Service
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </StaggerContainer>
            </div>
        </main>
    );
}
