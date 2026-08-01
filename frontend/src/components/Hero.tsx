import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Scissors, Play, ExternalLink, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getSection, type SectionMedia } from '../services/api';

interface HeroProps {
  onDesignOutfitClick: () => void;
}

const INSTAGRAM_REEL_URL = "https://www.instagram.com/classy_missy_wardrobe_/reel/DWxyKxvDO9_1gwbsjFNwvW5vhfsrqZPD7Dt-ZQ0/";
const DEFAULT_IMAGE = "/uploads/saree.png";

export const Hero: React.FC<HeroProps> = ({ onDesignOutfitClick }) => {
  const [sectionData, setSectionData] = useState<SectionMedia | null>(null);

  useEffect(() => {
    getSection('home_hero')
      .then((res) => setSectionData(res.data))
      .catch(() => {});
  }, []);

  const title = sectionData?.title || "Custom Fashion, Designed Only For You";
  const subtitle = sectionData?.subtitle || "Have an outfit photo from Pinterest, Instagram reels, or a wedding video? Share your reference picture, discuss your budget, and receive a precision custom-stitched outfit at your doorstep.";
  const mediaUrl = sectionData?.media_url || DEFAULT_IMAGE;
  const isVideo = sectionData?.media_type === 'video' || mediaUrl.endsWith('.mp4') || mediaUrl.endsWith('.webm');
  const btnText = sectionData?.button_text || "Start 4-Step Outfit Request";

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-[#FFF7F5]">
      <div className="absolute top-12 left-10 w-96 h-96 bg-[#B76E79]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[30rem] h-[30rem] bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-[#B76E79]/30 text-[#B76E79] text-xs font-semibold uppercase tracking-widest shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Bespoke Couture & Custom Tailoring</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#222222] leading-[1.15]">
              {title}
            </h1>

            <p className="text-gray-600 text-base sm:text-lg max-w-xl font-normal leading-relaxed">
              {subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onDesignOutfitClick}
                className="px-8 py-4 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964] transition-all duration-300 shadow-lg shadow-[#B76E79]/20 flex items-center justify-center gap-2 group hover:scale-105"
              >
                <Scissors className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                <span>{btnText}</span>
              </button>

              <Link
                to="/collections"
                className="px-8 py-4 text-xs font-semibold uppercase tracking-wider rounded-full border border-[#B76E79] text-[#B76E79] hover:bg-[#B76E79] hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Explore Signature Lookbook</span>
              </Link>
            </div>

            <div className="pt-8 border-t border-[#B76E79]/15 grid grid-cols-3 gap-4 text-xs text-gray-700">
              <div className="flex flex-col space-y-1">
                <span className="font-heading text-xl font-bold text-[#B76E79]">500+</span>
                <span className="text-[11px] text-gray-500 font-medium">Custom Outfits Stitched</span>
              </div>
              <div className="flex flex-col space-y-1">
                <span className="font-heading text-xl font-bold text-[#D4AF37]">100%</span>
                <span className="text-[11px] text-gray-500 font-medium">Fit Guarantee</span>
              </div>
              <div className="flex flex-col space-y-1">
                <span className="font-heading text-xl font-bold text-[#B76E79]">Global</span>
                <span className="text-[11px] text-gray-500 font-medium">Doorstep Shipping</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Media (Image or Video) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-4 border-white group">
              {isVideo ? (
                <video
                  src={mediaUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <img
                  src={mediaUrl}
                  alt="Classy Missy Custom Fashion Showcase"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute inset-0 flex items-center justify-center">
                <a
                  href={INSTAGRAM_REEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-16 h-16 rounded-full bg-[#B76E79] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group/btn border-2 border-white"
                  title="Watch Reel on Instagram @classy_missy_wardrobe_"
                >
                  <Play className="w-7 h-7 fill-white ml-1 group-hover/btn:scale-110 transition-transform" />
                </a>
              </div>

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37] bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-[#D4AF37]/30 flex items-center gap-1">
                    <Camera className="w-3 h-3 text-[#D4AF37]" />
                    Featured Boutique Design
                  </span>
                  
                  <a
                    href={INSTAGRAM_REEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] font-bold uppercase tracking-wider text-white hover:text-[#D4AF37] flex items-center gap-1 bg-black/40 px-2 py-0.5 rounded-full"
                  >
                    <span>Watch Reel</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <h3 className="font-heading text-lg font-bold text-white leading-tight">
                  Handcrafted Designer Outfit
                </h3>
                <p className="text-xs text-gray-200">
                  @classy_missy_wardrobe_ — Bespoke custom stitching showcase
                </p>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -left-4 sm:left-4 glass-card p-4 rounded-2xl shadow-xl border border-white/80 max-w-[210px]"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#B76E79] flex items-center justify-center text-white font-bold text-sm">
                  100%
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-800">Photo to Reality</p>
                  <p className="text-[10px] text-gray-500">Stitched to your exact measurements</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -top-4 -right-4 glass-card p-3 rounded-2xl shadow-xl border border-white/80 text-left"
            >
              <a
                href={INSTAGRAM_REEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:opacity-80"
              >
                <div className="w-8 h-8 rounded-full bg-[#1C1819] flex items-center justify-center text-[#D4AF37]">
                  <Play className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#B76E79] block">Official Reel</span>
                  <span className="text-xs font-bold text-gray-900">@classy_missy_wardrobe_</span>
                </div>
              </a>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
