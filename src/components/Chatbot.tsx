import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Bot, User, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const PREDEFINED_OPTIONS = [
  { label: 'Our Services', value: 'Tell me about your services.' },
  { label: 'Contact Support', value: 'How can I contact support?' },
  { label: 'Office Location', value: 'Where is your office located?' },
  { label: 'WhatsApp Support', value: 'Can I chat with you on WhatsApp?' },
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'ai' | 'user'; text: string }[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{ role: 'ai', text: 'Hello 👋 Welcome to Treasure Assured Nigeria Limited. How can we help you today?' }]);
    }
  }, [isOpen]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage = { role: 'user' as const, text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { role: 'user', parts: [{ text: `You are an AI assistant for "Treasure Assured Nigeria Limited", a company based in Abuja, Nigeria. 
          Company Details: 
          - Services: Community Development, Organizational Consulting, Strategic Partnerships, Project Management, Business Support.
          - Address: Area 11, UYK HEXAHUB, Suite B2, Balanga Cres, Garki, Federal Capital Territory.
          - Phone: +234 806 156 2112
          - WhatsApp: https://wa.me/2348061562112
          Keep responses professional, helpful, and concise.
          User Question: ${text}` }] }
        ],
      });

      const aiText = response.text || "I'm sorry, I couldn't process that. Please try calling us.";
      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', text: "Sorry, I'm having trouble connecting right now. Please reach out via WhatsApp!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center shadow-2xl shadow-brand-gold/40 text-white"
          >
            <MessageSquare className="w-8 h-8" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="w-[320px] h-[380px] glass rounded-2xl overflow-hidden flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-5 py-4 flex items-center justify-between border-b border-brand-gold/20">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <h3 className="font-bold text-xs uppercase tracking-wider">AI Assistant</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-3">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`p-3 rounded-lg text-[13px] ${
                    m.role === 'ai' ? 'bg-white/5 text-white/80' : 'bg-brand-gold/20 text-brand-gold ml-8 border border-brand-gold/20'
                  }`}
                >
                  {m.text}
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 p-3 rounded-lg flex gap-1.5">
                    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-1 h-1 bg-white" />
                    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }} className="w-1 h-1 bg-white" />
                    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }} className="w-1 h-1 bg-white" />
                  </div>
                </div>
              )}
            </div>

            {/* Options */}
            {messages.length === 1 && !isLoading && (
              <div className="px-5 pb-3 flex flex-wrap gap-1.5">
                {PREDEFINED_OPTIONS.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => handleSend(opt.value)}
                    className="text-[10px] px-2.5 py-1.5 bg-brand-gold/10 border border-brand-gold/20 text-brand-gold rounded font-semibold transition-colors hover:bg-brand-gold/20"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-white/10 flex gap-3">
              <input
                type="text"
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend(input)}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-brand-gold/50"
              />
              <button 
                onClick={() => handleSend(input)}
                disabled={isLoading}
                className="w-10 h-10 bg-brand-gold text-brand-black rounded-xl flex items-center justify-center disabled:opacity-50"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
