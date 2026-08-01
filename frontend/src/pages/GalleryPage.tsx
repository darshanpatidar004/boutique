import React from 'react';
import { GallerySection } from '../components/GallerySection';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { Camera } from 'lucide-react';

export const GalleryPage: React.FC = () => {
  return (
    <div className="pt-24 pb-16">
      <PageHeroBanner
        sectionKey="gallery_hero"
        defaultTitle="Client Creations & Transformations"
        defaultSubtitle="Browse real photos and videos of outfits stitched for our happy clients. Tap any card to view Before & After transformations."
        icon={<Camera className="w-3.5 h-3.5 text-[#D4AF37]" />}
      />

      <GallerySection />
    </div>
  );
};
