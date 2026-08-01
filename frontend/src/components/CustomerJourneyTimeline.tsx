import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Eye, Upload, DollarSign, Send, Search, PhoneCall, CheckCircle, ShoppingBag, Scissors, ShieldCheck, PackageCheck } from 'lucide-react';

export const CustomerJourneyTimeline: React.FC = () => {
  const steps = [
    { num: 1, title: 'User Lands', desc: 'Browse our boutique', icon: Eye },
    { num: 2, title: 'Views Collection', desc: 'Explore signature styles', icon: Sparkles },
    { num: 3, title: 'Uploads Inspiration', desc: 'Share photos & pins', icon: Upload },
    { num: 4, title: 'Adds Budget', desc: 'Set price parameters', icon: DollarSign },
    { num: 5, title: 'Submits Request', desc: 'Send to custom studio', icon: Send },
    { num: 6, title: 'Boutique Reviews', desc: 'Designer evaluates look', icon: Search },
    { num: 7, title: 'Price Discussion', desc: 'Consultation & quote', icon: PhoneCall },
    { num: 8, title: 'Order Confirmed', desc: 'Advance payment & slot', icon: CheckCircle },
    { num: 9, title: 'Material Purchased', desc: 'Pure silk & embroidery', icon: ShoppingBag },
    { num: 10, title: 'Precision Tailoring', desc: 'Stitched by experts', icon: Scissors },
    { num: 11, title: 'Quality Check', desc: 'Finishing & alter check', icon: ShieldCheck },
    { num: 12, title: 'Shipping & Delivery', desc: 'Arrives at doorstep', icon: PackageCheck },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B76E79]/10 text-[#B76E79] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Seamless Craftsmanship</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#222222]">
            Your Journey From <span className="gold-gradient-text italic">Inspiration to Doorstep</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            How we transform your dream outfit photo into a perfectly stitched luxury creation.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 relative">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex flex-col items-center text-center space-y-3 p-4 rounded-2xl bg-[#FFF7F5] border border-[#B76E79]/20 hover-lift relative"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#B76E79] to-[#D4AF37] p-0.5 shadow-md flex items-center justify-center">
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-[#B76E79]">
                    <IconComponent className="w-5 h-5" />
                  </div>
                </div>

                <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
                  Step 0{step.num}
                </span>

                <h3 className="font-heading text-xs font-bold text-[#222222]">
                  {step.title}
                </h3>

                <p className="text-[10px] text-gray-500 leading-snug">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
