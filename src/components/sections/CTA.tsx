import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function CTA() {
    return (
        <section className="py-24 bg-black text-white text-center">
            <div className="container mx-auto px-4">
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">Ready for Your Transformation?</h2>
                <p className="text-gray-400 mb-10 max-w-2xl mx-auto text-lg">
                    Book your session today and let us create a look that's uniquely yours.
                </p>
                <Link href="/contact">
                    <Button size="lg" className="bg-white text-black hover:bg-gold hover:text-black min-w-[200px]">
                        Get in Touch
                    </Button>
                </Link>
            </div>
        </section>
    );
}
