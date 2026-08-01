import React from 'react';
import { MessageSquare } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  return (
    <a
      href="https://wa.me/919876543210?text=Hello%20Classy%20Missy%20Wardrobe!%20I%20would%20like%20to%20discuss%20a%20custom%20outfit."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl flex items-center justify-center hover:scale-110 transition-transform group"
      title="Chat on WhatsApp"
    >
      <MessageSquare className="w-7 h-7 group-hover:rotate-12 transition-transform" />
      <span className="absolute right-16 bg-black/80 text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
        Chat with Designer
      </span>
    </a>
  );
};
