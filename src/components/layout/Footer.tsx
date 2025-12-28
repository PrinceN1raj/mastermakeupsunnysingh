import { SocialLinks } from "@/components/ui/SocialLinks";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-muted text-muted-foreground py-16 border-t border-border">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="inline-block mb-6">
                            <img
                                src="https://makeupmastersunnysingh.com/wp-content/uploads/2025/01/zipwp-image-6893-187x54.png"
                                alt="Sunny Singh Logo"
                                className="h-10 w-auto object-contain theme-invert opacity-90"
                            />
                        </Link>
                        <p className="max-w-md mb-8 font-light">
                            Elevating natural beauty with artistic precision. Based in Karnal, creating timeless looks for brides across India.
                        </p>
                        <SocialLinks className="mt-2" />
                    </div>

                    <div>
                        <h3 className="text-foreground font-bold tracking-widest uppercase mb-6 text-sm">Explore</h3>
                        <ul className="space-y-4">
                            <li><Link href="/about" className="hover:text-foreground transition-colors">About Sunny</Link></li>
                            <li><Link href="/services" className="hover:text-foreground transition-colors">Services</Link></li>
                            <li><Link href="/portfolio" className="hover:text-foreground transition-colors">Portfolio</Link></li>
                            <li><Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-foreground font-bold tracking-widest uppercase mb-6 text-sm">Contact</h3>
                        <ul className="space-y-4">
                            <li>Karnal, Haryana, India</li>
                            <li>+91 9996162673</li>
                            <li>makeoverbysunny@gmail.com</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-light">
                    <p>&copy; {new Date().getFullYear()} Makeup Master Sunny Singh. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
