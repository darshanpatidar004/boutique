import React from 'react';
import { ContactSection } from '../components/ContactSection';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { MapPin } from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <div className="pt-24 pb-16">
      <PageHeroBanner
        sectionKey="contact_hero"
        defaultTitle="Contact & Appointments"
        defaultSubtitle="Book a 1-on-1 virtual designer appointment, chat on WhatsApp, or send us a custom inquiry message."
        icon={<MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />}
      />

      <ContactSection />
    </div>
  );
};
