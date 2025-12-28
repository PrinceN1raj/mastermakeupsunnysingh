import Link from 'next/link';
import { Button } from '@/components/ui/Button';

const services = [
    {
        title: 'Bridal Makeup',
        description: 'Exquisite bridal looks tailored for your special day. Includes HD and Airbrush options.',
        price: 'Starting at ₹15,000',
        image: 'https://images.unsplash.com/photo-1595959183082-7bce7084ebcc?q=80&w=2070&auto=format&fit=crop',
    },
    {
        title: 'Party Makeup',
        description: 'Glamorous and long-lasting makeup for parties, engagements, and special events.',
        price: 'Starting at ₹3,500',
        image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2069&auto=format&fit=crop',
    },
    {
        title: 'Hair Styling',
        description: 'Professional hair styling to complement your makeup and complete your look.',
        price: 'Included / Custom',
        image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop',
    },
];

export function ServicesGrid() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">Our Services<span className="text-gold">.</span></h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">Explore our range of professional beauty services designed to make you shine.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {services.map((service, index) => (
                        <div key={index} className="group text-center">
                            <div className="relative w-64 h-64 mx-auto mb-6 rounded-full overflow-hidden border-4 border-gray-50 group-hover:border-gold transition-colors duration-500">
                                <div
                                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    style={{ backgroundImage: `url(${service.image})` }}
                                />
                            </div>
                            <h3 className="font-heading text-2xl font-bold mb-3 group-hover:text-gold transition-colors">{service.title}</h3>
                            <p className="text-gray-500 mb-4 px-4">{service.description}</p>
                            <p className="font-medium text-sm mb-6 text-black/70">{service.price}</p>
                            <Link href="/services">
                                <Button variant="outline" size="sm" className="hover:bg-gold hover:text-black hover:border-gold">Inquire Now</Button>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
