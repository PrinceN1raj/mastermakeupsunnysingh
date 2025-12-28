import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function Hero() {
    return (
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-black">
            {/* Background Image */}
            <div
                className="absolute inset-0 z-0 opacity-60"
                style={{
                    backgroundImage:
                        'url(https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2071&auto=format&fit=crop)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            />

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 z-10" />

            {/* Content */}
            <div className="relative z-20 text-center max-w-4xl px-4">
                <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                    Transforming Beauty,<br />
                    <span className="text-gold italic">One Brush Stroke</span> at a Time
                </h1>
                <p className="text-gray-200 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light tracking-wide">
                    Professional makeup tailored to your unique style for weddings, events, and editorials.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/contact">
                        <Button size="lg" className="min-w-[180px]">
                            Book Now
                        </Button>
                    </Link>
                    <Link href="/portfolio">
                        <Button
                            variant="outline"
                            size="lg"
                            className="min-w-[180px] text-white border-white hover:bg-white hover:text-black hover:border-white"
                        >
                            View Portfolio
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
