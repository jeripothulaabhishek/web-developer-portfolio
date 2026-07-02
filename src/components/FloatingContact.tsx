import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Mail, PhoneCall, X } from 'lucide-react';

export const FloatingContact: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappUrl = "https://wa.me/919581331113?text=Hi%20Abhishek%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.";
  const emailUrl = "mailto:abhishekjeripothula@gmail.com?subject=Project%20Inquiry%20-%20Abhishek%20Portfolio&body=Hi%20Abhishek%2C%0D%0A%0D%0AI%20was%20viewing%20your%20portfolio%20and%20would%20like%20to%20get%20in%20touch%20regarding%20a%20project.%0D%0A%0D%0ABest%20regards%2C";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 select-none">
      <AnimatePresence>
        {isOpen && (
          <div className="flex flex-col gap-3 items-end">
            {/* WhatsApp Trigger */}
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.8 }}
              transition={{ duration: 0.2, delay: 0.05 }}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#25D366] text-white rounded-full shadow-lg hover:scale-105 hover:bg-[#20ba59] transition-all text-xs font-semibold uppercase tracking-wider border border-[#ffffff]/10"
            >
              <span>Chat on WhatsApp</span>
              <div className="p-1 rounded-full bg-white/20">
                <MessageSquare size={14} className="fill-white stroke-none" />
              </div>
            </motion.a>

            {/* Email Trigger */}
            <motion.a
              href={emailUrl}
              initial={{ opacity: 0, y: 15, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.8 }}
              transition={{ duration: 0.2, delay: 0.1 }}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#4F46E5] text-white rounded-full shadow-lg hover:scale-105 hover:bg-[#4338CA] transition-all text-xs font-semibold uppercase tracking-wider border border-[#ffffff]/10"
            >
              <span>Email Abhishek</span>
              <div className="p-1 rounded-full bg-white/20">
                <Mail size={14} />
              </div>
            </motion.a>
          </div>
        )}
      </AnimatePresence>

      {/* Primary Floating Action Button (Toggle) */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full flex items-center justify-center text-white cursor-pointer shadow-2xl relative group border-2 border-white/20"
        style={{
          background: 'linear-gradient(135deg, #1e002e 0%, #b800a0 50%, #7d1fa0 100%)',
          boxShadow: '0 10px 25px -5px rgba(184, 0, 160, 0.4), inset 0 2px 4px rgba(255,255,255,0.2)',
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        layout
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div
              key="contact"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative"
            >
              <PhoneCall size={22} className="group-hover:animate-bounce" />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Glow halo */}
        <span className="absolute inset-0 rounded-full bg-[#b800a0]/30 blur-md -z-10 group-hover:scale-125 transition-transform duration-500" />
      </motion.button>
    </div>
  );
};
