import React, { useState, useEffect } from 'react';
import { Camera, DollarSign, PackageCheck, ArrowRight, Sparkles, Scissors, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getSection, type SectionMedia } from '../services/api';

const DEFAULT_IMAGE = "/uploads/saree.png";

export const VisualConceptBanner: React.FC = () => {
  const [conceptData, setConceptData] = useState<SectionMedia | null>(null);

  useEffect(() => {
    getSection('concept_banner')
      .then(res => setConceptData(res.data))
      .catch(() => {});
  }, []);

  const title = conceptData?.title || "Understand Our Boutique in 3 Simple Steps";
  const subtitle = conceptData?.subtitle || "No ready-made generic sizes. Everything is customized exclusively for you.";
  const mediaUrl = conceptData?.media_url || DEFAULT_IMAGE;

  return (
    <section className="py-12 bg-white border-y border-[#B76E79]/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B76E79]/10 text-[#B76E79] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>How Classy Missy Wardrobe Works</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#222222]">
            {title}
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm">
            {subtitle}
          </p>
        </div>

        {conceptData?.media_url && conceptData.media_url !== DEFAULT_IMAGE && (
          <div className="max-w-3xl mx-auto mb-10 rounded-2xl overflow-hidden shadow-lg border border-[#B76E79]/20 max-h-64">
            {conceptData.media_type === 'video' || mediaUrl.endsWith('.mp4') ? (
              <video src={mediaUrl} autoPlay loop muted playsInline className="w-full h-full object-cover" />
            ) : (
              <img src={mediaUrl} alt="Concept banner media" className="w-full h-full object-cover" />
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          
          <div className="glass-card p-6 rounded-3xl border border-[#B76E79]/20 shadow-md relative hover-lift text-left space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#B76E79] to-[#D4AF37] text-white flex items-center justify-center font-bold text-lg shadow-md">
                1
              </div>
              <Camera className="w-6 h-6 text-[#B76E79]" />
            </div>

            <div className="space-y-1">
              <h3 className="font-heading text-lg font-bold text-[#222222]">
                Share Outfit Photo or Video
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Found a dream outfit on Pinterest, Instagram (like <strong>@classy_missy_wardrobe_</strong>), or a wedding video? Upload it to us in 1 click.
              </p>
            </div>

            <div className="pt-2 border-t border-gray-100 flex items-center text-[11px] font-bold text-[#B76E79] gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Accepts Images, Videos & Links</span>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-[#D4AF37]/30 shadow-md relative hover-lift text-left space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#D4AF37] to-[#B76E79] text-white flex items-center justify-center font-bold text-lg shadow-md">
                2
              </div>
              <DollarSign className="w-6 h-6 text-[#D4AF37]" />
            </div>

            <div className="space-y-1">
              <h3 className="font-heading text-lg font-bold text-[#222222]">
                Discuss Budget & Fabric
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                You decide your price range! Our fashion designer selects matching silk, organza, or velvet fabric to suit your budget.
              </p>
            </div>

            <div className="pt-2 border-t border-gray-100 flex items-center text-[11px] font-bold text-[#D4AF37] gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Budget Friendly Customization</span>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-[#B76E79]/20 shadow-md relative hover-lift text-left space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#B76E79] to-[#D4AF37] text-white flex items-center justify-center font-bold text-lg shadow-md">
                3
              </div>
              <PackageCheck className="w-6 h-6 text-[#B76E79]" />
            </div>

            <div className="space-y-1">
              <h3 className="font-heading text-lg font-bold text-[#222222]">
                Stitched & Delivered
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Our master tailors stitch your outfit with 100% Fit Guarantee and ship it directly to your home address anywhere worldwide.
              </p>
            </div>

            <div className="pt-2 border-t border-gray-100 flex items-center text-[11px] font-bold text-[#B76E79] gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>100% Fit Guarantee Included</span>
            </div>
          </div>

        </div>

        <div className="mt-8 text-center">
          <Link
            to="/custom-design"
            className="inline-flex items-center gap-2 px-8 py-3.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964] shadow-lg transition-all"
          >
            <Scissors className="w-4 h-4" />
            <span>Start Your Outfit Request Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
