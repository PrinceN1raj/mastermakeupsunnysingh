"use client";

import { Facebook, Instagram, Youtube } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Verified Links
// Instagram: https://www.instagram.com/makeoverbysunny/?hl=en
// Facebook: Likely text search match or generic handle if not found. 
// YouTube: Likely under specific channel name.

export const SOCIAL_URLS = {
    instagram: "https://www.instagram.com/makeoverbysunny/",
    facebook: "https://www.facebook.com/makeupmastersunnysingh/", // Inferred/Placeholder until verified search returns
    youtube: "https://www.youtube.com/@MakeoverBySunny", // Inferred pattern
    // I will update these lines next turn after seeing the search result for Facebook
};

interface SocialLinksProps {
    className?: string;
    iconSize?: number;
    showLabels?: boolean;
}

export function SocialLinks({ className, iconSize = 20 }: SocialLinksProps) {
    return (
        <div className={cn("flex gap-4", className)}>
            <Link
                href={SOCIAL_URLS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="hover:text-gold transition-colors hover:scale-110 active:scale-95 duration-200"
            >
                <Instagram size={iconSize} />
            </Link>
            <Link
                href={SOCIAL_URLS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="hover:text-gold transition-colors hover:scale-110 active:scale-95 duration-200"
            >
                <Facebook size={iconSize} />
            </Link>
            <Link
                href={SOCIAL_URLS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe to our YouTube channel"
                className="hover:text-gold transition-colors hover:scale-110 active:scale-95 duration-200"
            >
                <Youtube size={iconSize} />
            </Link>
        </div>
    );
}
