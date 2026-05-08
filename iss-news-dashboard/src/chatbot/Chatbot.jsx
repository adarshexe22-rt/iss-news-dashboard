import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { askAI } from '../api/ai';
import { getFromStorage, saveToStorage } from '../utils/storage';
import { useISS } from '../hooks/useISS';
import { useNews } from '../hooks/useNews';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(() => getFromStorage('chat_history', []));
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  
  // Get dashboard context
  const { position, astronauts, nearestLocation } = useISS();
  const { news } = useNews();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    saveToStorage('chat_history', messages.slice(-30));
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = { role: 'user', content: input.trim() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const dashboardData = {
        iss: {
          latitude: position?.latitude,
          longitude: position?.longitude,
          speed: position?.speed,
          nearestLocation
        },
        astronauts,
        news
      };
      
      const history = messages.slice(-5).map(m => ({ role: m.role, content: m.content }));
      
      const response = await askAI([...history, userMessage], dashboardData);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, there was an error processing your request. Please check your VITE_AI_TOKEN.' }]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    saveToStorage('chat_history', []);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 rounded-full bg-blue-600 text-white shadow-xl hover:bg-blue-700 transition-transform ${isOpen ? 'scale-0' : 'scale-100'} z-50`}
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 w-[350px] sm:w-[400px] h-[500px] max-h-[80vh] glass-card rounded-2xl flex flex-col overflow-hidden z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-zinc-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-blue-500" />
                <h3 className="font-semibold text-sm">Dashboard AI Assistant</h3>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={clearChat} className="text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">Clear</button>
                <button onClick={() => setIsOpen(false)} className="p-1 rounded-md hover:bg-slate-200 dark:hover:bg-zinc-800">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 && (
                <div className="text-center text-slate-500 text-sm mt-4">
                  Ask me about the ISS, astronauts, or latest space news!
                </div>
              )}
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'assistant' && <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center shrink-0 mt-1"><Bot className="w-4 h-4 text-blue-600 dark:text-blue-300" /></div>}
                  <div className={`p-3 rounded-xl max-w-[80%] text-sm ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-sm' : 'bg-slate-100 dark:bg-zinc-800 rounded-tl-sm text-slate-800 dark:text-slate-200'}`}>
                    {msg.content}
                  </div>
                  {msg.role === 'user' && <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-zinc-700 flex items-center justify-center shrink-0 mt-1"><User className="w-4 h-4 text-slate-600 dark:text-slate-300" /></div>}
                </div>
              ))}
              {loading && (
                <div className="flex gap-2 justify-start">
                   <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center shrink-0 mt-1"><Bot className="w-4 h-4 text-blue-600 dark:text-blue-300" /></div>
                   <div className="p-3 rounded-xl bg-slate-100 dark:bg-zinc-800 rounded-tl-sm flex gap-1 items-center">
                     <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"></span>
                     <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                     <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                   </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} className="p-3 border-t border-zinc-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900">
              <div className="flex gap-2 relative">
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Ask about dashboard data..."
                  className="w-full bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
                />
                <button 
                  type="submit" 
                  disabled={loading || !input.trim()}
                  className="absolute right-1 top-1 p-1.5 bg-blue-600 text-white rounded-full disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
