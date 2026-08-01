import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  options?: { label: string; action: () => void }[];
}

export const ConversationalAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: "Namaste! 🙏 Welcome to Classy Missy Wardrobe. I am your AI Fashion Designer. How can I help you design your dream outfit today?",
      options: [
        { label: '📸 Submit Outfit Photo / Video', action: () => handlePromptClick('I have a photo of an outfit I want to stitch') },
        { label: '💰 Budget & Pricing Guide', action: () => handlePromptClick('How does budget and pricing work for custom outfits?') },
        { label: '🎬 Instagram @classy_missy_wardrobe_', action: () => handlePromptClick('Show me your Instagram reels and photos') },
        { label: '📐 How to give measurements?', action: () => handlePromptClick('How do I submit my body measurements?') }
      ]
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handlePromptClick = (promptText: string) => {
    processUserQuery(promptText);
  };

  const processUserQuery = (query: string) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      let botResponseText = "";
      let options: { label: string; action: () => void }[] | undefined = undefined;

      const lower = query.toLowerCase();

      if (lower.includes('photo') || lower.includes('video') || lower.includes('stitch') || lower.includes('custom') || lower.includes('inspiration')) {
        botResponseText = "Wonderful! At Classy Missy, you can share photos/videos of any outfit you saw online, on Pinterest, or on Instagram. We source matching fabric, stitch it to your exact measurements, and ship it to you!";
        options = [
          { label: '✨ Start 4-Step Custom Request', action: () => { setIsOpen(false); navigate('/custom-design'); } },
          { label: '📷 View Client Photo Gallery', action: () => { setIsOpen(false); navigate('/gallery'); } }
        ];
      } else if (lower.includes('budget') || lower.includes('price') || lower.includes('cost')) {
        botResponseText = "We cater to custom budgets! Whether you need a simple festive salwar suit or a heavy bridal zardosi lehenga, we discuss fabric options within your specified budget before stitching.";
        options = [
          { label: '💵 Set Your Custom Budget', action: () => { setIsOpen(false); navigate('/custom-design'); } },
          { label: '📞 Book Designer Consultation Call', action: () => { setIsOpen(false); navigate('/contact'); } }
        ];
      } else if (lower.includes('instagram') || lower.includes('reel') || lower.includes('@classy_missy_wardrobe_')) {
        botResponseText = "Check out our official Instagram handle @classy_missy_wardrobe_! We post daily reels, behind-the-scenes tailoring videos, and client fitting transformations.";
        options = [
          { label: '🎬 Explore Instagram Feed Page', action: () => { setIsOpen(false); navigate('/instagram'); } }
        ];
      } else if (lower.includes('measurement') || lower.includes('size') || lower.includes('fit')) {
        botResponseText = "We offer a 100% Fit Guarantee! You can enter your measurements manually online, follow our visual measurement guide, or send an existing perfectly fitting outfit to our boutique for cloning.";
        options = [
          { label: '📐 Open Custom Design Studio', action: () => { setIsOpen(false); navigate('/custom-design'); } }
        ];
      } else {
        botResponseText = `Thank you for asking! Classy Missy Wardrobe is a custom boutique. Tell us what outfit you have in mind or explore our handcrafted lookbook collections!`;
        options = [
          { label: '👗 Explore Collections', action: () => { setIsOpen(false); navigate('/collections'); } },
          { label: '💬 Talk to Boutique on WhatsApp', action: () => { window.open('https://wa.me/919876543210', '_blank'); } }
        ];
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: botResponseText,
        options
      };

      setMessages(prev => [...prev, botMsg]);
    }, 600);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    processUserQuery(input);
  };

  return (
    <>
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#B76E79] to-[#D4AF37] text-white shadow-2xl hover:scale-105 transition-all text-xs font-bold uppercase tracking-wider group"
        >
          <div className="w-8 h-8 rounded-full border border-white/60 overflow-hidden bg-black flex items-center justify-center shrink-0">
            <img src="/logo.png" alt="Classy Missy Avatar" className="w-full h-full object-cover rounded-full" />
          </div>
          <span>Talk to AI Stylist</span>
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-20 left-4 sm:left-6 z-50 w-full max-w-sm sm:max-w-md bg-white rounded-3xl shadow-2xl border border-[#D4AF37]/40 overflow-hidden flex flex-col h-[520px] text-left"
          >
            <div className="bg-gradient-to-r from-[#1C1819] via-[#2A2325] to-[#1C1819] text-white p-4 flex items-center justify-between border-b border-[#D4AF37]/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-[#D4AF37] overflow-hidden bg-black shrink-0">
                  <img src="/logo.png" alt="Classy Missy Avatar" className="w-full h-full object-cover rounded-full" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-bold text-white flex items-center gap-1.5">
                    Classy Missy AI Stylist
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  </h3>
                  <p className="text-[10px] text-gray-300">Live Custom Outfit Guidance</p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FFF7F5]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-[#B76E79] text-white rounded-tr-none'
                        : 'bg-white text-gray-800 border border-gray-200 rounded-tl-none font-medium'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.options && msg.options.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[90%]">
                      {msg.options.map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={opt.action}
                          className="px-3 py-1.5 rounded-full bg-white border border-[#B76E79]/40 text-[#B76E79] text-[11px] font-bold hover:bg-[#B76E79] hover:text-white transition-all shadow-xs text-left"
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-200 flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything (e.g. 'I want a bride lehenga')..."
                className="flex-1 px-4 py-2.5 rounded-full border border-gray-300 text-xs focus:ring-2 focus:ring-[#B76E79] focus:outline-none"
              />
              <button
                type="submit"
                className="p-2.5 rounded-full bg-[#B76E79] text-white hover:bg-[#9E5964] transition-colors shrink-0 shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
