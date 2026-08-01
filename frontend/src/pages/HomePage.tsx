import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { VisualConceptBanner } from '../components/VisualConceptBanner';
import { AboutSection } from '../components/AboutSection';
import { ServicesSection } from '../components/ServicesSection';
import { CustomerJourneyTimeline } from '../components/CustomerJourneyTimeline';
import { InstagramSection } from '../components/InstagramSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { Scissors, Crown, Play, ExternalLink } from 'lucide-react';

const INSTAGRAM_REEL_URL = "https://www.instagram.com/classy_missy_wardrobe_/reel/DWxyKxvDO9_1gwbsjFNwvW5vhfsrqZPD7Dt-ZQ0/";

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div>
      <Hero onDesignOutfitClick={() => navigate('/custom-design')} />

      <VisualConceptBanner />

      <AboutSection />

      <ServicesSection onSelectCategory={(cat) => navigate(`/collections?category=${cat}`)} />

      <section className="py-20 bg-gradient-to-r from-[#1C1819] via-[#2A2325] to-[#1C1819] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest">
            <Crown className="w-4 h-4" />
            <span>Handcrafted Couture Reel Experience</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight">
            Have a Photo of an Outfit You Love? <br />
            <span className="text-[#D4AF37] italic font-normal">We Will Stitch It For You</span>
          </h2>

          <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Watch our featured tailoring reel on Instagram <strong>@classy_missy_wardrobe_</strong> or upload your own Pinterest pins and photos. Discuss your preferred budget and receive a 100% custom-stitched outfit at your doorstep.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href={INSTAGRAM_REEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 text-xs font-semibold uppercase tracking-wider rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B76E79] text-white shadow-xl flex items-center gap-2 hover:scale-105 transition-transform"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Watch Featured Reel on Instagram</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <Link
              to="/custom-design"
              className="px-8 py-4 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964] shadow-xl flex items-center gap-2"
            >
              <Scissors className="w-4 h-4" />
              <span>Start Custom Outfit Request</span>
            </Link>
          </div>
        </div>
      </section>

      <CustomerJourneyTimeline />

      <InstagramSection />

      <TestimonialsSection />
    </div>
  );
};
