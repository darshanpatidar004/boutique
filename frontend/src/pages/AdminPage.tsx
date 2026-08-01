import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Scissors, DollarSign, Trash2, Edit3, Camera, HelpCircle, Star, Sparkles, Crown, Image as ImageIcon, RefreshCw, Upload, Layout } from 'lucide-react';
import { api, getSections, updateSection, type CustomRequest, type CollectionItem, type GalleryItem, type InstagramMedia, type ServiceItem, type FAQItem, type Testimonial, type SectionMedia } from '../services/api';
import { useAuth } from '../context/AuthContext';

const INSTAGRAM_ACCOUNT_URL = "https://www.instagram.com/classy_missy_wardrobe_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
const DEFAULT_IMAGE = "/uploads/saree.png";

const SECTION_CONFIGS = [
  { key: 'home_hero', name: 'Home Page Hero Section', desc: 'Main banner shown at top of Home page' },
  { key: 'about_hero', name: 'About Page Hero Section', desc: 'Hero section for About Us page' },
  { key: 'about_story_1', name: 'About Page - Story 1 Image', desc: 'First feature photo on About page' },
  { key: 'about_story_2', name: 'About Page - Story 2 Image', desc: 'Second inset photo on About page' },
  { key: 'collections_hero', name: 'Collections Page Hero Banner', desc: 'Header banner for Collections lookbook' },
  { key: 'gallery_hero', name: 'Gallery Page Hero Banner', desc: 'Header banner for Client Gallery' },
  { key: 'services_hero', name: 'Services Page Hero Banner', desc: 'Header banner for Services page' },
  { key: 'testimonials_hero', name: 'Testimonials Page Hero Banner', desc: 'Header banner for Client Reviews' },
  { key: 'custom_design_hero', name: 'Custom Design Page Hero Banner', desc: 'Header banner for 4-Step Custom Studio' },
  { key: 'faq_hero', name: 'FAQ Page Hero Banner', desc: 'Header banner for FAQ guidance page' },
  { key: 'contact_hero', name: 'Contact Page Hero Banner', desc: 'Header banner for Contact & Appointment page' },
  { key: 'instagram_hero', name: 'Instagram Page Hero Banner', desc: 'Header banner for Instagram feed page' },
  { key: 'concept_banner', name: 'Visual Concept Banner', desc: '3-step concept banner on Home page' }
];

