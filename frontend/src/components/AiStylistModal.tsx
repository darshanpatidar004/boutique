import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Wand2, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface AiStylistModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRecommendation: (category: string) => void;
}

export const AiStylistModal: React.FC<AiStylistModalProps> = ({
  isOpen,
  onClose,
  onSelectRecommendation,
}) => {
  const { showToast } = useAuth();
  const [skinTone, setSkinTone] = useState<string>('Warm Gold / Dusky');
  const [occasion, setOccasion] = useState<string>('Grand Destination Wedding');
  const [timeOfDay, setTimeOfDay] = useState<string>('Night Reception');
  const [recommendation, setRecommendation] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleGenerateAI = () => {
    setLoading(true);
    setTimeout(() => {
      let recCategory = 'Lehenga';
      let colors = ['Crimson Velvet', 'Antique Gold Zari', 'Champagne Beige Tulle'];
      let fabric = 'Micro Velvet with Raw Silk Underlay';
      let description = 'Based on your warm gold skin tone and night reception, a deep crimson or wine velvet lehenga with dense antique gold embroidery will create a majestic royal silhouette!';

      if (occasion.includes('Day') || timeOfDay.includes('Morning')) {
        recCategory = 'Saree';
        colors = ['Blush Pink', 'Mint Sage Green', 'Soft Lavender'];
        fabric = 'Pure Kanjivaram Silk or Organza';
        description = 'For morning ceremonies, pastel tones with scalloped pearl and silver zari work provide an ultra-fresh luxury aesthetic.';
      } else if (occasion.includes('Party') || occasion.includes('Cocktail')) {
        recCategory = 'Western';
        colors = ['Emerald Green', 'Midnight Sapphire', 'Rose Gold'];
        fabric = 'Silk Satin with Swarovski Crystals';
        description = 'A corset evening gown with a high slit or draped shoulder cape will flatter your posture perfectly.';
      }

      setRecommendation({
        category: recCategory,
        colors,
        fabric,
        description,
      });
      setLoading(false);
      showToast('AI Outfit & Color Match Generated!');
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative border border-[#D4AF37] text-left overflow-hidden"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 text-gray-700 flex items-center justify-center hover:bg-gray-200 z-10"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-2 mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#D4AF37]/20 to-[#B76E79]/20 text-[#B76E79] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>AI Powered Color Matcher & Stylist</span>
          </div>
          <h3 className="font-heading text-2xl font-bold text-[#222222]">
            Discover Your Perfect Outfit Combination
          </h3>
          <p className="text-xs text-gray-500">
            Tell our AI fashion engine about your complexion, event lighting, and occasion to get personalized fabric & color recommendations.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">
              Complexion / Skin Undertone
            </label>
            <select
              value={skinTone}
              onChange={(e) => setSkinTone(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none bg-white"
            >
              <option value="Fair Cool Undertone">Fair / Cool Pink Undertone</option>
              <option value="Warm Gold / Dusky">Warm Gold / Dusky Wheatish</option>
              <option value="Deep Olive / Dark">Deep Olive / Rich Bronze</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Occasion</label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none bg-white"
              >
                <option value="Grand Destination Wedding">Grand Destination Wedding</option>
                <option value="Sangeet & Mehendi Night">Sangeet & Mehendi Night</option>
                <option value="Cocktail Party">Cocktail Party / Gala</option>
                <option value="Festive Pooja">Festive Pooja / Family Function</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Time of Event</label>
              <select
                value={timeOfDay}
                onChange={(e) => setTimeOfDay(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none bg-white"
              >
                <option value="Morning / Day Light">Morning / Day Light</option>
                <option value="Sunset / Evening">Sunset / Evening</option>
                <option value="Night Reception">Night Reception under Chandeliers</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleGenerateAI}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 text-xs font-semibold uppercase tracking-wider rounded-full bg-gradient-to-r from-[#B76E79] via-[#C87F8A] to-[#D4AF37] text-white shadow-lg hover:opacity-90"
          >
            <Wand2 className="w-4 h-4" />
            <span>{loading ? 'Analyzing Palette...' : 'Generate AI Outfit Recommendation'}</span>
          </button>
        </div>

        {recommendation && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-5 rounded-2xl bg-[#FFF7F5] border border-[#B76E79]/30 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest bg-[#B76E79] text-white px-2.5 py-0.5 rounded-full">
                AI Recommendation
              </span>
              <span className="text-xs font-bold text-[#D4AF37]">{recommendation.category}</span>
            </div>

            <p className="text-xs text-gray-700 leading-relaxed font-medium">
              {recommendation.description}
            </p>

            <div className="pt-2 border-t border-gray-200/60 text-xs space-y-1">
              <p><strong>Recommended Palette:</strong> {recommendation.colors.join(' • ')}</p>
              <p><strong>Fabric Match:</strong> {recommendation.fabric}</p>
            </div>

            <button
              onClick={() => {
                onClose();
                onSelectRecommendation(recommendation.category);
              }}
              className="w-full mt-2 py-2 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964] flex items-center justify-center gap-1.5"
            >
              <span>Design {recommendation.category} Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
