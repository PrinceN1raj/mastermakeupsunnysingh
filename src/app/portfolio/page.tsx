import GalleryMasonry from "@/components/GalleryMasonry";
import { FadeIn, SplitText } from "@/components/motion/anim-wrappers";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Portfolio | Makeup Master Sunny Singh",
};

export default function PortfolioPage() {
    return (
        <main className="min-h-screen bg-background pt-32 pb-24">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-6">
                        <SplitText text="Our Masterpieces" />
                    </h1>
                    <FadeIn delay={0.2} className="text-muted-foreground font-light text-lg">
                        Witness the artistry that defines our legacy. From traditional Indian bridal elegance to contemporary editorial glam.
                    </FadeIn>
                </div>

                <GalleryMasonry />
            </div>
        </main>
    );
}
