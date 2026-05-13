import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Info, Stethoscope } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getVetAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';
import { useLanguage } from '../LanguageContext';

const AIVet: React.FC = () => {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: t.vetInitial }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await getVetAdvice(userMessage);
      setMessages(prev => [...prev, { role: 'assistant', content: response || 'No data returned.' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Samahani, imetokea hitilafu. Jaribu tena.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      <header>
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-12 bg-emerald-900 rounded-2xl flex items-center justify-center text-emerald-400 shadow-lg border border-emerald-800">
            <Stethoscope className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-3xl font-display font-black text-primary-900 tracking-tight">{t.aiVetTitle}</h2>
            <p className="text-sm text-primary-700 font-bold uppercase tracking-widest opacity-70">{t.aiVetSlogan}</p>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col glass-morphism overflow-hidden min-h-0 bg-white shadow-2xl relative">
        <div className="absolute inset-0 bg-primary-50/30 pointer-events-none opacity-50"></div>
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 relative z-10">
          <AnimatePresence initial={false}>
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-10 h-10 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-md ${
                    msg.role === 'user' ? 'bg-primary-600 text-white border border-primary-500' : 'bg-accent-100 text-accent-700 border border-accent-200'
                  }`}>
                    {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                  </div>
                  <div className={`p-5 rounded-[1.5rem] text-sm leading-relaxed shadow-sm  ${
                    msg.role === 'user' 
                      ? 'bg-primary-600 text-white rounded-tr-none' 
                      : 'bg-white text-slate-700 rounded-tl-none border border-primary-50'
                  }`}>
                    <div className="whitespace-pre-wrap font-medium">{msg.content}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex gap-4 max-w-[85%]">
                <div className="w-10 h-10 rounded-2xl bg-accent-100 border border-accent-200 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-accent-700" />
                </div>
                <div className="bg-white border border-primary-50 p-5 rounded-[1.5rem] rounded-tl-none flex items-center gap-3 shadow-sm">
                  <Loader2 className="w-4 h-4 animate-spin text-primary-600" />
                  <span className="text-xs font-black text-primary-600 uppercase tracking-widest italic">{t.analyzing}</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-6 border-t border-primary-50 bg-white relative z-10">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.describeSymptoms}
              className="flex-1 bg-primary-50/50 border border-primary-100 rounded-[1.5rem] px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium text-slate-800"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-primary-600 hover:bg-primary-700 disabled:bg-slate-200 text-white w-14 h-14 rounded-[1.5rem] flex items-center justify-center transition-all shadow-lg hover:shadow-primary-200"
            >
              <Send className="w-6 h-6" />
            </button>
          </form>
          <div className="mt-4 flex items-center gap-3 px-2 bg-accent-50 p-3 rounded-xl border border-accent-100">
            <Info className="w-4 h-4 text-accent-700 shrink-0" />
            <p className="text-[10px] text-accent-800 font-bold uppercase tracking-tight leading-normal">
              {t.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIVet;
