export default function AboutPage() {
    return (
        <div>
            <div className="bg-background text-foreground py-24 text-center">
                <h1 className="font-heading text-4xl md:text-6xl font-bold mb-4">About Sunny<span className="text-gold">.</span></h1>
            </div>
            <div className="container mx-auto px-4 py-16 max-w-3xl">
                <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                    Sunny Singh is a dedicated makeup artist with over 10 years of experience in the beauty industry. Specializing in bridal and event makeup, Sunny believes in enhancing natural beauty rather than masking it.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground">
                    His journey began as a passion project and has evolved into a full-fledged career, serving hundreds of happy brides and clients across the region.
                </p>
            </div>
        </div>
    );
}
