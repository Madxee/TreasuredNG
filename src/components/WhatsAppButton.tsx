import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/2348061562112"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 left-6 z-[60] flex items-center gap-3 bg-[#25D366] px-5 py-3 rounded-full text-white font-bold text-sm shadow-2xl"
    >
      <MessageCircle className="w-5 h-5" />
      <span>Chat With Us</span>
    </motion.a>
  );
}
