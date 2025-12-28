"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomePortfolio() {
    const images = [
        "https://makeupmastersunnysingh.com/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-15-at-11.37.49-PM-2-1.jpeg",
        "https://makeupmastersunnysingh.com/wp-content/uploads/2025/01/whatsapp-image-2025-01-15-at-113734-pm.jpeg",
        "https://makeupmastersunnysingh.com/wp-content/uploads/2025/01/whatsapp-image-2025-01-15-at-113730-pm-1.jpeg",
        "https://makeupmastersunnysingh.com/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-15-at-11.37.38-PM-2-1.jpeg",
        "https://makeupmastersunnysingh.com/wp-content/uploads/2025/07/WhatsApp-Image-2025-06-30-at-6.45.47-PM.jpeg",
        "https://makeupmastersunnysingh.com/wp-content/uploads/2025/07/WhatsApp-Image-2025-06-30-at-6.45.26-PM.jpeg",
    ];

    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <div className="max-w-xl">
                        <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">
                            Capturing Timeless Beauty
                        </h2>
                        <p className="text-muted-foreground font-light text-lg">
                            Explore our gallery of real brides, each with a unique story told through the art of makeup.
                        </p>
                    </div>
                    <Link
                        href="/portfolio"
                        className="hidden md:flex items-center gap-2 text-foreground hover:text-gold transition-colors uppercase tracking-widest font-medium mt-6 md:mt-0"
                    >
                        View Full Portfolio <ArrowRight size={16} />
                    </Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
                    {images.map((src, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className={`relative overflow-hidden rounded-lg group ${i === 1 || i === 4 ? "md:translate-y-12" : ""
                                }`}
                        >
                            <div className="aspect-[3/4] overflow-hidden bg-muted">
                                <div
                                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    style={{ backgroundImage: `url('${src}')`, backgroundColor: "var(--muted)" }}
                                />
                            </div>
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center md:hidden">
                    <Link
                        href="/portfolio"
                        className="inline-flex items-center gap-2 text-foreground hover:text-gold transition-colors uppercase tracking-widest font-medium"
                    >
                        View Full Portfolio <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
