import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { api } from '../services/api';

interface Testimonial {
  id: number;
  customer_name: string;
  role_or_location?: string;
  image_url?: string;
  rating: number;
  review_text: string;
  outfit_type?: string;
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  { id: 1, customer_name: "Pooja Sharma", role_or_location: "Mumbai", rating: 5, review_text: "Classy Missy Wardrobe made my bridal lehenga dream come true! I sent them a Pinterest photo and they stitched it exactly to my measurements.", outfit_type: "Bridal Lehenga", image_url: "/uploads/red_lehenga.png" },
  { id: 2, customer_name: "Ritu Verma", role_or_location: "Delhi", rating: 5, review_text: "Loved the velvet crop top & tiered skirt set! Fitting was 100% accurate without even visiting the boutique in person.", outfit_type: "Indo-Western", image_url: "/uploads/black_indo_western.png" },
  { id: 3, customer_name: "Sneha Kapoor", role_or_location: "Bangalore", rating: 5, review_text: "Bought the baby tulle princess dress for my daughter's 1st birthday. Super soft lining & amazing quality!", outfit_type: "Kids Wear", image_url: "/uploads/baby_pink_tulle_dress.png" }
];

export const TestimonialsSection: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(DEFAULT_TESTIMONIALS);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await api.get('/testimonials');
        if (Array.isArray(res.data) && res.data.length > 0) {
          setTestimonials(res.data);
        } else {
          setTestimonials(DEFAULT_TESTIMONIALS);
        }
      } catch (err) {
        setTestimonials(DEFAULT_TESTIMONIALS);
      }
    };
    fetchTestimonials();
  }, []);

  const displayList = Array.isArray(testimonials) && testimonials.length > 0 ? testimonials : DEFAULT_TESTIMONIALS;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % displayList.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + displayList.length) % displayList.length);
  };

  const current = displayList[currentIndex % displayList.length] || DEFAULT_TESTIMONIALS[0];

  return (
    <section id="testimonials" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B76E79]/10 text-[#B76E79] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Loved By Fashion Lovers</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#222222]">
            Client Stories & <span className="gold-gradient-text italic">Reviews</span>
          </h2>
        </div>

        {/* Carousel Card */}
        <div className="max-w-4xl mx-auto relative">
          <motion.div
            key={current.id || currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8 sm:p-12 rounded-3xl border border-[#D4AF37]/20 shadow-2xl relative"
          >
            <Quote className="absolute top-6 right-6 w-16 h-16 text-[#B76E79]/15 pointer-events-none" />

            <div className="flex flex-col sm:flex-row items-center gap-8 text-left">
              {current.image_url && (
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden shrink-0 border-4 border-[#FFF7F5] shadow-lg">
                  <img
                    src={current.image_url}
                    alt={current.customer_name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-4 text-center sm:text-left flex-1">
                {/* Rating */}
                <div className="flex items-center justify-center sm:justify-start gap-1 text-[#D4AF37]">
                  {[...Array(current.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-sm sm:text-base text-gray-700 italic leading-relaxed">
                  "{current.review_text}"
                </p>

                <div>
                  <h4 className="font-heading text-lg font-bold text-[#222222]">
                    {current.customer_name}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {current.role_or_location} • <span className="text-[#B76E79] font-medium">{current.outfit_type}</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Carousel Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-[#FFF7F5] border border-gray-200 text-gray-700 hover:bg-[#B76E79] hover:text-white transition-all shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-1.5">
              {displayList.map((_, idx) => (
                <div
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full cursor-pointer transition-all ${
                    currentIndex === idx ? 'w-8 bg-[#B76E79]' : 'w-2 bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-[#FFF7F5] border border-gray-200 text-gray-700 hover:bg-[#B76E79] hover:text-white transition-all shadow-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
