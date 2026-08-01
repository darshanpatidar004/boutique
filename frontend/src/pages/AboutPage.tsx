import React from 'react';
import { AboutSection } from '../components/AboutSection';
import { CustomerJourneyTimeline } from '../components/CustomerJourneyTimeline';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { Crown, ShieldCheck, Heart, Scissors, PackageCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-24 pb-16">
      <PageHeroBanner
        sectionKey="about_hero"
        defaultTitle="About Classy Missy Wardrobe"
        defaultSubtitle="A luxury bespoke fashion boutique founded by a professional designer creating customized outfits for women and kids."
        icon={<Crown className="w-3.5 h-3.5 text-[#D4AF37]" />}
      />

      <AboutSection />

      <section className="py-16 bg-[#FFF7F5] border-y border-[#B76E79]/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-2">
            <ShieldCheck className="w-8 h-8 text-[#B76E79]" />
            <h3 className="font-heading text-lg font-bold text-[#222222]">100% Fit Guarantee</h3>
            <p className="text-xs text-gray-500">Every garment is stitched with 2-3 inches of interior margin and tested against precise client measurements.</p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-2">
            <Heart className="w-8 h-8 text-[#D4AF37]" />
            <h3 className="font-heading text-lg font-bold text-[#222222]">Pure Premium Fabrics</h3>
            <p className="text-xs text-gray-500">Hand-selected raw silk, organza, chiffon, georgette, and pure zari threads from certified weavers.</p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-2">
            <PackageCheck className="w-8 h-8 text-[#B76E79]" />
            <h3 className="font-heading text-lg font-bold text-[#222222]">Global Doorstep Delivery</h3>
            <p className="text-xs text-gray-500">We carefully package and ship custom outfits to clients across Pan-India and internationally.</p>
          </div>
        </div>
      </section>

      <CustomerJourneyTimeline />

      <div className="text-center pt-12">
        <Link
          to="/custom-design"
          className="inline-flex items-center gap-2 px-8 py-4 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white shadow-xl hover:bg-[#9E5964]"
        >
          <Scissors className="w-4 h-4" />
          <span>Design Your Custom Outfit Now</span>
        </Link>
      </div>
    </div>
  );
};
