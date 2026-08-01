import React from 'react';
import { motion } from 'framer-motion';
import { Ruler, X } from 'lucide-react';

interface MeasurementGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MeasurementGuideModal: React.FC<MeasurementGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const steps = [
    { title: 'Bust / Chest', desc: 'Measure around the fullest part of your bust holding the tape firm but relaxed parallel to floor.' },
    { title: 'Natural Waist', desc: 'Measure at the narrowest point of your waistline above your belly button.' },
    { title: 'Hips', desc: 'Stand with feet together and measure around the fullest area of your buttocks.' },
    { title: 'Shoulder Width', desc: 'Measure across the back from shoulder tip bone to shoulder tip bone.' },
    { title: 'Lehenga / Skirt Length', desc: 'Measure from waistline down to floor with your planned heels on.' },
    { title: 'Sleeve Length', desc: 'From shoulder tip down to desired length (bicep, elbow, or full wrist).' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-[#D4AF37]/30 text-left max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 text-gray-700 flex items-center justify-center hover:bg-gray-200"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-2 mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B76E79]/10 text-[#B76E79] text-xs font-semibold uppercase tracking-wider">
            <Ruler className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Interactive Size Guide</span>
          </div>
          <h3 className="font-heading text-2xl font-bold text-[#222222]">
            How to Take Perfect Measurements
          </h3>
          <p className="text-xs text-gray-500">
            Follow these simple steps using a soft measuring tape in inches.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {steps.map((step, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-[#FFF7F5] border border-[#B76E79]/20 space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#222222]">
                <span className="w-5 h-5 rounded-full bg-[#B76E79] text-white text-[10px] flex items-center justify-center">
                  {idx + 1}
                </span>
                <span>{step.title}</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-xs text-gray-700 space-y-1">
          <strong className="text-gray-900 block font-heading">Pro Tip from Designer:</strong>
          <p>Don't worry about minor errors! Every custom garment from Classy Missy Wardrobe includes 2-3 inches of internal extra margin so it can be easily adjusted anytime.</p>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full py-3 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964]"
        >
          Got It, Back to Customization
        </button>
      </motion.div>
    </div>
  );
};
