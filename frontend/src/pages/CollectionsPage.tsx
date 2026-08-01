import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CollectionsSection } from '../components/CollectionsSection';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { Sparkles } from 'lucide-react';
import type { CollectionItem } from '../services/api';

export const CollectionsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const navigate = useNavigate();

  const handleCustomizeItem = (item: CollectionItem) => {
    navigate(`/custom-design?title=${encodeURIComponent(item.title)}&category=${encodeURIComponent(item.category)}&image=${encodeURIComponent(item.image_url)}`);
  };

  return (
    <div className="pt-24 pb-16">
      <PageHeroBanner
        sectionKey="collections_hero"
        defaultTitle="Signature Boutique Collections"
        defaultSubtitle="Browse our sample handcrafted designs. Tap any outfit to customize its color, fabric, and measurements."
        icon={<Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />}
      />

      <CollectionsSection
        selectedCategoryFilter={initialCategory}
        onCustomizeItem={handleCustomizeItem}
      />
    </div>
  );
};
