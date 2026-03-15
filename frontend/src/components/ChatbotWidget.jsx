import React, { useState } from 'react';
import { MessageSquare, X, Send, Sparkles, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hi! I'm your AI Career Counsellor. How can I help you find your perfect career path today?" }
  ]);
  const [input, setInput] = useState('');

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    const currentInput = input;
    setInput('');

    try {
      const response = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentInput, student_background: "Not provided" })
      });
      
      if (!response.ok) throw new Error("Failed to reach AI");
      const data = await response.json();
      
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: data.reply || "I didn't quite catch that. Could you rephrase?" 
      }]);
    } catch (err) {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: "I'm having trouble connecting to the backend right now. Please ensure the backend server is running." 
      }]);
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {!isOpen && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(true)}
              className="relative p-4 bg-brand-600 rounded-full shadow-lg shadow-brand-500/30 text-white hover:bg-brand-500 transition-colors group flex items-center justify-center"
            >
              <span className="absolute inset-0 rounded-full bg-brand-400 animate-ping opacity-20 pointer-events-none"></span>
              <MessageSquare className="w-7 h-7" />
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-0 right-0 w-[350px] sm:w-[400px] h-[550px] max-h-[80vh] flex flex-col overflow-hidden bg-dark-card border border-dark-border shadow-2xl rounded-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 bg-dark border-b border-dark-border">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand-500/10 rounded-lg">
                    <Bot className="w-5 h-5 text-brand-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium text-sm flex items-center gap-2">
                      AI Counsellor <Sparkles className="w-3 h-3 text-brand-400" />
                    </h3>
                    <p className="text-brand-400 text-xs flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-brand-500"></span> Online
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Chat Area */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-dark/30 scroll-smooth">
                {messages.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div 
                      className={`max-w-[80%] p-3 text-sm rounded-2xl ${
                        msg.role === 'user' 
                          ? 'bg-brand-600 text-white rounded-br-sm' 
                          : 'bg-dark-border text-gray-200 rounded-bl-sm border border-gray-700/50'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Area */}
              <div className="p-4 bg-dark border-t border-dark-border">
                <form onSubmit={handleSend} className="relative flex items-center">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about careers or courses..."
                    className="w-full bg-dark-card border border-dark-border rounded-full py-3 pl-4 pr-12 text-sm text-gray-200 focus:outline-none focus:border-brand-500 transition-colors"
                  />
                  <button 
                    type="submit"
                    className="absolute right-2 p-2 bg-brand-600 rounded-full text-white hover:bg-brand-500 transition-colors disabled:opacity-50"
                    disabled={!input.trim()}
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
                <div className="text-center mt-3">
                  <span className="text-[10px] text-gray-500 flex items-center justify-center gap-1 cursor-default">
                    Powered by AgenticAI <Sparkles className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
