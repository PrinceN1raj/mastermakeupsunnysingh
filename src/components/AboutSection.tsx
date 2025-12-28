"use client";

import { motion } from "framer-motion";
import { FadeIn, SplitText, ParallaxImage } from "./motion/anim-wrappers";

export default function AboutSection() {
    return (
        <section className="py-24 bg-background overflow-hidden">
            <div className="container mx-auto px-6">

                {/* Intro Block */}
                <div className="flex flex-col md:flex-row gap-16 items-center mb-24">
                    <div className="w-full md:w-1/2">
                        <FadeIn>
                            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-8">
                                <SplitText text="The Art of Perfection" />
                            </h2>
                            <div className="space-y-6 text-muted-foreground font-light text-lg leading-relaxed">
                                <p>
                                    Welcome to Makeup Master, where your beauty is our canvas. Founded by Sunny Singh, a visionary artist based in Karnal, we specialize in creating looks that are as unique as you are.
                                </p>
                                <p>
                                    "I believe that makeup is not about masking who you are, but unveiling the most confident version of yourself. Whether it's the traditional grace of a bridal look or the bold stroke of high-fashion editorial, my goal is perfection."
                                </p>
                                <p>
                                    Recognized as one of the best makeup artists in Karnal, Sunny combines international techniques with a deep understanding of Indian aesthetics to deliver flawless results that last all day and look stunning both in person and on camera.
                                </p>
                                <div className="pt-4">
                                    <span className="block text-xl font-serif text-foreground mb-1">Sunny Singh</span>
                                    <span className="text-sm uppercase tracking-widest text-gold text-xs font-semibold">Founder & Senior Artist</span>
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    <div className="w-full md:w-1/2 relative">
                        <div className="aspect-[3/4] relative w-3/4 mx-auto md:w-full md:ml-auto">
                            <ParallaxImage
                                src="https://makeupmastersunnysingh.com/wp-content/uploads/2025/06/WhatsApp-Image-2025-06-02-at-11.10.10-AM.jpeg"
                                alt="Sunny Singh Makeup Artist"
                                className="rounded-lg shadow-2xl shadow-gold/5 grayscale hover:grayscale-0 transition-all duration-1000"
                            />
                        </div>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-muted -z-10 rounded-full blur-2xl opacity-50" />
                    </div>
                </div>

                {/* Expanded Journey Section */}
                <div className="flex flex-col md:flex-row-reverse gap-16 items-center">
                    <div className="w-full md:w-1/2">
                        <FadeIn delay={0.2}>
                            <h3 className="text-3xl md:text-4xl font-serif text-foreground mb-6">
                                The Journey of Sunny Singh
                            </h3>
                            <div className="space-y-6 text-muted-foreground font-light text-lg leading-relaxed">
                                <p>
                                    With over a decade of experience in the beauty industry, Sunny Singh skillfully combines artistry with a deep passion for enhancing individual beauty. He creates unforgettable and unique looks tailored to each client’s desires.
                                </p>
                                <p>
                                    Since 2015, Makeup Master Sunny Singh has assisted numerous clients in attaining breathtaking looks for weddings, engagements, and special occasions, establishing a remarkable reputation for excellence within the beauty community.
                                </p>
                                <p>
                                    His inviting studio atmosphere guarantees a truly transformative experience for everyone who walks through the door.
                                </p>
                            </div>
                        </FadeIn>
                    </div>

                    <div className="w-full md:w-1/2 relative">
                        <div className="aspect-[4/3] relative">
                            <ParallaxImage
                                src="https://makeupmastersunnysingh.com/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-15-at-11.37.49-PM-2-1.jpeg"
                                alt="Sunny Singh Studio Work"
                                className="rounded-lg shadow-2xl shadow-gold/5 grayscale hover:grayscale-0 transition-all duration-1000 object-cover"
                            />
                        </div>
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold/10 -z-10 rounded-full blur-3xl opacity-60" />
                    </div>
                </div>

            </div>
        </section>
    );
}
