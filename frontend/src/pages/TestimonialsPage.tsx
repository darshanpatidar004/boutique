import React from 'react';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { Star, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export const TestimonialsPage: React.FC = () => {
  return (
    <div className="pt-24 pb-16">
      <PageHeroBanner
        sectionKey="testimonials_hero"
        defaultTitle="What Our Clients Say About Us"
        defaultSubtitle="Read real reviews from brides, festive shoppers, and parents who commissioned custom outfits with Classy Missy Wardrobe."
        icon={<Star className="w-3.5 h-3.5 text-[#D4AF37]" />}
      />

      <TestimonialsSection />

      <div className="text-center pt-8">
        <Link
          to="/custom-design"
          className="inline-flex items-center gap-2 px-8 py-4 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white shadow-xl hover:bg-[#9E5964]"
        >
          <Heart className="w-4 h-4" />
          <span>Become Our Next Happy Client</span>
        </Link>
      </div>
    </div>
  );
};
