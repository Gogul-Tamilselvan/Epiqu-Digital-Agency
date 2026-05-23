"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";

export default function CaseStudyGallery({ images }: { images: string[] }) {
  const [galleryIndex, setGalleryIndex] = useState(0);

  if (!images || images.length === 0) return null;

  return (
    <div className="mt-16">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <Images className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-2xl font-display font-medium text-foreground">
          Results Gallery
        </h2>
      </div>
      
      {/* Main Gallery Image */}
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-secondary/30 mb-4">
        <img
          src={images[galleryIndex]}
          alt={`Result ${galleryIndex + 1}`}
          className="w-full h-full object-contain"
        />
        
        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={() => setGalleryIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/90 border border-border/50 flex items-center justify-center hover:bg-background transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-foreground" />
            </button>
            <button
              onClick={() => setGalleryIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/90 border border-border/50 flex items-center justify-center hover:bg-background transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-foreground" />
            </button>
          </>
        )}
        
        {/* Image Counter */}
        <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-background/90 rounded-full text-sm font-medium">
          {galleryIndex + 1} / {images.length}
        </div>
      </div>
      
      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {images.map((img, index) => (
            <button
              key={index}
              onClick={() => setGalleryIndex(index)}
              className={`shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                index === galleryIndex 
                  ? "border-primary ring-2 ring-primary/20" 
                  : "border-border/50 hover:border-foreground/30"
              }`}
            >
              <img
                src={img}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
