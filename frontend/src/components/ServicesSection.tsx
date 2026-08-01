import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { api, type ServiceItem } from '../services/api';

interface ServicesSectionProps {
  onSelectCategory: (category: string) => void;
}

const DEFAULT_IMAGE = "/uploads/saree.png";

const DEFAULT_SERVICES: ServiceItem[] = [
  { id: 1, title: 'Customized Lehenga', category: 'Lehenga', description: 'Bridal, Sangeet & Reception lehengas tailored with custom kali and can-can flare.', icon_name: 'Crown', image_url: DEFAULT_IMAGE },
  { id: 2, title: 'Customized Saree', category: 'Saree', description: 'Pre-stitched ready sarees, designer blouses, and handloom embroidered sarees.', icon_name: 'Gem', image_url: DEFAULT_IMAGE },
  { id: 3, title: 'Designer Suits', category: 'Suit', description: 'Anarkali, Sharara, Gharara & Straight cut suits with intricate zari embroidery.', icon_name: 'Sparkles', image_url: DEFAULT_IMAGE },
  { id: 4, title: 'Western Gowns', category: 'Western', description: 'Corset gowns, slip dresses, cocktail wear & structured blazer dresses.', icon_name: 'Sparkle', image_url: DEFAULT_IMAGE },
  { id: 5, title: 'Bridal Trousseau', category: 'Bridal', description: 'Complete royal wedding trousseau with bespoke hand embroidery.', icon_name: 'Crown', image_url: DEFAULT_IMAGE },
  { id: 6, title: 'Kids Couture', category: 'Kids', description: 'Comfortable & hypoallergenic designer dresses for little princesses.', icon_name: 'Baby', image_url: DEFAULT_IMAGE },
  { id: 7, title: 'Indo-Western Party Wear', category: 'Party Wear', description: 'Contemporary draped saree & lehenga set featuring real mirror work.', icon_name: 'Layers', image_url: DEFAULT_IMAGE },
  { id: 8, title: 'Designer Blouse Crafting', category: 'Saree', description: 'Bustiers, deep back cuts, boat necks, and heavily embroidered blouse pieces.', icon_name: 'Scissors', image_url: DEFAULT_IMAGE }
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectCategory }) => {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      try {
        const res = await api.get('/services');
        if (res.data && res.data.length > 0) {
          setServices(res.data);
        } else {
          setServices(DEFAULT_SERVICES);
        }
      } catch (err) {
        setServices(DEFAULT_SERVICES);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const displayList = services.length > 0 ? services : DEFAULT_SERVICES;

  return (
    <section id="services" className="py-20 bg-[#FFF7F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#B76E79]/10 text-[#B76E79] text-xs font-semibold uppercase tracking-widest border border-[#B76E79]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Custom Fashion Expertise</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#222222]">
            Bespoke Services <span className="gold-gradient-text italic">& Tailored Categories</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Tap any image card to start customizing your personalized dream outfit.
          </p>
        </div>

        {/* Services Image Grid with Hover Text */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse bg-gray-200 rounded-3xl h-80 border border-gray-300" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayList.map((service, index) => {
              const imgUrl = service.image_url || DEFAULT_IMAGE;
              const isVideo = service.image_url?.endsWith('.mp4') || service.image_url?.endsWith('.webm');

              return (
                <motion.div
                  key={service.id || index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  onClick={() => onSelectCategory(service.category)}
                  className="rounded-3xl overflow-hidden shadow-xl border-2 border-white hover-lift cursor-pointer group relative aspect-[3/4] flex flex-col justify-end text-left bg-black"
                >
                  {/* Background Image or Video */}
                  {isVideo ? (
                    <video
                      src={imgUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90"
                    />
                  ) : (
                    <img
                      src={imgUrl}
                      alt={service.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90"
                    />
                  )}

                  {/* Dark Gradient Overlay for Hover Text */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent group-hover:from-black/95 group-hover:via-black/70 transition-all duration-300 pointer-events-none" />

                  {/* Top Category Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest border border-[#D4AF37]/40 shadow-md">
                      {service.category}
                    </span>
                  </div>

                  {/* Content Container (Hover Reveal) */}
                  <div className="relative z-10 p-6 space-y-3 text-white">
                    <h3 className="font-heading text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-tight">
                      {service.title}
                    </h3>

                    <p className="text-xs text-gray-200 line-clamp-3 leading-relaxed opacity-85 group-hover:opacity-100 transition-opacity">
                      {service.description}
                    </p>

                    <div className="pt-2 flex items-center justify-between text-xs font-bold text-[#D4AF37] group-hover:text-white transition-colors">
                      <span className="uppercase tracking-wider">Customize Outfit</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
