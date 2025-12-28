import { Footer } from "@/components/layout/Footer";
import { TopDockNav } from "@/components/layout/TopDockNav";
import { FadeIn, SplitText } from "@/components/motion/anim-wrappers";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <TopDockNav />

            <section className="pt-32 pb-24 px-6 container mx-auto">
                <FadeIn>
                    <h1 className="text-5xl md:text-7xl font-serif mb-8 text-center">
                        <SplitText text="Get in Touch" />
                    </h1>
                    <p className="text-muted-foreground text-center max-w-2xl mx-auto text-lg mb-16 font-light">
                        Ready to begin your transformation? Reach out for personalized consultations, bookings, or inquiries.
                    </p>
                </FadeIn>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <FadeIn delay={0.2} className="space-y-12">
                        <div className="flex items-start gap-6">
                            <div className="p-4 rounded-full bg-gold/10 text-gold">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-serif mb-2">Phone</h3>
                                <p className="text-muted-foreground mb-1">+91 9996162673</p>
                                <p className="text-sm text-muted-foreground/60">Mon-Sun: 10am - 8pm</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-6">
                            <div className="p-4 rounded-full bg-gold/10 text-gold">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-serif mb-2">Email</h3>
                                <p className="text-muted-foreground">makeoverbysunny@gmail.com</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-6">
                            <div className="p-4 rounded-full bg-gold/10 text-gold">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-serif mb-2">Studio</h3>
                                <p className="text-muted-foreground max-w-xs leading-relaxed">
                                    Shop no. 29, Main market, near dena bank,<br />
                                    Sector 13, Karnal, Haryana
                                </p>
                            </div>
                        </div>

                        {/* Map Integration */}
                        <div className="w-full h-80 rounded-2xl overflow-hidden shadow-2xl border border-white/10 mt-8 relative z-0">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13854.498877526017!2d76.9634958!3d29.6917737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390e71cebd366437%3A0xe5a371c6d36e84be!2sSector%2013%2C%20Karnal%2C%20Haryana%20132001!5e0!3m2!1sen!2sin!4v1714498800000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0, filter: "grayscale(1) contrast(1.2) opacity(0.8)" }}
                                allowFullScreen={true}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Studio Location"
                                className="dark:invert dark:hue-rotate-180"
                            ></iframe>
                        </div>
                    </FadeIn>

                    {/* Contact Form */}
                    <FadeIn delay={0.4} className="bg-muted/30 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl">
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm uppercase tracking-widest font-medium text-muted-foreground">Name</label>
                                    <input type="text" id="name" className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 transition-colors" placeholder="Your Name" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="phone" className="text-sm uppercase tracking-widest font-medium text-muted-foreground">Phone</label>
                                    <input type="tel" id="phone" className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 transition-colors" placeholder="Your Number" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm uppercase tracking-widest font-medium text-muted-foreground">Email</label>
                                <input type="email" id="email" className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 transition-colors" placeholder="your@email.com" />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="service" className="text-sm uppercase tracking-widest font-medium text-muted-foreground">Service Required</label>
                                <select id="service" className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 transition-colors text-muted-foreground">
                                    <option>Bridal Makeup</option>
                                    <option>Engagement Makeup</option>
                                    <option>Party Makeup</option>
                                    <option>Hair Styling</option>
                                    <option>Academy / Training</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm uppercase tracking-widest font-medium text-muted-foreground">Message</label>
                                <textarea id="message" rows={4} className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 transition-colors resize-none" placeholder="Tell us about your event..."></textarea>
                            </div>

                            <button type="submit" className="w-full bg-foreground text-background py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-gold hover:text-white transition-colors duration-300">
                                Send Message
                            </button>
                        </form>
                    </FadeIn>
                </div>
            </section>

            <Footer />
        </main>
    );
}
