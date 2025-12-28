"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

// Real Assets from makeupmastersunnysingh.com
const images = [
    { id: 1, src: "https://makeupmastersunnysingh.com/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-15-at-11.37.49-PM-2-1.jpeg", category: "Bridal", aspect: "aspect-[3/4]" },
    { id: 2, src: "https://makeupmastersunnysingh.com/wp-content/uploads/2025/01/whatsapp-image-2025-01-15-at-113734-pm.jpeg", category: "Portrait", aspect: "aspect-[4/3]" },
    { id: 3, src: "https://makeupmastersunnysingh.com/wp-content/uploads/2025/01/whatsapp-image-2025-01-15-at-113730-pm-1.jpeg", category: "Creative", aspect: "aspect-[3/4]" },
    { id: 4, src: "https://makeupmastersunnysingh.com/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-15-at-11.37.38-PM-2-1.jpeg", category: "Bridal", aspect: "aspect-[3/4]" },
    { id: 5, src: "https://makeupmastersunnysingh.com/wp-content/uploads/2025/07/WhatsApp-Image-2025-06-30-at-6.45.47-PM.jpeg", category: "Feature", aspect: "aspect-[4/5]" },
    { id: 6, src: "https://makeupmastersunnysingh.com/wp-content/uploads/2025/07/WhatsApp-Image-2025-06-30-at-6.45.26-PM.jpeg", category: "Bridal", aspect: "aspect-[3/4]" },
    { id: 7, src: "https://makeupmastersunnysingh.com/wp-content/uploads/2025/07/WhatsApp-Image-2025-06-30-at-6.45.14-PM-1-e1751369195347.jpeg", category: "Bridal", aspect: "aspect-[4/5]" },
    { id: 8, src: "https://makeupmastersunnysingh.com/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-15-at-11.37.32-PM-3.jpeg", category: "Portrait", aspect: "aspect-[3/4]" },
];

export default function GalleryMasonry() {
    const [selectedId, setSelectedId] = useState<number | null>(null);

    // Close lightbox on escape key
    if (typeof window !== "undefined") {
        window.addEventListener("keydown", (e) => {
            if (e.key === "Escape") setSelectedId(null);
        })
    }

    return (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {images.map((img, index) => (
                <motion.div
                    key={img.id}
                    layoutId={`image-${img.id}`}
                    onClick={() => setSelectedId(img.id)}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative cursor-pointer overflow-hidden rounded-lg group break-inside-avoid shadow-sm hover:shadow-gold/10 transition-shadow ${img.aspect} bg-muted`}
                >
                    <motion.img
                        src={img.src}
                        alt={img.category}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-white text-sm font-medium tracking-widest uppercase bg-black/50 px-2 py-1 rounded">
                            {img.category}
                        </span>
                    </div>
                </motion.div>
            ))
            }

            <AnimatePresence>
                {selectedId && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedId(null)}
                        className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        {/* Close Button */}
                        <button className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-50">
                            <X size={32} />
                        </button>

                        <div
                            className="relative w-full h-full max-w-6xl max-h-[90vh] flex items-center justify-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <motion.img
                                layoutId={`image-${selectedId}`}
                                src={images.find(i => i.id === selectedId)?.src}
                                alt="Selected View"
                                className="max-w-full max-h-full object-contain shadow-2xl rounded-sm"
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div >
    );
}
