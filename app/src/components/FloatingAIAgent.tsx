import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { 
  Send, 
  X, 
  Minimize2, 
  Maximize2, 
  Sparkles,
  Plane,
  Hotel,
  MapPin,
  Wallet,
  Bot
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

const quickActions = [
  { icon: Plane, label: 'Find flights', prompt: 'Help me find flights to...' },
  { icon: Hotel, label: 'Book hotel', prompt: 'I need a hotel in...' },
  { icon: MapPin, label: 'Destinations', prompt: 'What are the best destinations for...' },
  { icon: Wallet, label: 'Budget', prompt: 'Help me plan a budget for...' },
];

export function FloatingAIAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const { 
    chatMessages, 
    addChatMessage, 
    isChatOpen, 
    setIsChatOpen,
  } = useStore();

  useEffect(() => {
    setIsOpen(isChatOpen);
  }, [isChatOpen]);

  useEffect(() => {
    setIsChatOpen(isOpen);
  }, [isOpen, setIsChatOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages, isTyping]);

  useEffect(() => {
    if (isOpen && !isMinimized && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, isMinimized]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    addChatMessage({ role: 'user', content: userMessage });
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "I'd be happy to help you with that! Let me search for the best options for you.",
        "Great choice! Based on your preferences, I recommend checking out these destinations.",
        "I can definitely assist with that. What's your preferred travel date?",
        "Excellent! Let me find some options that match your budget and preferences.",
        "That's a wonderful idea! Here are some recommendations based on current deals.",
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      addChatMessage({ role: 'assistant', content: randomResponse });
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const handleQuickAction = (prompt: string) => {
    setInputValue(prompt);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-travora-green to-travora-forest shadow-glow-lg flex items-center justify-center group"
          >
            <div className="relative">
              <Bot className="w-6 h-6 text-white" />
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 bg-travora-sage rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              y: 0,
              height: isMinimized ? 'auto' : '600px',
              width: isMinimized ? '300px' : '380px'
            }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed bottom-6 right-6 z-50 glass-card shadow-glass-lg overflow-hidden flex flex-col"
            style={{ maxHeight: '80vh' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-travora-green/10 to-travora-forest/10 border-b border-white/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-travora-green to-travora-forest flex items-center justify-center shadow-glow">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-travora-slate text-sm">Travora AI</h3>
                  <p className="text-xs text-travora-green flex items-center gap-1">
                    <span className="w-2 h-2 bg-travora-green rounded-full animate-pulse" />
                    Online
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-2 rounded-lg hover:bg-white/20 transition-colors"
                >
                  {isMinimized ? (
                    <Maximize2 className="w-4 h-4 text-travora-slate" />
                  ) : (
                    <Minimize2 className="w-4 h-4 text-travora-slate" />
                  )}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/20 transition-colors"
                >
                  <X className="w-4 h-4 text-travora-slate" />
                </motion.button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Quick Actions */}
                <div className="p-3 border-b border-white/20">
                  <p className="text-xs text-travora-slate/60 mb-2 px-1">Quick Actions</p>
                  <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                    {quickActions.map((action, index) => (
                      <motion.button
                        key={action.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => handleQuickAction(action.prompt)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/40 hover:bg-white/60 transition-colors text-xs text-travora-slate whitespace-nowrap"
                      >
                        <action.icon className="w-3 h-3 text-travora-green" />
                        {action.label}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Messages */}
                <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                  <div className="space-y-4">
                    {chatMessages.map((message, index) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index === chatMessages.length - 1 ? 0 : 0 }}
                        className={`flex ${
                          message.role === 'user' ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <div
                          className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm ${
                            message.role === 'user'
                              ? 'bg-travora-green text-white rounded-br-md'
                              : 'bg-white/60 text-travora-slate rounded-bl-md'
                          }`}
                        >
                          {message.content}
                        </div>
                      </motion.div>
                    ))}
                    {isTyping && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex justify-start"
                      >
                        <div className="bg-white/60 px-4 py-3 rounded-2xl rounded-bl-md">
                          <div className="flex gap-1">
                            <motion.span
                              className="w-2 h-2 bg-travora-slate/40 rounded-full"
                              animate={{ y: [0, -4, 0] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                            />
                            <motion.span
                              className="w-2 h-2 bg-travora-slate/40 rounded-full"
                              animate={{ y: [0, -4, 0] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                            />
                            <motion.span
                              className="w-2 h-2 bg-travora-slate/40 rounded-full"
                              animate={{ y: [0, -4, 0] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </ScrollArea>

                {/* Input */}
                <div className="p-4 border-t border-white/20 bg-white/30">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 relative">
                      <input
                        ref={inputRef}
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask me anything about travel..."
                        className="w-full px-4 py-3 pr-10 rounded-xl bg-white/60 border border-white/30 text-sm text-travora-slate placeholder:text-travora-slate/40 focus:outline-none focus:ring-2 focus:ring-travora-green/30 focus:border-travora-green/50 transition-all"
                      />
                      <Sparkles className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-travora-green/50" />
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSend}
                      disabled={!inputValue.trim()}
                      className="w-11 h-11 rounded-xl bg-travora-green hover:bg-travora-forest disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors shadow-glow"
                    >
                      <Send className="w-4 h-4 text-white" />
                    </motion.button>
                  </div>
                  <p className="text-xs text-travora-slate/40 mt-2 text-center">
                    Powered by Travora AI • Your personal travel assistant
                  </p>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default FloatingAIAgent;