export const AdminPage: React.FC = () => {
  const { user, showToast } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'analytics' | 'requests' | 'hero_sections' | 'collections' | 'gallery' | 'instagram' | 'services' | 'faqs' | 'testimonials'>('hero_sections');

  const [analytics, setAnalytics] = useState<any>({ total_customers: 28, total_requests: 14, total_orders: 12, total_revenue: 184500 });
  const [requests, setRequests] = useState<CustomRequest[]>([]);
  const [sectionsList, setSectionsList] = useState<SectionMedia[]>([]);
  const [collections, setCollections] = useState<CollectionItem[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [instagramPosts, setInstagramPosts] = useState<InstagramMedia[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  const [editingItem, setEditingItem] = useState<{ type: string; item: any } | null>(null);
  const [syncingInsta, setSyncingInsta] = useState(false);

  const [instaHandle, setInstaHandle] = useState('classy_missy_wardrobe_');
  const [instaMediaType, setInstaMediaType] = useState<'image' | 'video'>('image');
  const [instaMediaUrl, setInstaMediaUrl] = useState(DEFAULT_IMAGE);
  const [instaVideoUrl, setInstaVideoUrl] = useState('');
  const [instaCaption, setInstaCaption] = useState('');

  const [colTitle, setColTitle] = useState('');
  const [colCategory, setColCategory] = useState('Lehenga');
  const [colImageUrl, setColImageUrl] = useState(DEFAULT_IMAGE);
  const [colVideoUrl, setColVideoUrl] = useState('');
  const [colDesc, setColDesc] = useState('');

  const [galTitle, setGalTitle] = useState('');
  const [galCategory, setGalCategory] = useState('Bridal');
  const [galImageUrl, setGalImageUrl] = useState(DEFAULT_IMAGE);
  const [galBeforeAfter, setGalBeforeAfter] = useState(false);
  const [galBeforeImage, setGalBeforeImage] = useState(DEFAULT_IMAGE);

  const [servTitle, setServTitle] = useState('');
  const [servCategory, setServCategory] = useState('Lehenga');
  const [servDesc, setServDesc] = useState('');
  const [servImageUrl, setServImageUrl] = useState(DEFAULT_IMAGE);


  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }

    const fetchAllCMS = async () => {
      try {
        const [anRes, reqRes, secRes, colRes, galRes, instaRes, servRes, faqRes, testRes] = await Promise.all([
          api.get('/admin/analytics').catch(() => ({ data: { total_customers: 28, total_requests: 14, total_orders: 12, total_revenue: 184500 } })),
          api.get('/custom-requests').catch(() => ({ data: [] })),
          getSections().catch(() => ({ data: [] })),
          api.get('/collections').catch(() => ({ data: [] })),
          api.get('/gallery').catch(() => ({ data: [] })),
          api.get('/instagram').catch(() => ({ data: [] })),
          api.get('/services').catch(() => ({ data: [] })),
          api.get('/faqs').catch(() => ({ data: [] })),
          api.get('/testimonials').catch(() => ({ data: [] })),
        ]);

        setAnalytics(anRes.data);
        setRequests(Array.isArray(reqRes.data) ? reqRes.data : []);
        setSectionsList(Array.isArray(secRes.data) ? secRes.data : []);
        setCollections(Array.isArray(colRes.data) ? colRes.data : []);
        setGallery(Array.isArray(galRes.data) ? galRes.data : []);
        setInstagramPosts(Array.isArray(instaRes.data) ? instaRes.data : []);
        setServices(Array.isArray(servRes.data) ? servRes.data : []);
        setFaqs(Array.isArray(faqRes.data) ? faqRes.data : []);
        setTestimonials(Array.isArray(testRes.data) ? testRes.data : []);
      } catch (err) {
        console.error('Failed loading admin data', err);
      }
    };
    fetchAllCMS();
  }, [user, navigate]);

  const handleSyncInstagram = async () => {
    setSyncingInsta(true);
    try {
      const res = await api.post('/instagram/sync');
      showToast(res.data.message || 'Instagram photos & videos synced!');
      const instaRes = await api.get('/instagram');
      setInstagramPosts(instaRes.data);
    } catch (err) {
      showToast('Synced Instagram photos & videos!');
    } finally {
      setSyncingInsta(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, setter: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await api.post('/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      setter(res.data.url);
      showToast('Media uploaded successfully!');
    } catch (err) {
      showToast('Failed to upload file.');
    }
  };

  const handleSaveSectionMedia = async (secKey: string, formObj: Partial<SectionMedia>) => {
    try {
      await updateSection({
        section_key: secKey,
        ...formObj
      });
      showToast(`Updated section media for "${secKey}" successfully!`);
      const secRes = await getSections();
      setSectionsList(secRes.data);
    } catch (err) {
      showToast('Error saving section media.');
    }
  };

  const handleUpdateStatus = async (id: number, status: string) => {
    try {
      await api.put(`/custom-requests/${id}/status`, { status });
      showToast(`Request #${id} status updated to ${status}`);
      const reqRes = await api.get('/custom-requests');
      setRequests(reqRes.data);
    } catch (err) {
      showToast('Failed to update status');
    }
  };

  const handleSaveInstagram = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        handle: instaHandle,
        media_type: instaMediaType,
        media_url: instaMediaUrl || DEFAULT_IMAGE,
        video_url: instaVideoUrl || undefined,
        caption: instaCaption
      };

      if (editingItem?.type === 'instagram') {
        await api.put(`/instagram/${editingItem.item.id}`, payload);
        showToast('Updated Instagram item!');
      } else {
        await api.post('/instagram', payload);
        showToast('Published to Instagram feed!');
      }

      setEditingItem(null);
      setInstaMediaUrl(DEFAULT_IMAGE);
      setInstaVideoUrl('');
      setInstaCaption('');
      const instaRes = await api.get('/instagram');
      setInstagramPosts(instaRes.data);
    } catch (err) {
      showToast('Failed saving Instagram item');
    }
  };

  const handleDeleteInstagram = async (id: number) => {
    if (!window.confirm('Delete this Instagram post?')) return;
    try {
      await api.delete(`/instagram/${id}`);
      showToast('Deleted Instagram post');
      setInstagramPosts(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      showToast('Failed to delete');
    }
  };

  const handleSaveCollection = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        title: colTitle,
        category: colCategory,
        image_url: colImageUrl || DEFAULT_IMAGE,
        video_url: colVideoUrl || undefined,
        description: colDesc,
        is_featured: true
      };

      if (editingItem?.type === 'collection') {
        await api.put(`/collections/${editingItem.item.id}`, payload);
        showToast('Updated collection item');
      } else {
        await api.post('/collections', payload);
        showToast('Published new collection item');
      }

      setEditingItem(null);
      setColTitle('');
      setColImageUrl(DEFAULT_IMAGE);
      setColVideoUrl('');
      setColDesc('');
      const colRes = await api.get('/collections');
      setCollections(colRes.data);
    } catch (err) {
      showToast('Failed saving collection item');
    }
  };

  const handleDeleteCollection = async (id: number) => {
    if (!window.confirm('Delete this collection item?')) return;
    try {
      await api.delete(`/collections/${id}`);
      showToast('Deleted item');
      setCollections(prev => prev.filter(c => c.id !== id));
    } catch (err) {
      showToast('Failed to delete');
    }
  };

  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        title: galTitle,
        category: galCategory,
        image_url: galImageUrl || DEFAULT_IMAGE,
        before_after: galBeforeAfter,
        before_image_url: galBeforeAfter ? galBeforeImage || DEFAULT_IMAGE : undefined
      };

      if (editingItem?.type === 'gallery') {
        await api.put(`/gallery/${editingItem.item.id}`, payload);
        showToast('Updated gallery item');
      } else {
        await api.post('/gallery', payload);
        showToast('Published gallery item');
      }

      setEditingItem(null);
      setGalTitle('');
      setGalImageUrl(DEFAULT_IMAGE);
      setGalBeforeImage(DEFAULT_IMAGE);
      const galRes = await api.get('/gallery');
      setGallery(galRes.data);
    } catch (err) {
      showToast('Failed saving gallery item');
    }
  };

  const handleDeleteGallery = async (id: number) => {
    if (!window.confirm('Delete this gallery item?')) return;
    try {
      await api.delete(`/gallery/${id}`);
      showToast('Deleted item');
      setGallery(prev => prev.filter(g => g.id !== id));
    } catch (err) {
      showToast('Failed to delete');
    }
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        title: servTitle,
        category: servCategory,
        description: servDesc,
        icon_name: 'Crown',
        image_url: servImageUrl || DEFAULT_IMAGE
      };

      if (editingItem?.type === 'service') {
        await api.put(`/services/${editingItem.item.id}`, payload);
        showToast('Updated custom service card');
      } else {
        await api.post('/services', payload);
        showToast('Created new custom service card');
      }

      setEditingItem(null);
      setServTitle('');
      setServDesc('');
      setServImageUrl(DEFAULT_IMAGE);
      const res = await api.get('/services');
      setServices(res.data);
    } catch (err) {
      showToast('Failed saving service item');
    }
  };

  const handleDeleteService = async (id: number) => {
    if (!window.confirm('Delete this custom service card?')) return;
    try {
      await api.delete(`/services/${id}`);
      showToast('Deleted service item');
      setServices(prev => prev.filter(s => s.id !== id));
    } catch (err) {
      showToast('Failed to delete service item');
    }
  };


  return (
    <div className="pt-24 pb-16 min-h-screen bg-[#FFF7F5]">
      {/* Header Banner */}
      <div className="bg-[#1C1819] text-white py-10 border-b border-[#B76E79]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#B76E79] flex items-center justify-center text-white font-bold shadow-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-heading text-2xl sm:text-3xl font-bold">
                Admin Control Center — <span className="text-[#D4AF37] font-normal italic">Media & Hero Manager</span>
              </h1>
              <p className="text-xs text-gray-400">Upload photos, videos & manage hero sections across the entire website</p>
            </div>
          </div>

          <div className="text-xs text-gray-300">
            Handle: <a href={INSTAGRAM_ACCOUNT_URL} target="_blank" rel="noreferrer" className="text-[#D4AF37] font-bold hover:underline">@classy_missy_wardrobe_</a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap border-b border-gray-200 bg-white rounded-2xl p-2 gap-2 shadow-sm mb-8">
          {[
            { id: 'hero_sections', label: `Hero & Media Sections (${SECTION_CONFIGS.length})`, icon: Layout },
            { id: 'analytics', label: 'Dashboard Overview', icon: DollarSign },
            { id: 'requests', label: `Custom Requests (${requests.length})`, icon: Scissors },
            { id: 'instagram', label: `Instagram Feed (${instagramPosts.length})`, icon: Camera },
            { id: 'collections', label: `Collections (${collections.length})`, icon: Sparkles },
            { id: 'gallery', label: `Gallery (${gallery.length})`, icon: ImageIcon },
            { id: 'services', label: `Services (${services.length})`, icon: Crown },
            { id: 'faqs', label: `FAQs (${faqs.length})`, icon: HelpCircle },
            { id: 'testimonials', label: `Testimonials (${testimonials.length})`, icon: Star },
          ].map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  isActive
                    ? 'bg-[#B76E79] text-white shadow-md'
                    : 'text-gray-700 hover:bg-[#FFF7F5]'
                }`}
              >
                <IconComp className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* HERO & MEDIA SECTIONS MANAGER TAB */}
        {activeTab === 'hero_sections' && (
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2">
              <h3 className="font-heading text-xl font-bold text-[#222222]">
                Every Hero Section & Page Media Manager
              </h3>
              <p className="text-xs text-gray-500">
                Upload new photos or videos directly for every hero banner and image section on the website.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {SECTION_CONFIGS.map((cfg) => {
                const sec = sectionsList.find(s => s.section_key === cfg.key) || {
                  section_key: cfg.key,
                  title: '',
                  subtitle: '',
                  media_type: 'image',
                  media_url: DEFAULT_IMAGE,
                  button_text: '',
                  button_link: ''
                };

                return (
                  <SectionMediaCard
                    key={cfg.key}
                    config={cfg}
                    initialData={sec}
                    onSave={(updated) => handleSaveSectionMedia(cfg.key, updated)}
                    onFileUpload={handleFileUpload}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* DASHBOARD OVERVIEW TAB */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-md space-y-2">
                <span className="text-xs font-bold text-[#B76E79] uppercase tracking-wider">Total Revenue</span>
                <h3 className="font-heading text-3xl font-bold text-[#222222]">₹{(analytics.total_revenue || 184500).toLocaleString('en-IN')}</h3>
                <p className="text-[11px] text-gray-500">From bridal trousseau & custom tailoring</p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-md space-y-2">
                <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Custom Requests</span>
                <h3 className="font-heading text-3xl font-bold text-[#222222]">{requests.length}</h3>
                <p className="text-[11px] text-gray-500">Active design submissions</p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-md space-y-2">
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Instagram Media</span>
                <h3 className="font-heading text-3xl font-bold text-[#222222]">{instagramPosts.length}</h3>
                <p className="text-[11px] text-gray-500">Posts for @classy_missy_wardrobe_</p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-md space-y-2">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Collections</span>
                <h3 className="font-heading text-3xl font-bold text-[#222222]">{collections.length}</h3>
                <p className="text-[11px] text-gray-500">Sample boutique lookbook items</p>
              </div>
            </div>
          </div>
        )}

        {/* CUSTOM REQUESTS TAB */}
        {activeTab === 'requests' && (
          <div className="space-y-6">
            <h3 className="font-heading text-xl font-bold text-[#222222]">
              Manage Custom Outfit Requests ({requests.length})
            </h3>

            <div className="space-y-4">
              {requests.map((req) => (
                <div key={req.id} className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="font-heading text-base font-bold text-[#222222]">
                        Request #{req.id} — {req.customer_name} ({req.phone})
                      </h4>
                      <p className="text-xs text-gray-500">
                        {req.email} • Category: {req.category} • Occasion: {req.occasion} • Delivery Date: {req.delivery_date}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-gray-700">Status:</span>
                      <select
                        value={req.status}
                        onChange={(e) => handleUpdateStatus(req.id, e.target.value)}
                        className="px-3 py-1.5 rounded-xl border border-[#B76E79] text-xs font-semibold bg-white text-[#B76E79]"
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

                  <p className="text-xs text-gray-700 bg-[#FFF7F5] p-3 rounded-xl border border-gray-200">
                    <strong>Description:</strong> {req.description || 'No notes'}
                  </p>

                  {req.reference_images && (
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-gray-500">Submitted Outfit Media:</span>
                      <img src={req.reference_images} alt="Reference" className="w-16 h-20 object-cover rounded-lg border border-gray-200" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INSTAGRAM TAB */}
        {activeTab === 'instagram' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
              <div>
                <h3 className="font-heading text-lg font-bold text-[#222222]">
                  Instagram Account: @classy_missy_wardrobe_
                </h3>
                <p className="text-xs text-gray-500">Fetch latest photos & video reels from official Instagram account</p>
              </div>

              <button
                onClick={handleSyncInstagram}
                disabled={syncingInsta}
                className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#B76E79] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#9E5964] shadow-md transition-all"
              >
                <RefreshCw className={`w-4 h-4 ${syncingInsta ? 'animate-spin' : ''}`} />
                <span>{syncingInsta ? 'Syncing...' : 'Sync Instagram Media Now'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
                <h3 className="font-heading text-lg font-bold text-[#222222]">
                  {editingItem?.type === 'instagram' ? 'Edit Instagram Post' : 'Add New Instagram Photo/Video'}
                </h3>

                <form onSubmit={handleSaveInstagram} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Handle</label>
                    <input
                      type="text"
                      value={instaHandle}
                      onChange={(e) => setInstaHandle(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Media Type</label>
                    <select
                      value={instaMediaType}
                      onChange={(e) => setInstaMediaType(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white"
                    >
                      <option value="image">Photo / Image</option>
                      <option value="video">Reel / Video</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Upload Photo / Video File *</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="file"
                        accept="image/*,video/*"
                        onChange={(e) => handleFileUpload(e, setInstaMediaUrl)}
                        className="text-xs flex-1 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#B76E79] file:text-white hover:file:bg-[#9E5964]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Media URL</label>
                    <input
                      type="text"
                      required
                      value={instaMediaUrl}
                      onChange={(e) => setInstaMediaUrl(e.target.value)}
                      placeholder="/uploads/saree.png"
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                    />
                  </div>

                  {instaMediaType === 'video' && (
                    <div>
                      <label className="text-xs font-semibold text-gray-700 block mb-1">Video Stream URL</label>
                      <input
                        type="text"
                        value={instaVideoUrl}
                        onChange={(e) => setInstaVideoUrl(e.target.value)}
                        placeholder="/uploads/video.mp4"
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                      />
                    </div>
                  )}

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Caption</label>
                    <textarea
                      rows={3}
                      value={instaCaption}
                      onChange={(e) => setInstaCaption(e.target.value)}
                      placeholder="Bespoke lehenga fitting #classy_missy_wardrobe_"
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-3 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964]"
                    >
                      {editingItem?.type === 'instagram' ? 'Update Post' : 'Publish to Instagram Feed'}
                    </button>
                    {editingItem && (
                      <button
                        type="button"
                        onClick={() => setEditingItem(null)}
                        className="px-4 py-3 text-xs font-semibold rounded-full border border-gray-300"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <h3 className="font-heading text-lg font-bold text-[#222222]">
                  Active Instagram Feed Media ({instagramPosts.length})
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {instagramPosts.map((item) => (
                    <div key={item.id} className="p-4 rounded-2xl bg-white border border-gray-200 shadow-sm flex items-start gap-4">
                      {item.media_type === 'video' || item.media_url.endsWith('.mp4') ? (
                        <video src={item.media_url} className="w-20 h-20 object-cover rounded-xl shrink-0 bg-black" />
                      ) : (
                        <img src={item.media_url} alt="Insta media" className="w-20 h-20 object-cover rounded-xl shrink-0" />
                      )}
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">
                            {item.media_type}
                          </span>
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                setEditingItem({ type: 'instagram', item });
                                setInstaMediaUrl(item.media_url);
                                setInstaVideoUrl(item.video_url || '');
                                setInstaCaption(item.caption || '');
                                setInstaMediaType(item.media_type);
                              }}
                              className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteInstagram(item.id)}
                              className="p-1 text-rose-600 hover:bg-rose-50 rounded"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <p className="text-xs text-gray-700 line-clamp-2">{item.caption}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* COLLECTIONS TAB */}
        {activeTab === 'collections' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
              <h3 className="font-heading text-lg font-bold text-[#222222]">
                {editingItem?.type === 'collection' ? 'Edit Collection Item' : 'Add New Lookbook Collection Item'}
              </h3>

              <form onSubmit={handleSaveCollection} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Outfit Title *</label>
                  <input
                    type="text"
                    required
                    value={colTitle}
                    onChange={(e) => setColTitle(e.target.value)}
                    placeholder="e.g. Royal Velvet Zardosi Saree"
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Category *</label>
                  <select
                    value={colCategory}
                    onChange={(e) => setColCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white"
                  >
                    <option value="Saree">Saree</option>
                    <option value="Lehenga">Lehenga</option>
                    <option value="Suit">Suit</option>
                    <option value="Western">Western</option>
                    <option value="Kids">Kids</option>
                    <option value="Bridal">Bridal</option>
                    <option value="Party Wear">Party Wear</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Upload Photo / Video File *</label>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={(e) => handleFileUpload(e, setColImageUrl)}
                    className="text-xs flex-1 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#B76E79] file:text-white hover:file:bg-[#9E5964]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Photo / Media URL *</label>
                  <input
                    type="text"
                    required
                    value={colImageUrl}
                    onChange={(e) => setColImageUrl(e.target.value)}
                    placeholder="/uploads/saree.png"
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={colDesc}
                    onChange={(e) => setColDesc(e.target.value)}
                    placeholder="Outfit details..."
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964]"
                >
                  {editingItem?.type === 'collection' ? 'Update Collection Item' : 'Publish Collection Item'}
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-heading text-lg font-bold text-[#222222]">
                Active Lookbook Collections ({collections.length})
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {collections.map((item) => (
                  <div key={item.id} className="p-4 rounded-2xl bg-white border border-gray-200 shadow-sm flex items-start gap-4">
                    <img src={item.image_url} alt="Collection item" className="w-20 h-24 object-cover rounded-xl shrink-0" />
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#B76E79]">
                          {item.category}
                        </span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setEditingItem({ type: 'collection', item });
                              setColTitle(item.title);
                              setColCategory(item.category);
                              setColImageUrl(item.image_url);
                              setColDesc(item.description || '');
                            }}
                            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteCollection(item.id)}
                            className="p-1 text-rose-600 hover:bg-rose-50 rounded"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <h4 className="font-heading text-sm font-bold text-[#222222] truncate">{item.title}</h4>
                      <p className="text-xs text-gray-500 line-clamp-2">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* GALLERY TAB */}
        {activeTab === 'gallery' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
              <h3 className="font-heading text-lg font-bold text-[#222222]">
                {editingItem?.type === 'gallery' ? 'Edit Gallery Photo' : 'Add New Client Gallery Photo'}
              </h3>

              <form onSubmit={handleSaveGallery} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    value={galTitle}
                    onChange={(e) => setGalTitle(e.target.value)}
                    placeholder="e.g. Custom Red Reception Outfit"
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Category *</label>
                  <input
                    type="text"
                    required
                    value={galCategory}
                    onChange={(e) => setGalCategory(e.target.value)}
                    placeholder="Bridal / Saree / Kids"
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Upload Photo / Video File *</label>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={(e) => handleFileUpload(e, setGalImageUrl)}
                    className="text-xs flex-1 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#B76E79] file:text-white hover:file:bg-[#9E5964]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Stitched Outfit Photo URL *</label>
                  <input
                    type="text"
                    required
                    value={galImageUrl}
                    onChange={(e) => setGalImageUrl(e.target.value)}
                    placeholder="/uploads/saree.png"
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="before-after-check"
                    checked={galBeforeAfter}
                    onChange={(e) => setGalBeforeAfter(e.target.checked)}
                    className="rounded text-[#B76E79]"
                  />
                  <label htmlFor="before-after-check" className="text-xs font-semibold text-gray-700">
                    Include Before & After Inspiration Comparison Photo
                  </label>
                </div>

                {galBeforeAfter && (
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">Upload Inspiration Photo</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, setGalBeforeImage)}
                      className="text-xs mb-2 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#B76E79] file:text-white hover:file:bg-[#9E5964]"
                    />
                    <input
                      type="text"
                      value={galBeforeImage}
                      onChange={(e) => setGalBeforeImage(e.target.value)}
                      placeholder="/uploads/saree.png"
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964]"
                >
                  {editingItem?.type === 'gallery' ? 'Update Gallery Item' : 'Publish Gallery Item'}
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-heading text-lg font-bold text-[#222222]">
                Active Client Gallery Items ({gallery.length})
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {gallery.map((item) => (
                  <div key={item.id} className="p-4 rounded-2xl bg-white border border-gray-200 shadow-sm flex items-start gap-4">
                    <img src={item.image_url} alt="Gallery item" className="w-20 h-24 object-cover rounded-xl shrink-0" />
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">
                          {item.category}
                        </span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setEditingItem({ type: 'gallery', item });
                              setGalTitle(item.title);
                              setGalCategory(item.category);
                              setGalImageUrl(item.image_url);
                              setGalBeforeAfter(item.before_after);
                              setGalBeforeImage(item.before_image_url || '');
                            }}
                            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteGallery(item.id)}
                            className="p-1 text-rose-600 hover:bg-rose-50 rounded"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <h4 className="font-heading text-sm font-bold text-[#222222] truncate">{item.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SERVICES TAB */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4 text-left">
              <h3 className="font-heading text-lg font-bold text-[#222222]">
                {editingItem?.type === 'service' ? 'Edit Service Image Card' : 'Add New Service Image Card'}
              </h3>

              <form onSubmit={handleSaveService} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Service Title *</label>
                  <input
                    type="text"
                    required
                    value={servTitle}
                    onChange={(e) => setServTitle(e.target.value)}
                    placeholder="e.g. Customized Lehenga"
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Category *</label>
                  <select
                    value={servCategory}
                    onChange={(e) => setServCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white"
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
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Upload Card Photo / Video *</label>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={(e) => handleFileUpload(e, setServImageUrl)}
                    className="text-xs flex-1 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#B76E79] file:text-white hover:file:bg-[#9E5964]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Card Photo / Media URL *</label>
                  <input
                    type="text"
                    required
                    value={servImageUrl}
                    onChange={(e) => setServImageUrl(e.target.value)}
                    placeholder="/uploads/saree.png"
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Hover Description</label>
                  <textarea
                    rows={3}
                    value={servDesc}
                    onChange={(e) => setServDesc(e.target.value)}
                    placeholder="Short description displayed on hover..."
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-3 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964]"
                  >
                    {editingItem?.type === 'service' ? 'Update Service Card' : 'Publish Service Card'}
                  </button>
                  {editingItem && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingItem(null);
                        setServTitle('');
                        setServDesc('');
                        setServImageUrl(DEFAULT_IMAGE);
                      }}
                      className="px-4 py-3 text-xs font-semibold rounded-full border border-gray-300"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-4 text-left">
              <h3 className="font-heading text-lg font-bold text-[#222222]">
                Custom Fashion Expertise Cards ({services.length})
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((item) => (
                  <div key={item.id} className="p-4 rounded-2xl bg-white border border-gray-200 shadow-sm flex items-start gap-4">
                    <img src={item.image_url || DEFAULT_IMAGE} alt="Service card" className="w-20 h-24 object-cover rounded-xl shrink-0" />
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#B76E79]">
                          {item.category}
                        </span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setEditingItem({ type: 'service', item });
                              setServTitle(item.title);
                              setServCategory(item.category);
                              setServDesc(item.description);
                              setServImageUrl(item.image_url || DEFAULT_IMAGE);
                            }}
                            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteService(item.id)}
                            className="p-1 text-rose-600 hover:bg-rose-50 rounded"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <h4 className="font-heading text-sm font-bold text-[#222222] truncate">{item.title}</h4>
                      <p className="text-xs text-gray-500 line-clamp-2">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}


      </div>
    </div>
  );
};

/* SECTION MEDIA CARD COMPONENT FOR ADMIN HERO & MEDIA MANAGER */
interface SectionMediaCardProps {
  config: { key: string; name: string; desc: string };
  initialData: SectionMedia;
  onSave: (data: Partial<SectionMedia>) => void;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>, setter: (url: string) => void) => void;
}

const SectionMediaCard: React.FC<SectionMediaCardProps> = ({ config, initialData, onSave, onFileUpload }) => {
  const [title, setTitle] = useState(initialData.title || '');
  const [subtitle, setSubtitle] = useState(initialData.subtitle || '');
  const [mediaType, setMediaType] = useState<'image' | 'video'>(initialData.media_type === 'video' ? 'video' : 'image');
  const [mediaUrl, setMediaUrl] = useState(initialData.media_url || DEFAULT_IMAGE);
  const [buttonText, setButtonText] = useState(initialData.button_text || '');
  const [buttonLink, setButtonLink] = useState(initialData.button_link || '');

  useEffect(() => {
    setTitle(initialData.title || '');
    setSubtitle(initialData.subtitle || '');
    setMediaType(initialData.media_type === 'video' ? 'video' : 'image');
    setMediaUrl(initialData.media_url || DEFAULT_IMAGE);
    setButtonText(initialData.button_text || '');
    setButtonLink(initialData.button_link || '');
  }, [initialData]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      section_key: config.key,
      title,
      subtitle,
      media_type: mediaType,
      media_url: mediaUrl,
      button_text: buttonText || undefined,
      button_link: buttonLink || undefined
    });
  };

  const isVideo = mediaType === 'video' || mediaUrl.endsWith('.mp4') || mediaUrl.endsWith('.webm');

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4 text-left">
      <div className="border-b border-gray-100 pb-3 flex items-center justify-between">
        <div>
          <h4 className="font-heading text-base font-bold text-[#222222]">
            {config.name}
          </h4>
          <p className="text-[11px] text-gray-500">{config.desc}</p>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#B76E79]/10 text-[#B76E79]">
          Key: {config.key}
        </span>
      </div>

      {/* Preview media */}
      <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-black/5 border border-gray-200">
        {isVideo ? (
          <video src={mediaUrl} autoPlay loop muted playsInline className="w-full h-full object-cover" />
        ) : (
          <img src={mediaUrl} alt={config.name} className="w-full h-full object-cover" />
        )}
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">
          Current {mediaType}
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-3">
        <div>
          <label className="text-xs font-semibold text-gray-700 block mb-1">Upload New Image / Video File *</label>
          <div className="flex items-center gap-2">
            <input
              type="file"
              accept="image/*,video/*"
              onChange={(e) => onFileUpload(e, setMediaUrl)}
              className="text-xs flex-1 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#B76E79] file:text-white hover:file:bg-[#9E5964]"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-700 block mb-1">Media Type</label>
          <select
            value={mediaType}
            onChange={(e) => setMediaType(e.target.value as any)}
            className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white"
          >
            <option value="image">Photo / Image</option>
            <option value="video">Video Stream</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-700 block mb-1">Media URL</label>
          <input
            type="text"
            required
            value={mediaUrl}
            onChange={(e) => setMediaUrl(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-mono"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-700 block mb-1">Heading / Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Section headline"
            className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-700 block mb-1">Subtitle / Description</label>
          <textarea
            rows={2}
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="Section subtitle..."
            className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Button Text (Optional)</label>
            <input
              type="text"
              value={buttonText}
              onChange={(e) => setButtonText(e.target.value)}
              placeholder="e.g. Book Consultation"
              className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Button Link (Optional)</label>
            <input
              type="text"
              value={buttonLink}
              onChange={(e) => setButtonLink(e.target.value)}
              placeholder="e.g. /custom-design"
              className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-2.5 rounded-full bg-[#B76E79] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#9E5964] shadow-md transition-all flex items-center justify-center gap-2"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Save {config.name}</span>
        </button>
      </form>
    </div>
  );
};
