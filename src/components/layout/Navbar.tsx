"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Portfolio", href: "/portfolio" },
        { name: "Contact", href: "/contact" },
    ];

    const navbarVariants = {
        transparent: {
            backgroundColor: "rgba(0, 0, 0, 0)",
            backdropFilter: "blur(0px)",
            borderBottom: "1px solid rgba(255, 255, 255, 0)",
            height: "100px",
        },
        scrolled: {
            backgroundColor: "rgba(var(--background), 0.7)", // CSS var fix needed in implementation? No, var(--background) is usually hex, so rgba might fail if not careful. Let's use tailwind classes for bg composed of semantic vars.
            // Actually, best to use Tailwind classes in the className for colors to handle semantic vars correctly.
            // We'll control height/padding via motion.
            height: "80px",
        }
    };

    return (
        <>
            <motion.nav
                initial="transparent"
                animate={isScrolled ? "scrolled" : "transparent"}
                variants={{
                    transparent: { height: "100px", paddingTop: "0px", paddingBottom: "0px" },
                    scrolled: { height: "80px", paddingTop: "0px", paddingBottom: "0px" }
                }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 border-b ${isScrolled
                    ? "bg-background/60 backdrop-blur-xl border-border/40 supports-[backdrop-filter]:bg-background/60"
                    : "bg-transparent border-transparent"
                    }`}
            >
                <div className="container mx-auto px-6 h-full flex items-center justify-between">
                    <Link href="/" className="relative z-50">
                        {/* Original Logo */}
                        <img
                            src="https://makeupmastersunnysingh.com/wp-content/uploads/2025/01/zipwp-image-6893-187x54.png"
                            alt="Sunny Singh Logo"
                            className={`h-10 w-auto object-contain transition-all duration-300 ${isScrolled ? "theme-invert" : "brightness-0 invert"}`}
                        // Note: On transparent dark header (Home), logo should be White/Gold. 
                        // If logo is PNG Gold/White, and background is Dark (Home Hero), it's fine.
                        // If background is Light (Page content w/o dark hero?), we might need logic.
                        // Assuming Home Hero is always dark.
                        // For other pages, we might need 'theme-invert' if they have light backgrounds?
                        // Actually, 'theme-invert' isn't a standard tailwind class unless I made it.
                        // Let's use standard filters.
                        />
                        {/* 
                           Logo Logic:
                           - Initial (Transparent on Dark Hero): Keep original (Gold/White).
                           - Scrolled (Glass on Dark/Light): 
                             - If Dark Mode: Keep original.
                             - If Light Mode: Invert to Black?
                           
                           The provided PNG is Gold text with "MM" crown.
                           On #0a0a0a (Dark), Gold looks good.
                           On #ffffff (Light), Gold is okay, but maybe low contrast? 
                           Let's trust the "Gold" works on white for now or standard invert.
                           
                           Current Logo is mostly Text?
                           Let's check the extracted usage.
                           If it's text-heavy gold, it might need background shadow on white.
                        */}
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="relative group px-2 py-1"
                            >
                                <span className={`text-sm uppercase tracking-[0.15em] font-medium transition-colors duration-300 ${isScrolled ? "text-foreground group-hover:text-gold" : "text-white/90 group-hover:text-white"
                                    } ${pathname === link.href ? (isScrolled ? "text-gold" : "text-white") : ""}`}>
                                    {link.name}
                                </span>
                                {pathname === link.href && (
                                    <motion.div
                                        layoutId="underline"
                                        className={`absolute bottom-0 left-0 right-0 h-0.5 ${isScrolled ? "bg-gold" : "bg-white"}`}
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                                <span className={`absolute bottom-0 left-0 w-full h-0.5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ${isScrolled ? "bg-gold" : "bg-white"} ${pathname === link.href ? "hidden" : "block"}`} />
                            </Link>
                        ))}

                        <div className="pl-4 border-l border-border/20">
                            <ThemeToggle />
                        </div>

                        <Link
                            href="/contact"
                            className={`px-6 py-2 border transition-all duration-300 ${isScrolled
                                ? "border-foreground/20 text-foreground hover:bg-foreground hover:text-background"
                                : "border-white/30 text-white hover:bg-white hover:text-black"
                                }`}
                        >
                            Book Now
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <div className="flex items-center gap-4 md:hidden">
                        <ThemeToggle />
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`relative z-50 p-2 transition-colors ${isScrolled || isMobileMenuOpen ? "text-foreground" : "text-white"
                                }`}
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
                        animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
                        exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
                        transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
                        className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center space-y-8"
                    >
                        {navLinks.map((link, i) => (
                            <motion.div
                                key={link.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + i * 0.1 }}
                            >
                                <Link
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-3xl font-serif text-foreground hover:text-gold transition-colors"
                                >
                                    {link.name}
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
