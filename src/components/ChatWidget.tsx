import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, User, Sparkles, Phone, Mail, ArrowRight } from 'lucide-react';
import { ChatMessage } from '../types';

interface ChatWidgetProps {
  darkMode?: boolean;
  onOpenQuote: (service?: string) => void;
}

const initialMessages: ChatMessage[] = [
  {
    id: '1',
    sender: 'assistant',
    text: "Hello! Welcome to ITAgency 👋 I'm your digital solutions advisor. How can we help propel your project today?",
    timestamp: 'Just now',
    quickReplies: [
      '🚀 What services do you offer?',
      '💰 Calculate a project quote',
      '📱 Mobile App Development',
      '⚡ Speak with an engineer',
    ],
  },
];

export const ChatWidget: React.FC<ChatWidgetProps> = ({ darkMode = true, onOpenQuote }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputText.trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      let botResponse = "Thank you for inquiring! Our team specializes in full-cycle web, mobile, and cloud engineering with guaranteed SLA.";
      let quickReplies: string[] = ['Get a custom quote', 'View portfolio case studies', 'Contact sales'];

      const lower = text.toLowerCase();
      if (lower.includes('quote') || lower.includes('cost') || lower.includes('price')) {
        botResponse = "We offer flexible plans starting at $37/mo up to full enterprise architecture. Would you like to use our instant Project Quote Calculator?";
        quickReplies = ['Open Quote Calculator', 'View Pricing Plans'];
      } else if (lower.includes('service') || lower.includes('offer')) {
        botResponse = "We build: 1. Web Development (React/Next), 2. Mobile Apps (iOS/Android), 3. Cloud Solutions (AWS/GCP), 4. UI/UX Design Systems, and 5. Data Analytics & AI.";
        quickReplies = ['Web Development', 'Mobile Apps', 'Cloud Solutions', 'Request Quote'];
      } else if (lower.includes('mobile') || lower.includes('app')) {
        botResponse = "Our mobile engineering team crafts high-performance native iOS (Swift) and cross-platform (React Native/Flutter) apps with offline sync and 99.9% crash-free sessions.";
        quickReplies = ['Quote for Mobile App', 'See Mobile Portfolio'];
      } else if (lower.includes('engineer') || lower.includes('speak') || lower.includes('contact')) {
        botResponse = "You can schedule a direct discovery call with our Lead Solutions Architect, or reach us at hello@itagency.com / +1 (800) 987-6543.";
        quickReplies = ['Open Quote Modal', 'Call +1 (800) 987-6543'];
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'assistant',
          text: botResponse,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          quickReplies,
        },
      ]);
      setIsTyping(false);
    }, 900);
  };

  const handleQuickReply = (reply: string) => {
    if (reply.includes('Quote Calculator') || reply.includes('Open Quote') || reply.includes('Quote for')) {
      onOpenQuote(reply.replace(/Quote for /i, ''));
      setIsOpen(false);
      return;
    }
    handleSend(reply);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ duration: 0.25 }}
            className="mb-4 w-[92vw] sm:w-96 rounded-3xl overflow-hidden shadow-2xl bg-[#061536] border border-blue-800 text-white flex flex-col h-[520px] max-h-[80vh]"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-600 flex items-center justify-between shadow-md">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                  <Bot className="w-5 h-5 text-white" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-indigo-700 rounded-full" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-1.5 font-display">
                    ITAgency Assistant
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                  </h4>
                  <span className="text-[11px] text-blue-100 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Online & Ready
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-xl hover:bg-white/20 transition-colors text-white"
                aria-label="Close Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-[#040e26]/90">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-blue-600 text-white rounded-br-xs'
                        : 'bg-[#0b2152] text-slate-100 border border-blue-800/60 rounded-bl-xs shadow-md'
                    }`}
                  >
                    {msg.text}
                  </div>

                  <span className="text-[10px] text-slate-400 mt-1 px-1">
                    {msg.timestamp}
                  </span>

                  {/* Quick Replies for assistant messages */}
                  {msg.quickReplies && msg.quickReplies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                      {msg.quickReplies.map((qr) => (
                        <button
                          key={qr}
                          onClick={() => handleQuickReply(qr)}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-blue-950/90 text-sky-300 border border-blue-700/50 hover:bg-blue-600 hover:text-white transition-colors text-left"
                        >
                          {qr}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-1.5 p-3 rounded-2xl bg-[#0b2152] border border-blue-800/60 w-16">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-bounce [animation-delay:0.4s]" />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 bg-[#061536] border-t border-blue-900/60 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask about project, pricing, tech..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#091b42] border border-blue-800/80 text-white text-xs placeholder-slate-400 focus:outline-none focus:border-sky-400"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-colors cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Purple Chat Trigger Button matching Screenshot 1/2 */}
      <motion.button
        id="floating-chat-trigger-btn"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-600 to-blue-600 text-white shadow-2xl shadow-purple-600/50 flex items-center justify-center cursor-pointer border-2 border-purple-400/40 relative group"
        aria-label="Toggle Live Chat"
      >
        <MessageSquare className="w-6 h-6 fill-current" />
        {/* Pulse indicator */}
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-[#020b22] rounded-full animate-ping" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-[#020b22] rounded-full" />
      </motion.button>
    </div>
  );
};
