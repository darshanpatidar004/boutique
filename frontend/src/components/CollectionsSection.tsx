import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Eye, X, Scissors } from 'lucide-react';
import { api, type CollectionItem } from '../services/api';
import { useAuth } from '../context/AuthContext';

interface CollectionsSectionProps {
  selectedCategoryFilter?: string;
  onCustomizeItem?: (item: CollectionItem) => void;
}

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({
  selectedCategoryFilter = 'All',
  onCustomizeItem
}) => {
  const [items, setItems] = useState<CollectionItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(selectedCategoryFilter);
  const [selectedDetailItem, setSelectedDetailItem] = useState<CollectionItem | null>(null);
  const [loading, setLoading] = useState(true);

  const { wishlist, toggleWishlist } = useAuth();

  const categories = ['All', 'Bridal', 'Lehenga', 'Saree', 'Suit', 'Western', 'Kids', 'Party Wear'];

  useEffect(() => {
    setSelectedCategory(selectedCategoryFilter);
  }, [selectedCategoryFilter]);

  useEffect(() => {
    const fetchCollections = async () => {
      setLoading(true);
      try {
        const response = await api.get('/collections', {
          params: { category: selectedCategory === 'All' ? undefined : selectedCategory }
        });
        setItems(response.data);
      } catch (err) {
        console.error('Failed to fetch collections', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCollections();
  }, [selectedCategory]);

  return (
    <section id="collections" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory.toLowerCase() === cat.toLowerCase();
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'bg-[#B76E79] text-white shadow-lg shadow-[#B76E79]/20 scale-105'
                    : 'bg-[#FFF7F5] text-gray-700 border border-gray-200 hover:border-[#B76E79]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Collections Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse bg-[#FFF7F5] rounded-3xl h-96 border border-gray-200" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item) => {
              const isWishlisted = wishlist.includes(item.id);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="glass-card rounded-3xl overflow-hidden shadow-lg border border-white hover-lift group relative text-left flex flex-col justify-between"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 cursor-pointer" onClick={() => setSelectedDetailItem(item)}>
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest border border-white/20">
                        {item.category}
                      </span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(item.id);
                      }}
                      className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-all ${
                        isWishlisted
                          ? 'bg-[#B76E79] text-white shadow-md'
                          : 'bg-white/70 text-gray-700 hover:bg-white'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                    </button>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <div className="w-full flex items-center justify-between text-white">
                        <span className="text-xs font-semibold flex items-center gap-1">
                          <Eye className="w-4 h-4" /> View Showcase
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                          Custom Tailored
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#222222] group-hover:text-[#B76E79] transition-colors line-clamp-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-gray-400 uppercase font-semibold">Fabric & Work</span>
                        <span className="text-xs font-bold text-gray-800">{item.fabric_details || 'Pure Custom Silk'}</span>
                      </div>

                      <button
                        onClick={() => onCustomizeItem ? onCustomizeItem(item) : setSelectedDetailItem(item)}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF7F5] border border-[#B76E79] text-[#B76E79] text-xs font-bold uppercase tracking-wider hover:bg-[#B76E79] hover:text-white transition-all shadow-sm"
                      >
                        <Scissors className="w-3.5 h-3.5" />
                        <span>Customize</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {selectedDetailItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative border border-[#D4AF37] text-left"
            >
              <button
                onClick={() => setSelectedDetailItem(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="aspect-[3/4] bg-gray-100 relative overflow-hidden">
                  <img
                    src={selectedDetailItem.image_url}
                    alt={selectedDetailItem.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <span className="px-3 py-1 rounded-full bg-[#B76E79]/10 text-[#B76E79] text-[10px] font-bold uppercase tracking-widest">
                      {selectedDetailItem.category} Showcase
                    </span>

                    <h2 className="font-heading text-2xl font-bold text-[#222222]">
                      {selectedDetailItem.title}
                    </h2>

                    <p className="text-xs text-gray-600 leading-relaxed">
                      {selectedDetailItem.description}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-gray-100 text-xs text-gray-700">
                      <div>
                        <strong className="text-gray-900 block">Fabric Details:</strong>
                        <span>{selectedDetailItem.fabric_details || 'High grade pure silk & organza'}</span>
                      </div>
                      <div>
                        <strong className="text-gray-900 block">Embroidery / Handwork:</strong>
                        <span>{selectedDetailItem.work_type || 'Zardosi & Resham handwork'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100 space-y-3">
                    <button
                      onClick={() => {
                        const item = selectedDetailItem;
                        setSelectedDetailItem(null);
                        if (onCustomizeItem) onCustomizeItem(item);
                      }}
                      className="w-full flex items-center justify-center gap-2 py-3.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964] shadow-md transition-all"
                    >
                      <Scissors className="w-4 h-4" />
                      <span>Request Custom Stitching Like This</span>
                    </button>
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
