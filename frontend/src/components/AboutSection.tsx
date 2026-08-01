import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, UserCheck, Palette, PackageCheck, HeartHandshake, Scissors } from 'lucide-react';
import { getSection, type SectionMedia } from '../services/api';

const DEFAULT_IMAGE = "/uploads/saree.png";

export const AboutSection: React.FC = () => {
  const [story1, setStory1] = useState<SectionMedia | null>(null);
  const [story2, setStory2] = useState<SectionMedia | null>(null);

  useEffect(() => {
    Promise.all([
      getSection('about_story_1').catch(() => null),
      getSection('about_story_2').catch(() => null)
    ]).then(([s1Res, s2Res]) => {
      if (s1Res) setStory1(s1Res.data);
      if (s2Res) setStory2(s2Res.data);
    });
  }, []);

  const highlights = [
    { icon: Palette, title: 'Professional Designer', desc: 'Crafted under expert supervision with fine eye for embroidery and silhouettes.' },
    { icon: Scissors, title: 'Customized Stitching', desc: 'Every stitch tailored to your specific measurements and body proportions.' },
    { icon: Heart, title: 'Premium Materials', desc: 'Handpicked raw silks, organza, velvet, georgette, and pure zari threads.' },
    { icon: UserCheck, title: 'Personal Consultation', desc: 'One-on-one virtual or in-person guidance on cuts, fabrics, and colors.' },
    { icon: HeartHandshake, title: 'Budget Friendly', desc: 'Luxury designer looks customized to fit your comfortable budget range.' },
    { icon: PackageCheck, title: 'Doorstep Delivery', desc: 'Carefully packed and shipped directly to your home with live status tracking.' }
  ];

  const img1 = story1?.media_url || DEFAULT_IMAGE;
  const img2 = story2?.media_url || DEFAULT_IMAGE;

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-[#FFF7F5]">
                {story1?.media_type === 'video' || img1.endsWith('.mp4') ? (
                  <video src={img1} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                ) : (
                  <img
                    src={img1}
                    alt="Fashion Designer selecting premium fabrics"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="absolute -bottom-8 -right-4 sm:right-6 w-48 sm:w-56 aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white">
                {story2?.media_type === 'video' || img2.endsWith('.mp4') ? (
                  <video src={img2} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                ) : (
                  <img
                    src={img2}
                    alt="Custom Kids and Women fashion tailoring"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="absolute -top-6 -left-6 w-24 h-24 border-t-4 border-l-4 border-[#D4AF37] rounded-tl-3xl pointer-events-none" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B76E79]/10 text-[#B76E79] text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>About Classy Missy Wardrobe</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#222222]">
              Where Your Fashion Dreams Become <br />
              <span className="gold-gradient-text italic">Custom Handcrafted Reality</span>
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Founded by a passion-driven senior fashion designer, <strong>Classy Missy Wardrobe</strong> was born out of a simple belief: <em>Every woman and child deserves outfits tailored specifically for their unique personality, body type, and occasion.</em>
            </p>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Unlike generic off-the-rack fashion stores, we don't force you into standard sizes or limited designs. You share your vision—be it a Pinterest screenshot, an Instagram reel, or a custom sketch—and we bring it to life with precision tailoring, premium fabrics, and impeccable hand finish.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-[#FFF7F5] border border-[#B76E79]/10 hover:border-[#B76E79]/30 transition-colors">
                  <div className="p-2 rounded-lg bg-[#B76E79] text-white shrink-0">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#222222]">{item.title}</h4>
                    <p className="text-[11px] text-gray-500 leading-snug">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};
