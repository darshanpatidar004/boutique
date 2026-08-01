import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Heart, MessageCircle, Play, ExternalLink, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { api, type InstagramMedia } from '../services/api';
import { Link } from 'react-router-dom';

const INSTAGRAM_ACCOUNT_URL = "https://www.instagram.com/classy_missy_wardrobe_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";

const DEFAULT_INSTAGRAM: InstagramMedia[] = [
  { id: 1, handle: "classy_missy_wardrobe_", media_type: "image", media_url: "/uploads/red_lehenga.png", caption: "Behind the scenes at Classy Missy Wardrobe! Handcrafting crimson twirling bridal lehenga for our bride ✨", likes_count: 1420, comments_count: 89, permalink: INSTAGRAM_ACCOUNT_URL },
  { id: 2, handle: "classy_missy_wardrobe_", media_type: "image", media_url: "/uploads/black_indo_western.png", caption: "Velvet crop top blouse & printed tiered skirt Indo-Western ensemble! Custom fitting showcase 💕", likes_count: 2150, comments_count: 142, permalink: INSTAGRAM_ACCOUNT_URL },
  { id: 3, handle: "classy_missy_wardrobe_", media_type: "image", media_url: "/uploads/offwhite_bridal_lehenga.png", caption: "Ethereal multi-color embroidered bridal trousseau lehenga with dual dupattas! ✨", likes_count: 1890, comments_count: 96, permalink: INSTAGRAM_ACCOUNT_URL },
  { id: 4, handle: "classy_missy_wardrobe_", media_type: "image", media_url: "/uploads/navy_draped_gown.png", caption: "Navy Blue velvet draped corset gown for cocktail reception evening! 📦", likes_count: 1120, comments_count: 54, permalink: INSTAGRAM_ACCOUNT_URL },
  { id: 5, handle: "classy_missy_wardrobe_", media_type: "image", media_url: "/uploads/kids_magenta_choli.png", caption: "Little princess magenta pink chaniya choli with mirror-work halter blouse & pom-poms 🎀", likes_count: 3200, comments_count: 210, permalink: INSTAGRAM_ACCOUNT_URL },
  { id: 6, handle: "classy_missy_wardrobe_", media_type: "image", media_url: "/uploads/kids_krishna_dhoti.png", caption: "Little prince traditional yellow silk dhoti set featuring gold zari border 👑", likes_count: 1670, comments_count: 77, permalink: INSTAGRAM_ACCOUNT_URL }
];

export const InstagramSection: React.FC = () => {
  const [posts, setPosts] = useState<InstagramMedia[]>(DEFAULT_INSTAGRAM);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeMedia, setActiveMedia] = useState<InstagramMedia | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await api.get('/instagram');
        if (Array.isArray(res.data) && res.data.length > 0) {
          setPosts(res.data);
        } else {
          setPosts(DEFAULT_INSTAGRAM);
        }
      } catch (err) {
        setPosts(DEFAULT_INSTAGRAM);
      }
    };
    fetchPosts();
  }, []);

  const displayPosts = Array.isArray(posts) && posts.length > 0 ? posts : DEFAULT_INSTAGRAM;

  // Auto-advance loop every 3.2 seconds
  useEffect(() => {
    if (displayPosts.length === 0 || isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % displayPosts.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [displayPosts, isPaused]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? displayPosts.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % displayPosts.length);
  };

  // Get 4 visible items in the continuous loop
  const visiblePosts = [
    displayPosts[currentIndex % displayPosts.length],
    displayPosts[(currentIndex + 1) % displayPosts.length],
    displayPosts[(currentIndex + 2) % displayPosts.length],
    displayPosts[(currentIndex + 3) % displayPosts.length],
  ].filter(Boolean);

  return (
    <section className="py-20 bg-[#FFF7F5] relative overflow-hidden text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#B76E79]/10 to-[#D4AF37]/10 text-[#B76E79] text-xs font-semibold uppercase tracking-widest border border-[#B76E79]/20">
              <Camera className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>@classy_missy_wardrobe_</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#222222]">
              Instagram Reels & <span className="gold-gradient-text italic">Boutique Feed</span>
            </h2>

            <p className="text-gray-600 text-sm sm:text-base">
              Follow our official Instagram page for daily outfit showcases, fitting reels, and behind-the-scenes creation.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={INSTAGRAM_ACCOUNT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1C1819] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#B76E79] transition-all shadow-md"
            >
              <span>Follow Us</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="p-2.5 rounded-full bg-white border border-gray-200 text-gray-700 hover:bg-[#B76E79] hover:text-white transition-all shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-full bg-white border border-gray-200 text-gray-700 hover:bg-[#B76E79] hover:text-white transition-all shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Grid */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {visiblePosts.map((post, idx) => (
            <motion.div
              key={`${post.id}-${idx}`}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              onClick={() => setActiveMedia(post)}
              className="glass-card rounded-3xl overflow-hidden shadow-lg border border-white hover-lift cursor-pointer group relative aspect-[4/5] flex flex-col justify-end"
            >
              <img
                src={post.media_url}
                alt={post.caption || 'Instagram Post'}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/90 group-hover:via-black/40 transition-all duration-300 pointer-events-none" />

              {post.media_type === 'video' && (
                <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center shadow-lg border border-white/20">
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                </div>
              )}

              <div className="relative z-10 p-5 space-y-2 text-white">
                <p className="text-xs line-clamp-2 italic text-gray-200 leading-snug">
                  "{post.caption}"
                </p>

                <div className="flex items-center justify-between text-xs font-bold pt-2 border-t border-white/20">
                  <span className="flex items-center gap-1 text-rose-400">
                    <Heart className="w-3.5 h-3.5 fill-current" />
                    {post.likes_count}
                  </span>
                  <span className="flex items-center gap-1 text-gray-300">
                    <MessageCircle className="w-3.5 h-3.5" />
                    {post.comments_count}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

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
    </section>
  );
};
