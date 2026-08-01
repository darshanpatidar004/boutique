import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Upload, Link as LinkIcon, Scissors, Check, Ruler, ArrowRight, ArrowLeft, Video } from 'lucide-react';
import { api, type CollectionItem } from '../services/api';
import { useAuth } from '../context/AuthContext';

interface CustomOutfitBuilderProps {
  initialItem?: CollectionItem | null;
  onOpenMeasurementGuide: () => void;
}

export const CustomOutfitBuilder: React.FC<CustomOutfitBuilderProps> = ({
  initialItem,
  onOpenMeasurementGuide,
}) => {
  const { user, showToast } = useAuth();
  const [step, setStep] = useState<number>(1);
  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  // Form State
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');

  const [category, setCategory] = useState(initialItem?.category || 'Lehenga');
  const [occasion, setOccasion] = useState('Wedding');
  const [description, setDescription] = useState(
    initialItem ? `Customization based on: ${initialItem.title}` : ''
  );

  const [inspirationImage, setInspirationImage] = useState<string>(initialItem?.image_url || '');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const [pinterestUrl, setPinterestUrl] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');

  const [budgetMin, setBudgetMin] = useState<number>(15000);
  const [budgetMax, setBudgetMax] = useState<number>(45000);
  const [deliveryDate, setDeliveryDate] = useState<string>('2026-09-30');

  // Manual measurements
  const [measurements, setMeasurements] = useState({
    bust: 36,
    waist: 28,
    hips: 38,
    shoulder: 14.5,
    sleeveLength: 18,
    outfitLength: 42,
  });

  const categories = ['Lehenga', 'Saree', 'Suit', 'Western', 'Kids', 'Party Wear', 'Bridal', 'Festival', 'Designer Blouse', 'Gowns'];
  const occasions = ['Wedding', 'Birthday', 'Festival', 'Party', 'Casual', 'Office', 'Reception', 'Sangeet'];

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setInspirationImage(res.data.url);
      showToast('Inspiration image uploaded successfully!');
    } catch (err) {
      showToast('Image upload failed. You can also paste image URLs directly.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async () => {
    if (!customerName || !phone || !email) {
      showToast('Please fill in your contact details before submitting.');
      setStep(1);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        customer_name: customerName,
        phone,
        email,
        category,
        occasion,
        budget_min: budgetMin,
        budget_max: budgetMax,
        description,
        reference_images: inspirationImage,
        reference_videos: videoUrl,
        pinterest_url: pinterestUrl,
        instagram_url: instagramUrl,
        measurements_json: JSON.stringify(measurements),
        delivery_date: deliveryDate,
      };

      await api.post('/custom-requests', payload);

      setSubmittedSuccess(true);
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#B76E79', '#D4AF37', '#FFF7F5'],
      });
      showToast('Custom outfit request submitted successfully!');
    } catch (err: any) {
      showToast(err.response?.data?.detail || 'Failed to submit request.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setSubmittedSuccess(false);
  };

  return (
    <section id="custom-design" className="py-20 bg-gradient-to-b from-white via-[#FFF7F5] to-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B76E79]/10 text-[#B76E79] text-xs font-semibold uppercase tracking-widest">
            <Scissors className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>4-Step Custom Design Studio</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#222222]">
            Create Your <span className="gold-gradient-text italic">Bespoke Outfit</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Upload your inspiration photos or links, share your measurements & budget, and let our master fashion designers bring your dream outfit to life.
          </p>
        </div>

        <div className="glass-card rounded-3xl shadow-2xl border border-white p-6 sm:p-10 relative overflow-hidden">
          {!submittedSuccess ? (
            <div>
              <div className="mb-10">
                <div className="flex items-center justify-between relative z-10">
                  {[
                    { number: 1, label: 'Upload Inspiration' },
                    { number: 2, label: 'Outfit Details' },
                    { number: 3, label: 'Budget & Size' },
                    { number: 4, label: 'Review & Submit' },
                  ].map((s) => (
                    <div
                      key={s.number}
                      onClick={() => s.number < step && setStep(s.number)}
                      className={`flex flex-col items-center gap-1 cursor-pointer transition-all ${
                        step === s.number
                          ? 'text-[#B76E79] font-bold'
                          : step > s.number
                          ? 'text-[#D4AF37]'
                          : 'text-gray-400'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all shadow-md ${
                          step === s.number
                            ? 'bg-[#B76E79] text-white scale-110 ring-4 ring-[#B76E79]/20'
                            : step > s.number
                            ? 'bg-[#D4AF37] text-white'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        {step > s.number ? <Check className="w-5 h-5" /> : s.number}
                      </div>
                      <span className="text-[11px] hidden sm:block font-medium">{s.label}</span>
                    </div>
                  ))}
                </div>

                <div className="relative -mt-7 mx-8 h-1 bg-gray-200 rounded-full z-0">
                  <div
                    className="h-full bg-gradient-to-r from-[#B76E79] to-[#D4AF37] rounded-full transition-all duration-500"
                    style={{ width: `${((step - 1) / 3) * 100}%` }}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6 text-left"
                  >
                    <h3 className="font-heading text-xl font-bold text-[#222222]">
                      Step 1: Upload Inspiration Photos or Links
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                      <div className="border-2 border-dashed border-[#B76E79]/40 rounded-2xl p-6 text-center hover:border-[#B76E79] transition-colors bg-[#FFF7F5]/50 flex flex-col items-center justify-center gap-3 min-h-[200px]">
                        <Upload className="w-8 h-8 text-[#B76E79]" />
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-gray-800">
                            Upload Photo from your phone/device
                          </p>
                          <p className="text-[10px] text-gray-500">PNG, JPG or WEBP (Max 10MB)</p>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                          id="inspiration-file"
                        />
                        <label
                          htmlFor="inspiration-file"
                          className="cursor-pointer px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964] transition-colors shadow-sm"
                        >
                          {uploadingImage ? 'Uploading...' : 'Browse Image File'}
                        </label>
                      </div>

                      <div className="space-y-4">
                        {inspirationImage && (
                          <div className="relative aspect-video rounded-2xl overflow-hidden border border-gray-200 shadow-md bg-gray-50">
                            <img
                              src={inspirationImage}
                              alt="Inspiration Preview"
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute top-2 left-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full">
                              Inspiration Preview
                            </span>
                          </div>
                        )}

                        <div>
                          <label className="text-xs font-semibold text-gray-700 block mb-1">
                            Or Paste Image URL directly:
                          </label>
                          <input
                            type="text"
                            value={inspirationImage}
                            onChange={(e) => setInspirationImage(e.target.value)}
                            placeholder="https://example.com/lehenga-photo.jpg"
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                      <div>
                        <label className="text-xs font-semibold text-gray-700 block mb-1 flex items-center gap-1">
                          <LinkIcon className="w-3.5 h-3.5 text-[#B76E79]" />
                          Pinterest Pin URL
                        </label>
                        <input
                          type="text"
                          value={pinterestUrl}
                          onChange={(e) => setPinterestUrl(e.target.value)}
                          placeholder="https://pin.it/example"
                          className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-gray-700 block mb-1 flex items-center gap-1">
                          <LinkIcon className="w-3.5 h-3.5 text-[#B76E79]" />
                          Instagram Reel / Post URL
                        </label>
                        <input
                          type="text"
                          value={instagramUrl}
                          onChange={(e) => setInstagramUrl(e.target.value)}
                          placeholder="https://instagram.com/p/example"
                          className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-gray-700 block mb-1 flex items-center gap-1">
                          <Video className="w-3.5 h-3.5 text-[#B76E79]" />
                          Video Reference Link
                        </label>
                        <input
                          type="text"
                          value={videoUrl}
                          onChange={(e) => setVideoUrl(e.target.value)}
                          placeholder="Drive or YouTube link"
                          className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-4">
                      <button
                        onClick={() => setStep(2)}
                        className="flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964] transition-all shadow-md"
                      >
                        <span>Next: Outfit Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6 text-left"
                  >
                    <h3 className="font-heading text-xl font-bold text-[#222222]">
                      Step 2: Describe Your Dream Outfit & Occasion
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs font-semibold text-gray-700 block mb-1">
                          Outfit Category *
                        </label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none bg-white"
                        >
                          {categories.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-gray-700 block mb-1">
                          Target Occasion *
                        </label>
                        <select
                          value={occasion}
                          onChange={(e) => setOccasion(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none bg-white"
                        >
                          {occasions.map((o) => (
                            <option key={o} value={o}>{o}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-gray-700 block mb-1">
                        Outfit Description & Customization Instructions
                      </label>
                      <textarea
                        rows={4}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Describe neck style, sleeve length, embroidery preferences, color combination, dupatta border, kali flare, etc."
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                      />
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FFF7F5] border border-[#B76E79]/20 space-y-4">
                      <h4 className="text-xs font-bold text-[#222222] uppercase tracking-wider">
                        Your Contact Details for Price Discussion
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="text-[11px] font-semibold text-gray-700 block mb-1">Name *</label>
                          <input
                            type="text"
                            required
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="Your full name"
                            className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-semibold text-gray-700 block mb-1">Phone / WhatsApp *</label>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 9876543210"
                            className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-semibold text-gray-700 block mb-1">Email *</label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="your.email@example.com"
                            className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <button
                        onClick={() => setStep(1)}
                        className="flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-gray-600 hover:text-gray-900"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>

                      <button
                        onClick={() => setStep(3)}
                        className="flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964] transition-all shadow-md"
                      >
                        <span>Next: Budget & Size</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6 text-left"
                  >
                    <h3 className="font-heading text-xl font-bold text-[#222222]">
                      Step 3: Set Budget, Required Timeline & Body Measurements
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="text-xs font-semibold text-gray-700 block mb-1">
                          Min Budget (₹)
                        </label>
                        <input
                          type="number"
                          value={budgetMin}
                          onChange={(e) => setBudgetMin(Number(e.target.value))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-gray-700 block mb-1">
                          Max Budget (₹)
                        </label>
                        <input
                          type="number"
                          value={budgetMax}
                          onChange={(e) => setBudgetMax(Number(e.target.value))}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-gray-700 block mb-1">
                          Required Delivery Date
                        </label>
                        <input
                          type="date"
                          value={deliveryDate}
                          onChange={(e) => setDeliveryDate(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[#222222]">
                          <Ruler className="w-4 h-4 text-[#B76E79]" />
                          <h4 className="text-xs font-bold uppercase tracking-wider">
                            Body Measurements (Inches)
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={onOpenMeasurementGuide}
                          className="text-[11px] text-[#B76E79] font-semibold underline hover:text-[#9E5964]"
                        >
                          Need help measuring? View Guide
                        </button>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                        <div>
                          <label className="text-[10px] text-gray-500 block mb-1">Bust (in)</label>
                          <input
                            type="number"
                            value={measurements.bust}
                            onChange={(e) => setMeasurements({ ...measurements, bust: Number(e.target.value) })}
                            className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-center focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-gray-500 block mb-1">Waist (in)</label>
                          <input
                            type="number"
                            value={measurements.waist}
                            onChange={(e) => setMeasurements({ ...measurements, waist: Number(e.target.value) })}
                            className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-center focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-gray-500 block mb-1">Hips (in)</label>
                          <input
                            type="number"
                            value={measurements.hips}
                            onChange={(e) => setMeasurements({ ...measurements, hips: Number(e.target.value) })}
                            className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-center focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-gray-500 block mb-1">Shoulder (in)</label>
                          <input
                            type="number"
                            value={measurements.shoulder}
                            onChange={(e) => setMeasurements({ ...measurements, shoulder: Number(e.target.value) })}
                            className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-center focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-gray-500 block mb-1">Sleeve (in)</label>
                          <input
                            type="number"
                            value={measurements.sleeveLength}
                            onChange={(e) => setMeasurements({ ...measurements, sleeveLength: Number(e.target.value) })}
                            className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-center focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-gray-500 block mb-1">Length (in)</label>
                          <input
                            type="number"
                            value={measurements.outfitLength}
                            onChange={(e) => setMeasurements({ ...measurements, outfitLength: Number(e.target.value) })}
                            className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-center focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <button
                        onClick={() => setStep(2)}
                        className="flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-gray-600 hover:text-gray-900"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>

                      <button
                        onClick={() => setStep(4)}
                        className="flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964] transition-all shadow-md"
                      >
                        <span>Next: Review & Submit</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6 text-left"
                  >
                    <h3 className="font-heading text-xl font-bold text-[#222222]">
                      Step 4: Review Your Request & Submit
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-2xl bg-[#FFF7F5] border border-[#B76E79]/30">
                      <div className="space-y-2 text-xs">
                        <p><strong>Customer Name:</strong> {customerName}</p>
                        <p><strong>Phone:</strong> {phone}</p>
                        <p><strong>Email:</strong> {email}</p>
                        <p><strong>Category:</strong> {category}</p>
                        <p><strong>Occasion:</strong> {occasion}</p>
                        <p><strong>Estimated Budget:</strong> ₹{budgetMin.toLocaleString()} – ₹{budgetMax.toLocaleString()}</p>
                        <p><strong>Target Date:</strong> {deliveryDate}</p>
                      </div>

                      <div className="space-y-2 text-xs">
                        {inspirationImage && (
                          <div className="h-28 rounded-xl overflow-hidden mb-2 border border-gray-300">
                            <img src={inspirationImage} alt="Inspiration" className="w-full h-full object-cover" />
                          </div>
                        )}
                        <p className="line-clamp-2"><strong>Notes:</strong> {description || 'Standard luxury finish'}</p>
                        <p><strong>Measurements:</strong> Bust {measurements.bust}" | Waist {measurements.waist}" | Hips {measurements.hips}"</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <button
                        onClick={() => setStep(3)}
                        className="flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-gray-600 hover:text-gray-900"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>

                      <button
                        onClick={handleSubmit}
                        disabled={submitting}
                        className="flex items-center gap-2 px-8 py-4 text-xs font-semibold uppercase tracking-wider rounded-full bg-gradient-to-r from-[#B76E79] via-[#C87F8A] to-[#D4AF37] text-white hover:opacity-95 transition-all shadow-xl hover:scale-105"
                      >
                        {submitting ? 'Submitting...' : 'Submit Outfit Request'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10 space-y-6"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#B76E79] to-[#D4AF37] mx-auto p-1 shadow-xl flex items-center justify-center">
                <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-[#B76E79]">
                  <Check className="w-10 h-10" />
                </div>
              </div>

              <div className="space-y-2 max-w-md mx-auto">
                <h3 className="font-heading text-2xl font-bold text-[#222222]">
                  Custom Request Received!
                </h3>
                <p className="text-xs text-gray-600">
                  Thank you, <strong>{customerName}</strong>! Our head fashion designer will review your inspiration photos and contact you on <strong>{phone}</strong> within 24 hours to discuss material selection & final price.
                </p>
              </div>

              <div className="pt-4 flex items-center justify-center gap-4">
                <button
                  onClick={resetForm}
                  className="px-6 py-3 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white shadow-md hover:bg-[#9E5964]"
                >
                  Submit Another Request
                </button>
              </div>
            </motion.div>
          )}

        </div>

      </div>
    </section>
  );
};
