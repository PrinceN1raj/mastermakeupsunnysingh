import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function AboutPreview() {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Image Column */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="aspect-[4/5] bg-gray-200 relative z-10">
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=2080&auto=format&fit=crop)' }}
                            />
                        </div>
                        {/* Decorative Element */}
                        <div className="absolute -bottom-6 -left-6 w-full h-full border-2 border-gold z-0" />
                    </div>

                    {/* Text Column */}
                    <div className="w-full lg:w-1/2">
                        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">The Journey<br />of Sunny Singh<span className="text-gold">.</span></h2>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            With a passion for art and a keen eye for detail, Sunny Singh has been transforming appearances and boosting confidence for over a decade. Starting as a self-taught enthusiast, he has honed his skills to become a sought-after name in the industry.
                        </p>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            "Makeup is not just about covering up; it's about revealing the inner beauty and strength of every individual. My goal is to make every client feel like the best version of themselves."
                        </p>
                        <Link href="/about">
                            <Button>Read More</Button>
                        </Link>
                    </div>

                </div>
            </div>
        </section>
    );
}
