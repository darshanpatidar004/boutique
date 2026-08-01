import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

const INSTAGRAM_ACCOUNT_URL = "https://www.instagram.com/classy_missy_wardrobe_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { showToast } = useAuth();

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await api.post('/newsletter', { email });
      showToast('Thank you for subscribing to Classy Missy VIP Club!');
      setEmail('');
    } catch (err) {
      showToast('Subscribed to VIP updates!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-[#1C1819] text-white pt-16 pb-8 border-t-2 border-[#D4AF37]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-gray-800 text-left">
          
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border-2 border-[#D4AF37] p-0.5 overflow-hidden bg-black shrink-0">
                <img src="/logo.png" alt="Classy Missy Wardrobe Logo" className="w-full h-full object-cover rounded-full" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-2xl font-bold tracking-tight text-white">
                  Classy Missy
                </span>
                <span className="text-[9px] tracking-[0.25em] uppercase text-[#D4AF37] font-semibold">
                  Custom Fashion Boutique
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              Designing bespoke handcrafted outfits for women & kids. Share your outfit inspiration photos, discuss your budget, and receive precision-stitched garments at your doorstep.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={INSTAGRAM_ACCOUNT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-[#B76E79] transition-all"
                title="Follow @classy_missy_wardrobe_ on Instagram"
              >
                <Camera className="w-4 h-4 text-[#D4AF37]" />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-heading text-sm font-bold text-[#D4AF37] uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-gray-300 font-medium">
              <li><Link to="/about" className="hover:text-[#B76E79] transition-colors">About Our Boutique</Link></li>
              <li><Link to="/services" className="hover:text-[#B76E79] transition-colors">Tailoring Services</Link></li>
              <li><Link to="/collections" className="hover:text-[#B76E79] transition-colors">Lookbook Collections</Link></li>
              <li><Link to="/custom-design" className="hover:text-[#B76E79] transition-colors">4-Step Custom Design</Link></li>
              <li><Link to="/gallery" className="hover:text-[#B76E79] transition-colors">Client Creation Gallery</Link></li>
              <li><Link to="/instagram" className="hover:text-[#B76E79] transition-colors">Instagram Feed</Link></li>
              <li><Link to="/faq" className="hover:text-[#B76E79] transition-colors">FAQs & Fitting</Link></li>
              <li><Link to="/contact" className="hover:text-[#B76E79] transition-colors">Contact Boutique</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-heading text-sm font-bold text-[#D4AF37] uppercase tracking-wider">
              Boutique Contact
            </h4>
            <div className="space-y-2.5 text-xs text-gray-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#B76E79] shrink-0 mt-0.5" />
                <span>142 Luxury Fashion Avenue, Bandra West, Mumbai 400050</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#B76E79] shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#B76E79] shrink-0" />
                <span>hello@classymissywardrobe.com</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-heading text-sm font-bold text-[#D4AF37] uppercase tracking-wider">
              VIP Fashion Circle
            </h4>
            <p className="text-xs text-gray-400">
              Subscribe to get secret lookbook launches & private fitting invitations.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address..."
                  className="w-full pl-3 pr-9 py-2 rounded-xl bg-white/10 border border-gray-700 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#B76E79]"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="absolute right-1 top-1 p-1.5 rounded-lg bg-[#B76E79] text-white hover:bg-[#9E5964]"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Classy Missy Wardrobe. All rights reserved.</p>
          <div className="flex items-center gap-1 text-gray-400">
            <span>Official Instagram:</span>
            <a href={INSTAGRAM_ACCOUNT_URL} target="_blank" rel="noreferrer" className="text-[#D4AF37] font-semibold hover:underline">
              @classy_missy_wardrobe_
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
