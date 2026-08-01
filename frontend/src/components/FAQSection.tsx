import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does the custom outfit stitching process work?',
      a: 'It is a simple 4-step process! 1) You upload inspiration photos/videos or Pinterest links. 2) Specify your occasion, budget, and design preferences. 3) Provide measurements or take virtual designer guidance. 4) Our boutique reviews your request, confirms fabric & pricing, stitches your outfit with precision, and ships it directly to your doorstep.',
    },
    {
      q: 'What is the estimated delivery time for custom outfits?',
      a: 'Standard custom outfits take 7 to 14 business days. Heavy bridal lehengas or intricate zardosi handwork ensembles take 2 to 4 weeks depending on embroidery complexity. Express delivery options are available for urgent wedding dates.',
    },
    {
      q: 'How do I take accurate body measurements at home?',
      a: 'You can use our interactive visual Measurement Guide located on the website or schedule a 10-minute video call consultation with our fashion designer. We also accept sending an existing perfectly fitting outfit to our boutique address for exact cloning.',
    },
    {
      q: 'What if the outfit needs alteration after delivery?',
      a: 'We offer a 100% Fit Guarantee! Every outfit is crafted with 2 to 3 inches of extra interior margin for easy alter. If any adjustment is needed, we provide complimentary alteration support at our boutique.',
    },
    {
      q: 'Do you ship internationally outside India?',
      a: 'Yes! We ship custom outfits worldwide including the USA, UK, Canada, Australia, UAE, Europe, and Singapore via reliable express couriers (DHL / FedEx) with full tracking support.',
    },
    {
      q: 'What are the payment options and advance requirements?',
      a: 'We accept UPI, Credit/Debit Cards, Net Banking, and Bank Transfer. Once design parameters & budget are finalized, a 50% advance is placed to initiate material sourcing and stitching, with the balance paid before shipping.',
    },
  ];

  return (
    <section id="faq" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B76E79]/10 text-[#B76E79] text-xs font-semibold uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#222222]">
            Frequently Asked <span className="gold-gradient-text italic">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="glass-card rounded-2xl border border-[#B76E79]/20 overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-heading text-base font-bold text-[#222222] hover:text-[#B76E79] transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#B76E79] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
