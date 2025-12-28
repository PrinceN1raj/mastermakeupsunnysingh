"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { Menu, X } from "lucide-react";

// Nav Data
const LINKS = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
];

export function TopDockNav() {
    return (
        <>
            <FixedLogo />
            <DesktopDock />
            <MobileNav />
        </>
    );
}

function DesktopDock() {
    let mouseX = useMotionValue(Infinity);
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);
    const pathname = usePathname();

    // Scroll Logic: Hide on scroll down, show on scroll up
    // Also show initially.
    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    return (
        <motion.div
            className="fixed top-6 left-0 right-0 z-50 flex justify-center hidden md:flex pointer-events-none"
            initial={{ y: -150, opacity: 0, scale: 0.9 }}
            animate={{
                y: hidden ? -150 : 0,
                opacity: 1,
                scale: 1
            }}
            transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
            }}
            onMouseMove={(e) => mouseX.set(e.pageX)}
            onMouseLeave={() => mouseX.set(Infinity)}
        >
            <motion.div
                className={cn(
                    "mx-auto flex h-24 items-end gap-16 rounded-full px-24 pb-6 pointer-events-auto",
                    "bg-background/60 backdrop-blur-3xl border border-white/20 dark:border-white/10 shadow-2xl shadow-black/10 dark:shadow-black/40"
                )}
            >
                {LINKS.map((link) => (
                    <DockIcon key={link.href} mouseX={mouseX} href={link.href} isActive={pathname === link.href}>
                        {link.name}
                    </DockIcon>
                ))}

                {/* Divide line */}
                <div className="h-8 w-[1px] bg-border/50 self-center mx-1" />

                <div className="self-center flex items-center">
                    <ThemeToggle />
                </div>
            </motion.div>
        </motion.div>
    );
}

function DockIcon({ mouseX, children, href, isActive }: { mouseX: any, children: React.ReactNode, href: string, isActive: boolean }) {
    let ref = useRef<HTMLDivElement>(null);

    let distance = useTransform(mouseX, (val: number) => {
        let bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
        return val - bounds.x - bounds.width / 2;
    });

    let widthSync = useTransform(distance, [-150, 0, 150], [50, 100, 50]);
    let width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

    return (
        <Link href={href} className="relative z-10">
            <motion.div
                ref={ref}
                style={{ width }}
                className={cn(
                    "aspect-square rounded-full flex items-center justify-center relative group isolate",
                    isActive ? "bg-gold/20" : "hover:bg-white/10 dark:hover:bg-white/5"
                )}
            >
                <AnimatePresence>
                    {isActive && (
                        <motion.div
                            layoutId="activeDockIndicator"
                            className="absolute -bottom-2 w-1.5 h-1.5 bg-gold rounded-full"
                        />
                    )}
                </AnimatePresence>

                <span className={cn(
                    "text-xs md:text-sm font-medium tracking-wide transition-colors duration-200",
                    isActive ? "text-gold" : "text-muted-foreground group-hover:text-foreground"
                )}>
                    {children}
                </span>
            </motion.div>
        </Link>
    );
}

function MobileNav() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    return (
        <div className="md:hidden fixed top-4 right-4 z-50">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-3 bg-background/80 backdrop-blur-md rounded-full border border-border/50 shadow-lg"
            >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: -20 }}
                        className="absolute right-0 top-14 w-48 p-2 rounded-2xl bg-background/90 backdrop-blur-xl border border-border/50 shadow-2xl flex flex-col gap-1 origin-top-right"
                    >
                        {LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className={cn(
                                    "px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                                    pathname === link.href ? "bg-gold/10 text-gold" : "hover:bg-muted text-foreground"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="h-[1px] bg-border/50 my-1" />
                        <div className="px-2 py-1 flex justify-center">
                            <ThemeToggle />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

function FixedLogo() {
    return (
        <Link href="/" className="fixed top-8 left-8 z-50 hidden md:block">
            <img
                src="https://makeupmastersunnysingh.com/wp-content/uploads/2025/01/zipwp-image-6893-187x54.png"
                alt="Makeup Master Logo"
                className="h-10 w-auto hover:opacity-100 transition-all dark:filter-none [filter:brightness(0)_saturate(100%)_invert(77%)_sepia(33%)_saturate(644%)_hue-rotate(358deg)_brightness(101%)_contrast(88%)]"
            />
        </Link>
    )
}
