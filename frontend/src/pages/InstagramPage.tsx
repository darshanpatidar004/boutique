import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Heart, MessageCircle, Play, ExternalLink, X } from 'lucide-react';
import { api, type InstagramMedia } from '../services/api';
import { Link } from 'react-router-dom';

const INSTAGRAM_ACCOUNT_URL = "https://www.instagram.com/classy_missy_wardrobe_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";

const DEFAULT_INSTAGRAM: InstagramMedia[] = [
  { id: 1, handle: "classy_missy_wardrobe_", media_type: "image", media_url: "/uploads/red_lehenga.png", caption: "Behind the scenes at Classy Missy Wardrobe! Handcrafting crimson twirling bridal lehenga for our bride ✨", likes_count: 1420, comments_count: 89, permalink: INSTAGRAM_ACCOUNT_URL },
  { id: 2, handle: "classy_missy_wardrobe_", media_type: "image", media_url: "/uploads/black_indo_western.png", caption: "Velvet crop top blouse & printed tiered skirt Indo-Western ensemble! Custom fitting showcase 💕", likes_count: 2150, comments_count: 142, permalink: INSTAGRAM_ACCOUNT_URL },
  { id: 3, handle: "classy_missy_wardrobe_", media_type: "image", media_url: "/uploads/offwhite_bridal_lehenga.png", caption: "Ethereal multi-color embroidered bridal trousseau lehenga with dual dupattas! ✨", likes_count: 1890, comments_count: 96, permalink: INSTAGRAM_ACCOUNT_URL },
  { id: 4, handle: "classy_missy_wardrobe_", media_type: "image", media_url: "/uploads/navy_draped_gown.png", caption: "Navy Blue velvet draped corset gown for cocktail reception evening! 📦", likes_count: 1120, comments_count: 54, permalink: INSTAGRAM_ACCOUNT_URL },
  { id: 5, handle: "classy_missy_wardrobe_", media_type: "image", media_url: "/uploads/kids_magenta_choli.png", caption: "Little princess magenta pink chaniya choli with mirror-work halter blouse & pom-poms 🎀", likes_count: 3200, comments_count: 210, permalink: INSTAGRAM_ACCOUNT_URL },
  { id: 6, handle: "classy_missy_wardrobe_", media_type: "image", media_url: "/uploads/kids_krishna_dhoti.png", caption: "Little prince traditional yellow silk dhoti set featuring gold zari border 👑", likes_count: 1670, comments_count: 77, permalink: INSTAGRAM_ACCOUNT_URL },
  { id: 7, handle: "classy_missy_wardrobe_", media_type: "image", media_url: "/uploads/midnight_blue_twirl_gown.png", caption: "Midnight blue twirling evening gown with silver full-sleeve embroidery 💫", likes_count: 2450, comments_count: 180, permalink: INSTAGRAM_ACCOUNT_URL },
  { id: 8, handle: "classy_missy_wardrobe_", media_type: "image", media_url: "/uploads/baby_pink_tulle_dress.png", caption: "Custom baby girl pink tulle princess dress with 3D satin flowers & cotton lining 💕", likes_count: 2890, comments_count: 195, permalink: INSTAGRAM_ACCOUNT_URL },
  { id: 9, handle: "classy_missy_wardrobe_", media_type: "image", media_url: "/uploads/designer_brown_silk_saree.png", caption: "Atelier diary: Chocolate brown handloom silk saree with pure zari embroidery ✨", likes_count: 1980, comments_count: 110, permalink: INSTAGRAM_ACCOUNT_URL }
];

