import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getSection, type SectionMedia } from '../services/api';

interface PageHeroBannerProps {
  sectionKey: string;
  defaultTitle: string;
  defaultSubtitle: string;
  icon?: React.ReactNode;
}

const DEFAULT_IMAGE = "/uploads/saree.png";

export const PageHeroBanner: React.FC<PageHeroBannerProps> = ({
  sectionKey,
  defaultTitle,
  defaultSubtitle,
  icon
}) => {
  const [data, setData] = useState<SectionMedia | null>(null);

  useEffect(() => {
    getSection(sectionKey)
      .then((res) => setData(res.data))
      .catch(() => {});
  }, [sectionKey]);

  const title = data?.title || defaultTitle;
  const subtitle = data?.subtitle || defaultSubtitle;
  const mediaUrl = data?.media_url || DEFAULT_IMAGE;
  const isVideo = data?.media_type === 'video' || mediaUrl.endsWith('.mp4') || mediaUrl.endsWith('.webm');

  return (
    <section className="bg-[#FFF7F5] py-12 border-b border-[#B76E79]/20 relative overflow-hidden text-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#B76E79]/10 text-[#B76E79] text-xs font-semibold uppercase tracking-widest border border-[#B76E79]/20">
          {icon || <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />}
          <span>Classy Missy Wardrobe</span>
        </div>

        <div className="space-y-3">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#222222]">
            {title}
          </h1>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Hero Section Uploaded Media (Image or Video) */}
        {mediaUrl && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto mt-6 rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[16/7] relative group bg-black/5"
          >
            {isVideo ? (
              <video
                src={mediaUrl}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            ) : (
              <img
                src={mediaUrl}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

            <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-white text-xs font-semibold">
              <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                Uploaded Hero Media
              </span>
              {data?.button_text && data?.button_link && (
                <Link
                  to={data.button_link}
                  className="bg-[#B76E79] hover:bg-[#9E5964] text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1 shadow-md"
                >
                  <span>{data.button_text}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
};
