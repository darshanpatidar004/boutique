import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, ArrowLeftRight } from 'lucide-react';
import { api } from '../services/api';

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image_url: string;
  likes_count: number;
  before_after: boolean;
  before_image_url?: string;
}

const DEFAULT_GALLERY: GalleryItem[] = [
  { id: 1, title: 'Custom Red Reception Outfit for Bride', category: 'Bridal', image_url: '/uploads/red_lehenga.png', likes_count: 242, before_after: true, before_image_url: '/uploads/red_saree.png' },
  { id: 2, title: 'Velvet Crop Top Indo-Western Transformation', category: 'Party Wear', image_url: '/uploads/black_indo_western.png', likes_count: 310, before_after: false },
  { id: 3, title: 'Navy Velvet Draped Gown Fitting', category: 'Western', image_url: '/uploads/navy_draped_gown.png', likes_count: 185, before_after: false },
  { id: 4, title: 'Baby Princess Birthday Tulle Dress', category: 'Kids', image_url: '/uploads/baby_pink_tulle_dress.png', likes_count: 420, before_after: false },
  { id: 5, title: 'Little Prince Dhoti Celebration', category: 'Kids', image_url: '/uploads/kids_krishna_dhoti.png', likes_count: 510, before_after: false },
  { id: 6, title: 'Midnight Blue Twirling Reception Gown', category: 'Western', image_url: '/uploads/midnight_blue_twirl_gown.png', likes_count: 295, before_after: false }
];

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(DEFAULT_GALLERY);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [showBefore, setShowBefore] = useState(false);

  const categories = ['All', 'Wedding', 'Party', 'Western', 'Kids', 'Traditional', 'Bridal'];

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const cat = activeCategory === 'All' ? '' : activeCategory;
        const res = await api.get('/gallery', { params: { category: cat } });
        if (Array.isArray(res.data) && res.data.length > 0) {
          setGalleryItems(res.data);
        } else {
          setGalleryItems(DEFAULT_GALLERY);
        }
      } catch (err) {
        setGalleryItems(DEFAULT_GALLERY);
      }
    };
    fetchGallery();
  }, [activeCategory]);

  const handleLike = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const res = await api.post(`/gallery/${id}/like`);
      setGalleryItems(prev =>
        prev.map(item => item.id === id ? { ...item, likes_count: res.data.likes_count } : item)
      );
    } catch (err) {
      setGalleryItems(prev =>
        prev.map(item => item.id === id ? { ...item, likes_count: item.likes_count + 1 } : item)
      );
    }
  };

  const displayList = Array.isArray(galleryItems) && galleryItems.length > 0 ? galleryItems : DEFAULT_GALLERY;

  return (
    <section id="gallery" className="py-20 bg-[#FFF7F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B76E79]/10 text-[#B76E79] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Pinterest Style Lookbook</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#222222]">
            Custom Creation <span className="gold-gradient-text italic">Gallery</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Explore actual outfits stitched for our happy clients. Tap any image to see before & after design transformations.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 text-xs font-semibold uppercase tracking-wider rounded-full transition-all ${
                activeCategory === cat
                  ? 'bg-[#B76E79] text-white shadow-md scale-105'
                  : 'bg-white text-gray-700 hover:bg-rose-50 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {displayList.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => {
                setSelectedImage(item);
                setShowBefore(false);
              }}
              className="break-inside-avoid glass-card rounded-3xl overflow-hidden shadow-md border border-white hover-lift cursor-pointer group relative"
            >
              <div className="relative overflow-hidden bg-gray-100">
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {item.before_after && (
                  <span className="absolute top-3 left-3 bg-[#D4AF37] text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                    <ArrowLeftRight className="w-3 h-3" />
                    Before & After
                  </span>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between text-white">
                  <div className="flex justify-end">
                    <button
                      onClick={(e) => handleLike(item.id, e)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold hover:bg-white/40"
                    >
                      <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                      <span>{item.likes_count}</span>
                    </button>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-[#D4AF37]">
                      {item.category}
                    </span>
                    <h3 className="font-heading text-sm font-bold">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative border border-[#D4AF37]/40"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black"
              >
                ✕
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-8 bg-black relative flex items-center justify-center min-h-[350px]">
                  <img
                    src={showBefore && selectedImage.before_image_url ? selectedImage.before_image_url : selectedImage.image_url}
                    alt={selectedImage.title}
                    className="max-h-[80vh] w-full object-contain"
                  />

                  {selectedImage.before_after && selectedImage.before_image_url && (
                    <button
                      onClick={() => setShowBefore(!showBefore)}
                      className="absolute bottom-4 left-4 px-4 py-2 rounded-full bg-black/70 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-2 border border-white/40 hover:bg-white hover:text-black transition-all"
                    >
                      <ArrowLeftRight className="w-4 h-4" />
                      <span>{showBefore ? 'Show Stitched Final Outfit' : 'Show Inspiration Photo'}</span>
                    </button>
                  )}
                </div>

                <div className="md:col-span-4 p-6 text-left flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#B76E79]/10 text-[#B76E79] inline-block">
                      {selectedImage.category}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-[#222222]">
                      {selectedImage.title}
                    </h3>
                    <p className="text-xs text-gray-500">
                      Stitched by Classy Missy Wardrobe with custom lining and premium thread finish.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-700">
                      <Heart className="w-4 h-4 text-rose-500 fill-current" />
                      <span>{selectedImage.likes_count} Likes</span>
                    </div>

                    <a
                      href="#custom-design"
                      onClick={() => setSelectedImage(null)}
                      className="px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964]"
                    >
                      Order Similar
                    </a>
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
