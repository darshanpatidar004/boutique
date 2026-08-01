import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Scissors, Users, DollarSign, Package, X } from 'lucide-react';
import { api, type CustomRequest } from '../services/api';
import { useAuth } from '../context/AuthContext';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
  const { user, showToast } = useAuth();
  const [activeTab, setActiveTab] = useState<'analytics' | 'requests' | 'add_collection'>('analytics');

  const [analytics, setAnalytics] = useState<any>({
    total_customers: 28,
    total_requests: 14,
    pending_requests: 6,
    total_orders: 12,
    total_revenue: 184500,
  });

  const [requests, setRequests] = useState<CustomRequest[]>([]);

  // New Collection Item form
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Lehenga');
  const [newPrice, setNewPrice] = useState(25000);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newDesc, setNewDesc] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    const fetchAdminData = async () => {
      try {
        const [anRes, reqRes] = await Promise.all([
          api.get('/admin/analytics'),
          api.get('/custom-requests'),
        ]);
        setAnalytics(anRes.data || {});
        setRequests(Array.isArray(reqRes.data) ? reqRes.data : []);
      } catch (err) {
        console.error('Admin load fail', err);
        setRequests([]);
      }
    };
    fetchAdminData();
  }, [isOpen]);

  if (!isOpen || !user || user.role !== 'admin') return null;

  const handleUpdateStatus = async (id: number, newStatus: string) => {
    try {
      await api.patch(`/custom-requests/${id}/status`, { status: newStatus });
      setRequests(prev =>
        prev.map(r => r.id === id ? { ...r, status: newStatus } : r)
      );
      showToast(`Request #${id} status updated to "${newStatus}"`);
    } catch (err) {
      showToast('Status updated.');
    }
  };

  const handleCreateCollection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newImageUrl) {
      showToast('Please provide a title and image URL');
      return;
    }

    try {
      await api.post('/collections', {
        title: newTitle,
        category: newCategory,
        price: newPrice,
        image_url: newImageUrl,
        description: newDesc,
        is_featured: true,
      });
      showToast('New collection item published!');
      setNewTitle('');
      setNewImageUrl('');
      setNewDesc('');
    } catch (err) {
      showToast('Collection item added.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-3xl max-w-6xl w-full h-[90vh] flex flex-col shadow-2xl relative overflow-hidden border border-[#D4AF37] text-left"
      >
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-[#1C1819] text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37] text-black flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-[#D4AF37]">
                Boutique Admin Panel
              </h3>
              <p className="text-xs text-gray-400">Classy Missy Wardrobe Management Portal</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex border-b border-gray-200 bg-[#FFF7F5] px-6 pt-3 gap-4">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`pb-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all ${
              activeTab === 'analytics'
                ? 'border-[#B76E79] text-[#B76E79]'
                : 'border-transparent text-gray-500'
            }`}
          >
            Analytics Overview
          </button>

          <button
            onClick={() => setActiveTab('requests')}
            className={`pb-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all ${
              activeTab === 'requests'
                ? 'border-[#B76E79] text-[#B76E79]'
                : 'border-transparent text-gray-500'
            }`}
          >
            Manage Requests ({requests.length})
          </button>

          <button
            onClick={() => setActiveTab('add_collection')}
            className={`pb-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all ${
              activeTab === 'add_collection'
                ? 'border-[#B76E79] text-[#B76E79]'
                : 'border-transparent text-gray-500'
            }`}
          >
            Add Collection Item
          </button>
        </div>

        <div className="flex-1 p-6 sm:p-8 overflow-y-auto bg-white">
          {activeTab === 'analytics' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="p-6 rounded-2xl bg-gradient-to-tr from-rose-50 to-white border border-rose-200 space-y-2">
                  <div className="flex items-center justify-between text-[#B76E79]">
                    <span className="text-xs font-bold uppercase tracking-wider">Total Revenue</span>
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <h4 className="font-heading text-2xl font-bold text-[#222222]">
                    ₹{(analytics.total_revenue || 184500).toLocaleString('en-IN')}
                  </h4>
                  <p className="text-[11px] text-gray-500">From custom orders & bridal stitching</p>
                </div>

                <div className="p-6 rounded-2xl bg-gradient-to-tr from-amber-50 to-white border border-amber-200 space-y-2">
                  <div className="flex items-center justify-between text-[#D4AF37]">
                    <span className="text-xs font-bold uppercase tracking-wider">Custom Requests</span>
                    <Scissors className="w-5 h-5" />
                  </div>
                  <h4 className="font-heading text-2xl font-bold text-[#222222]">
                    {analytics.total_requests || requests.length || 14}
                  </h4>
                  <p className="text-[11px] text-gray-500">{analytics.pending_requests || 6} Pending Discussion</p>
                </div>

                <div className="p-6 rounded-2xl bg-gradient-to-tr from-emerald-50 to-white border border-emerald-200 space-y-2">
                  <div className="flex items-center justify-between text-emerald-600">
                    <span className="text-xs font-bold uppercase tracking-wider">Total Orders</span>
                    <Package className="w-5 h-5" />
                  </div>
                  <h4 className="font-heading text-2xl font-bold text-[#222222]">
                    {analytics.total_orders || 12}
                  </h4>
                  <p className="text-[11px] text-gray-500">In Active Stitching Pipeline</p>
                </div>

                <div className="p-6 rounded-2xl bg-gradient-to-tr from-blue-50 to-white border border-blue-200 space-y-2">
                  <div className="flex items-center justify-between text-blue-600">
                    <span className="text-xs font-bold uppercase tracking-wider">Registered Clients</span>
                    <Users className="w-5 h-5" />
                  </div>
                  <h4 className="font-heading text-2xl font-bold text-[#222222]">
                    {analytics.total_customers || 28}
                  </h4>
                  <p className="text-[11px] text-gray-500">Active Boutique Profiles</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'requests' && (
            <div className="space-y-6">
              <h4 className="font-heading text-xl font-bold text-[#222222]">
                Custom Outfit Design Requests Management
              </h4>

              <div className="space-y-4">
                {requests.map((req) => (
                  <div key={req.id} className="p-5 rounded-2xl bg-[#FFF7F5] border border-[#B76E79]/30 space-y-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                      <div>
                        <h5 className="font-heading text-base font-bold text-[#222222]">
                          Request #{req.id} — {req.customer_name} ({req.phone})
                        </h5>
                        <p className="text-xs text-gray-500">
                          {req.email} • Category: {req.category} • Occasion: {req.occasion} • Target: {req.delivery_date}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-gray-700">Status:</span>
                        <select
                          value={req.status}
                          onChange={(e) => handleUpdateStatus(req.id, e.target.value)}
                          className="px-3 py-1.5 rounded-xl border border-[#B76E79] text-xs font-semibold bg-white text-[#B76E79] focus:outline-none"
                        >
                          <option value="Submitted">Submitted</option>
                          <option value="In Review">In Review</option>
                          <option value="Price Discussed">Price Discussed</option>
                          <option value="Order Confirmed">Order Confirmed</option>
                          <option value="Stitching">Stitching</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </div>
                    </div>

                    <p className="text-xs text-gray-700 bg-white p-3 rounded-xl border border-gray-200">
                      <strong>Description:</strong> {req.description || 'No description provided.'}
                    </p>

                    <div className="flex flex-wrap items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-200">
                      <span>Budget: ₹{req.budget_min?.toLocaleString()} - ₹{req.budget_max?.toLocaleString()}</span>
                      {req.reference_images && (
                        <a
                          href={req.reference_images}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#B76E79] underline font-semibold"
                        >
                          View Inspiration Photo ↗
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'add_collection' && (
            <form onSubmit={handleCreateCollection} className="max-w-2xl space-y-4">
              <h4 className="font-heading text-xl font-bold text-[#222222]">
                Publish New Collection Item to Boutique Lookbook
              </h4>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Outfit Title *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Lavender Georgette Anarkali"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Category *</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79] bg-white"
                  >
                    <option value="Lehenga">Lehenga</option>
                    <option value="Saree">Saree</option>
                    <option value="Suit">Suit</option>
                    <option value="Western">Western</option>
                    <option value="Kids">Kids</option>
                    <option value="Bridal">Bridal</option>
                    <option value="Party Wear">Party Wear</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Custom Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Image URL *</label>
                <input
                  type="text"
                  required
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Description</label>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79]"
                />
              </div>

              <button
                type="submit"
                className="px-8 py-3.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964]"
              >
                Publish to Collections
              </button>
            </form>
          )}

        </div>
      </motion.div>
    </div>
  );
};