export const InstagramPage: React.FC = () => {
  const [posts, setPosts] = useState<InstagramMedia[]>(DEFAULT_INSTAGRAM);
  const [loading, setLoading] = useState(false);
  const [activeMedia, setActiveMedia] = useState<InstagramMedia | null>(null);

  useEffect(() => {
    const fetchInsta = async () => {
      try {
        const res = await api.get('/instagram');
        if (Array.isArray(res.data) && res.data.length > 0) {
          setPosts(res.data);
        } else {
          setPosts(DEFAULT_INSTAGRAM);
        }
      } catch (err) {
        setPosts(DEFAULT_INSTAGRAM);
      } finally {
        setLoading(false);
      }
    };
    fetchInsta();
  }, []);

  const displayPosts = Array.isArray(posts) && posts.length > 0 ? posts : DEFAULT_INSTAGRAM;

  return (
    <div className="pt-24 pb-16 bg-[#FFF7F5] min-h-screen">
      <div className="py-12 border-b border-[#B76E79]/20 text-center bg-white">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-[#B76E79]/10 to-[#D4AF37]/10 text-[#B76E79] text-xs font-semibold uppercase tracking-widest">
            <Camera className="w-4 h-4 text-[#D4AF37]" />
            <span>@classy_missy_wardrobe_</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#222222]">
            Official Instagram <span className="gold-gradient-text italic">Media Showcase</span>
          </h1>

          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
            Explore photos, reels, and video clips fetched directly from our official Instagram account <strong>@classy_missy_wardrobe_</strong>.
          </p>

          <div className="pt-2 flex items-center justify-center gap-4">
            <a
              href={INSTAGRAM_ACCOUNT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider rounded-full bg-gradient-to-r from-[#B76E79] to-[#D4AF37] text-white shadow-lg hover:scale-105 transition-all"
            >
              <Camera className="w-4 h-4" />
              <span>Follow @classy_missy_wardrobe_</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse bg-white rounded-2xl aspect-square border border-gray-200" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayPosts.map((post) => (
              <motion.div
                key={post.id}
                whileHover={{ y: -6 }}
                onClick={() => setActiveMedia(post)}
                className="glass-card rounded-2xl overflow-hidden shadow-md border border-white hover-lift cursor-pointer group relative aspect-square"
              >
                <img
                  src={post.media_url}
                  alt={post.caption || 'Instagram Post'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {post.media_type === 'video' && (
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center shadow-md">
                    <Play className="w-4 h-4 fill-white ml-0.5" />
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between text-white">
                  <div className="flex justify-end">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] bg-black/40 px-2 py-0.5 rounded-full">
                      {(post.media_type || 'image').toUpperCase()}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs line-clamp-2 italic text-gray-200">
                      "{post.caption}"
                    </p>

                    <div className="flex items-center gap-4 text-xs font-bold pt-1 border-t border-white/20">
                      <span className="flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
                        {post.likes_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-3.5 h-3.5" />
                        {post.comments_count}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {activeMedia && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative border border-[#D4AF37]"
            >
              <button
                onClick={() => setActiveMedia(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="bg-black relative aspect-square flex items-center justify-center">
                  {activeMedia.media_type === 'video' && activeMedia.video_url ? (
                    <video
                      src={activeMedia.video_url}
                      controls
                      autoPlay
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={activeMedia.media_url}
                      alt="Instagram media"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <div className="p-6 text-left flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Camera className="w-4 h-4 text-[#B76E79]" />
                      <a
                        href={INSTAGRAM_ACCOUNT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-[#222222] hover:text-[#B76E79]"
                      >
                        @classy_missy_wardrobe_
                      </a>
                    </div>

                    <p className="text-xs text-gray-700 leading-relaxed">
                      {activeMedia.caption}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 space-y-3">
                    <div className="flex items-center gap-4 text-xs font-bold text-gray-700">
                      <span className="flex items-center gap-1 text-rose-500">
                        <Heart className="w-4 h-4 fill-current" />
                        {activeMedia.likes_count} Likes
                      </span>
                      <span className="flex items-center gap-1 text-gray-500">
                        <MessageCircle className="w-4 h-4" />
                        {activeMedia.comments_count} Comments
                      </span>
                    </div>

                    <Link
                      to="/custom-design"
                      onClick={() => setActiveMedia(null)}
                      className="w-full flex items-center justify-center gap-2 py-3 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964]"
                    >
                      <span>Custom Stitch This Design</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
