import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, Sparkles, AlertCircle, Loader2, ShieldCheck } from 'lucide-react';
import { aiService } from '../../services/aiService';
import { cn } from '../../lib/utils';

export const AAssistant = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const response = await aiService.getClinicalAnalysis(input);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3 space-y-6">
        <div className="bg-white p-8 rounded-[3.5rem] border border-slate-200 h-[650px] flex flex-col relative overflow-hidden shadow-sm">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-primary animate-pulse" />
          
          <div className="flex items-center gap-6 mb-10 px-4">
            <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 border border-slate-100 flex items-center justify-center text-primary shadow-inner">
              <Bot size={36} className="animate-pulse" />
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tighter text-slate-900 uppercase italic">Asisten Klinis <span className="text-primary italic">Ai Mubaraq</span></h2>
              <div className="flex items-center gap-3 mt-1.5">
                <div className="flex items-center gap-1.5 bg-blue-50 text-primary px-3 py-1 rounded-full border border-blue-100">
                  <Sparkles size={10} />
                  <span className="font-black text-[9px] uppercase tracking-widest">Gen-Mubaraq L7</span>
                </div>
                <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full border border-emerald-100">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="font-black text-[9px] uppercase tracking-widest">Sistem Online</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-8 pr-4 custom-scrollbar mb-8 px-4">
            <AnimatePresence initial={false}>
              {messages.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center px-12"
                >
                  <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center text-slate-200 mb-8 shadow-inner border border-slate-100/50">
                    <Bot size={56} />
                  </div>
                  <p className="text-xs font-black uppercase text-slate-400 tracking-[0.2em] max-w-sm leading-loose">
                    Masukkan gejala klinis, hasil laboratorium, atau diagnosis awal untuk analisis berbasis AI terlatih.
                  </p>
                </motion.div>
              )}
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={cn(
                    "max-w-[85%] p-7 rounded-[2rem] shadow-sm",
                    msg.role === 'user' 
                      ? "ml-auto bg-slate-900 text-slate-200 border border-slate-800" 
                      : "mr-auto bg-slate-50 border border-slate-200/60 text-slate-700"
                  )}
                >
                  <div className={cn(
                    "text-[10px] font-black uppercase tracking-widest mb-3",
                    msg.role === 'user' ? "text-slate-500" : "text-primary"
                  )}>
                    {msg.role === 'user' ? 'Kueri Dokter' : 'Analisis AI'}
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-sm font-bold leading-relaxed">{msg.content}</pre>
                </motion.div>
              ))}
              {loading && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-4 text-primary text-[10px] font-black uppercase tracking-widest px-4"
                >
                  <div className="flex gap-1.5">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                  <span>Menganalisis Protokol Klinis...</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex gap-4 p-4 bg-slate-50 rounded-[2.5rem] border border-slate-200/60 shadow-inner group-focus-within:bg-white group-focus-within:shadow-xl transition-all duration-500">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Contoh: Laki-laki 54th, nyeri dada, troponin meningkat, ST elevasi pada Lead II..."
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-bold outline-none px-6 text-slate-700 placeholder:text-slate-300 placeholder:font-black placeholder:uppercase placeholder:text-[10px]"
            />
            <button 
              onClick={handleSend}
              className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-xl shadow-primary/30 hover:scale-110 active:scale-95 transition-all group"
            >
              <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white p-10 rounded-[3rem] border border-slate-200/60 shadow-sm">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8 italic">Pustaka A Pengetahuan</h3>
          <div className="space-y-3">
            {['HL7 FHIR v4.0.1', 'ICD-10-CM 2024', 'SATUSEHAT API v2', 'WHO Clinical Protocols'].map(lib => (
              <div key={lib} className="flex items-center gap-4 text-[10px] font-black uppercase tracking-tight bg-slate-50 p-4 rounded-2xl border border-slate-100 hover:border-primary/40 hover:bg-white hover:shadow-lg transition-all duration-500 cursor-pointer group text-slate-600">
                <ShieldCheck className="text-slate-300 group-hover:text-primary transition-colors" size={16} />
                <span>{lib}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-10 rounded-[3rem] border border-slate-200/60 relative overflow-hidden shadow-sm group hover:shadow-xl transition-all duration-500">
           <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Bot size={120} />
           </div>
           <div className="flex items-center gap-3 mb-8 relative z-10">
              <AlertCircle size={20} className="text-rose-500" />
              <h3 className="text-lg font-black uppercase tracking-tighter italic text-slate-900">Health <span className="text-primary italic">Audits</span></h3>
           </div>
           <div className="space-y-6 relative z-10">
              <div className="space-y-4">
                 {[
                   { time: '06:32', msg: 'Terdeteksi potensi interaksi obat' },
                   { time: '05:12', msg: 'Anomali detak jantung ICU-04' },
                   { time: '04:45', msg: 'Optimasi proses bedah darurat' }
                 ].map((log, i) => (
                   <div key={i} className="flex gap-4 group/item">
                      <span className="text-[9px] font-black font-mono text-primary bg-primary/5 px-2 py-1 rounded h-fit">{log.time}</span>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed group-hover/item:text-slate-900 transition-colors">{log.msg}</p>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
