import React from 'react';
import { ServicesSection } from '../components/ServicesSection';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { useNavigate } from 'react-router-dom';
import { Crown } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-24 pb-16">
      <PageHeroBanner
        sectionKey="services_hero"
        defaultTitle="Our Tailoring & Custom Services"
        defaultSubtitle="From bridal lehengas to kids festive dresses and western gowns — select any category below to begin your custom outfit request."
        icon={<Crown className="w-3.5 h-3.5 text-[#D4AF37]" />}
      />

      <ServicesSection onSelectCategory={(cat) => navigate(`/collections?category=${cat}`)} />
    </div>
  );
};
