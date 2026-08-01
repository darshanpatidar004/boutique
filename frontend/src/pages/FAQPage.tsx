import React from 'react';
import { FAQSection } from '../components/FAQSection';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FAQPage: React.FC = () => {
  return (
    <div className="pt-24 pb-16">
      <PageHeroBanner
        sectionKey="faq_hero"
        defaultTitle="Frequently Asked Questions"
        defaultSubtitle="Everything you need to know about photo submission, tailoring timelines, measurements, alterations, and shipping."
        icon={<HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" />}
      />

      <FAQSection />

      <div className="text-center pt-8">
        <p className="text-xs text-gray-500 mb-4">Still have questions?</p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white shadow-md hover:bg-[#9E5964]"
        >
          <span>Contact Boutique Designer</span>
        </Link>
      </div>
    </div>
  );
};
