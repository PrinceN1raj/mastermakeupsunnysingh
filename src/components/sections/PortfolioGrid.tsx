import Link from 'next/link';
import { Button } from '@/components/ui/Button';

const portfolioItems = [
    'https://images.unsplash.com/photo-1526045612212-70caf35c14df?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1481146740627-2b0e6e736a5a?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1594910243428-c114524497e5?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1505367500599-44754877e562?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1493016668356-6512eb24fd18?q=80&w=2069&auto=format&fit=crop',
];

export function PortfolioGrid() {
    return (
        <section className="py-24 bg-neutral-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-2">Selected Works<span className="text-gold">.</span></h2>
                        <p className="text-gray-500">A curation of our recent transformations.</p>
                    </div>
                    <Link href="/portfolio" className="hidden md:block">
                        <Button variant="outline">View Full Gallery</Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {portfolioItems.map((src, index) => (
                        <div key={index} className="aspect-[3/4] group relative overflow-hidden bg-gray-200">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                style={{ backgroundImage: `url(${src})` }}
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                        </div>
                    ))}
                </div>

                <div className="md:hidden mt-8 text-center">
                    <Link href="/portfolio">
                        <Button variant="outline" className="w-full">View Full Gallery</Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
