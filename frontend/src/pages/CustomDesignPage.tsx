import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { CustomOutfitBuilder } from '../components/CustomOutfitBuilder';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { Scissors } from 'lucide-react';
import type { CollectionItem } from '../services/api';

interface CustomDesignPageProps {
  onOpenMeasurementGuide: () => void;
}

export const CustomDesignPage: React.FC<CustomDesignPageProps> = ({ onOpenMeasurementGuide }) => {
  const [searchParams] = useSearchParams();
  const itemTitle = searchParams.get('title');
  const itemCategory = searchParams.get('category');
  const itemImage = searchParams.get('image');

  const initialItem: CollectionItem | null = itemTitle ? {
    id: 999,
    title: itemTitle,
    category: itemCategory || 'Lehenga',
    image_url: itemImage || '/uploads/saree.png',
    is_featured: false
  } : null;

  return (
    <div className="pt-24 pb-16">
      <PageHeroBanner
        sectionKey="custom_design_hero"
        defaultTitle="Design Your Bespoke Outfit"
        defaultSubtitle="Upload your inspiration photos, Pinterest links, or video references. Set your budget and size parameters to receive a custom tailored garment."
        icon={<Scissors className="w-3.5 h-3.5 text-[#D4AF37]" />}
      />

      <CustomOutfitBuilder
        initialItem={initialItem}
        onOpenMeasurementGuide={onOpenMeasurementGuide}
      />
    </div>
  );
};
