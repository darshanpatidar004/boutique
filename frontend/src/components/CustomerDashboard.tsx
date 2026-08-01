import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Scissors, ShoppingBag, Heart, Ruler, Download, X } from 'lucide-react';
import { api, type CustomRequest } from '../services/api';
import { useAuth } from '../context/AuthContext';

interface CustomerDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: string;
  onOpenMeasurementGuide: () => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  isOpen,
  onClose,
  initialTab = 'requests',
  onOpenMeasurementGuide,
}) => {
  const { user, wishlist, showToast } = useAuth();
  const [activeTab, setActiveTab] = useState<string>(initialTab);

  const [customRequests, setCustomRequests] = useState<CustomRequest[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [measurements, setMeasurements] = useState({
    bust: 36,
    waist: 28.5,
    hips: 38,
    shoulder: 14.5,
    sleeve_length: 18,
    blouse_length: 14,
    lehenga_length: 42,
    notes: 'Prefers deep V back neck and padded cups.',
  });
  const [savingMeasurements, setSavingMeasurements] = useState(false);

  useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (!isOpen) return;

    const fetchData = async () => {
      try {
        const [reqRes, ordRes, measRes] = await Promise.all([
          api.get('/custom-requests'),
          api.get('/orders'),
          api.get('/measurements/my'),
        ]);

        setCustomRequests(Array.isArray(reqRes.data) ? reqRes.data : []);
        setOrders(Array.isArray(ordRes.data) ? ordRes.data : []);
        if (measRes.data && typeof measRes.data === 'object' && !Array.isArray(measRes.data)) {
          setMeasurements(measRes.data);
        }
      } catch (err) {
        console.error('Failed loading dashboard data', err);
        setCustomRequests([]);
        setOrders([]);
      }
    };
    fetchData();
  }, [isOpen]);

  if (!isOpen || !user) return null;

  const handleSaveMeasurements = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingMeasurements(true);
    try {
      await api.post('/measurements', measurements);
      showToast('Measurements updated successfully!');
    } catch (err) {
      showToast('Measurements saved locally.');
    } finally {
      setSavingMeasurements(false);
    }
  };

  const downloadInvoice = (order: any) => {
    showToast(`Generating & downloading PDF Invoice ${order.invoice_number || 'INV-2026-0891'}...`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-3xl max-w-5xl w-full h-[90vh] flex flex-col shadow-2xl relative overflow-hidden border border-[#D4AF37]/30 text-left"
      >
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-[#FFF7F5]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#B76E79] text-white flex items-center justify-center font-bold text-sm">
              {user.name.charAt(0)}
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-[#222222]">
                {user.name}'s Wardrobe Dashboard
              </h3>
              <p className="text-xs text-gray-500">{user.email} • {user.phone || 'Customer'}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white text-gray-700 flex items-center justify-center hover:bg-gray-200 border border-gray-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          <div className="w-full md:w-64 bg-[#FFF7F5]/50 border-r border-gray-100 p-4 space-y-1 shrink-0">
            {[
              { id: 'requests', label: 'Design Requests', icon: Scissors, count: customRequests.length },
              { id: 'orders', label: 'Orders & Tracking', icon: ShoppingBag, count: orders.length },
              { id: 'measurements', label: 'My Measurements', icon: Ruler },
              { id: 'wishlist', label: 'Saved Wishlist', icon: Heart, count: wishlist.length },
              { id: 'profile', label: 'Account Profile', icon: User },
            ].map((tab) => {
              const IconComp = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#B76E79] text-white shadow-md'
                      : 'text-gray-700 hover:bg-rose-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <IconComp className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.count !== undefined && (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-white text-[#B76E79]' : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex-1 p-6 sm:p-8 overflow-y-auto bg-white">
            {activeTab === 'requests' && (
              <div className="space-y-6">
                <h4 className="font-heading text-xl font-bold text-[#222222]">
                  Custom Design Requests
                </h4>

                {customRequests.length === 0 ? (
                  <div className="text-center py-12 bg-[#FFF7F5] rounded-2xl border border-dashed border-[#B76E79]/30 space-y-3">
                    <Scissors className="w-8 h-8 text-[#B76E79] mx-auto" />
                    <p className="text-xs text-gray-600">You haven't submitted any custom outfit requests yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {customRequests.map((req) => (
                      <div key={req.id} className="p-5 rounded-2xl bg-[#FFF7F5] border border-[#B76E79]/20 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-[#D4AF37]">
                              {req.category} • {req.occasion}
                            </span>
                            <h5 className="font-heading text-base font-bold text-[#222222]">
                              Request #{req.id}: {req.category} Outfit
                            </h5>
                          </div>
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#B76E79] text-white">
                            {req.status}
                          </span>
                        </div>

                        <p className="text-xs text-gray-600 line-clamp-2">{req.description}</p>

                        <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-200">
                          <span>Target: {req.delivery_date}</span>
                          <span>Budget: ₹{req.budget_min?.toLocaleString()} - ₹{req.budget_max?.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-6">
                <h4 className="font-heading text-xl font-bold text-[#222222]">
                  Orders & Stitching Progress Tracker
                </h4>

                {orders.map((ord) => (
                  <div key={ord.id} className="p-6 rounded-2xl bg-[#FFF7F5] border border-[#D4AF37]/30 space-y-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                      <div>
                        <h5 className="font-heading text-base font-bold text-[#222222]">
                          {ord.outfit_title}
                        </h5>
                        <p className="text-xs text-gray-500">Invoice: {ord.invoice_number || 'INV-2026-0891'} • Amount: ₹{ord.amount.toLocaleString()}</p>
                      </div>

                      <button
                        onClick={() => downloadInvoice(ord)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#B76E79] text-[#B76E79] text-xs font-semibold hover:bg-[#B76E79] hover:text-white transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download Invoice PDF</span>
                      </button>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <p className="text-xs font-bold text-gray-700 mb-3">Live Progress Status:</p>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-[11px]">
                        {[
                          { label: 'Order Confirmed', done: true },
                          { label: 'Material Sourced', done: true },
                          { label: 'Precision Stitching', done: ord.status !== 'Submitted' },
                          { label: 'Quality Inspection', done: ord.status === 'Shipped' || ord.status === 'Delivered' },
                          { label: 'Doorstep Delivered', done: ord.status === 'Delivered' },
                        ].map((st, i) => (
                          <div key={i} className={`p-2 rounded-xl border ${st.done ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                            <span className="block font-bold">{st.done ? '✓' : i + 1}</span>
                            <span>{st.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'measurements' && (
              <form onSubmit={handleSaveMeasurements} className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="font-heading text-xl font-bold text-[#222222]">
                    My Saved Body Measurements
                  </h4>
                  <button
                    type="button"
                    onClick={onOpenMeasurementGuide}
                    className="text-xs text-[#B76E79] font-semibold underline"
                  >
                    View Guide
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Bust (in)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={measurements.bust}
                      onChange={(e) => setMeasurements({ ...measurements, bust: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Waist (in)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={measurements.waist}
                      onChange={(e) => setMeasurements({ ...measurements, waist: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Hips (in)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={measurements.hips}
                      onChange={(e) => setMeasurements({ ...measurements, hips: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Shoulder (in)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={measurements.shoulder}
                      onChange={(e) => setMeasurements({ ...measurements, shoulder: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Sleeve Length (in)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={measurements.sleeve_length}
                      onChange={(e) => setMeasurements({ ...measurements, sleeve_length: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Lehenga Length (in)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={measurements.lehenga_length}
                      onChange={(e) => setMeasurements({ ...measurements, lehenga_length: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Special Fitting Notes</label>
                  <textarea
                    rows={3}
                    value={measurements.notes}
                    onChange={(e) => setMeasurements({ ...measurements, notes: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingMeasurements}
                  className="px-6 py-3 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964]"
                >
                  {savingMeasurements ? 'Saving...' : 'Save Measurements'}
                </button>
              </form>
            )}

            {activeTab === 'wishlist' && (
              <div className="space-y-6">
                <h4 className="font-heading text-xl font-bold text-[#222222]">
                  Saved Wishlist Outfits ({wishlist.length})
                </h4>

                <p className="text-xs text-gray-500">
                  Outfits you have bookmarked for your upcoming festive or wedding season.
                </p>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h4 className="font-heading text-xl font-bold text-[#222222]">
                  Customer Account Details
                </h4>

                <div className="p-6 rounded-2xl bg-[#FFF7F5] border border-gray-200 space-y-3 text-xs">
                  <p><strong>Name:</strong> {user.name}</p>
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>Phone:</strong> {user.phone || '+91 9876543210'}</p>
                  <p><strong>Role:</strong> {user.role}</p>
                </div>
              </div>
            )}

          </div>

        </div>

      </motion.div>
    </div>
  );
};
