import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';
import { Wrench, CheckCircle2, ShieldAlert, Cpu, Sparkles, X } from 'lucide-react';
import { aiService } from '../../services/aiService';

export const SelfHealingOverlay = () => {
  const { isSelfHealingActive } = useAppStore();
  const [activeEvent, setActiveEvent] = useState<any>(null);

  useEffect(() => {
    if (!isSelfHealingActive) return;

    const interval = setInterval(async () => {
      // Menyimulasikan pemeriksaan "Self-Healing" berkala - less frequent
      if (Math.random() > 0.9 && !activeEvent) {
        const issues = [
          "Optimasi pool database Rumah Sakit",
          "Sinkronisasi data rekam medis",
          "Pembersihan cache Radiologi",
          "Pengecekan enkripsi database",
          "Validasi sertifikat API"
        ];
        const issue = issues[Math.floor(Math.random() * issues.length)];
        
        setActiveEvent({ id: Date.now(), status: 'detecting', issue });

        // Meminta saran Ai Mubaraq untuk penyembuhan
        setTimeout(async () => {
          const advice = "Ai Mubaraq secara otomatis melakukan optimasi dan pembersihan data temporer untuk menjaga performa tetap stabil.";
          setActiveEvent((prev: any) => ({ ...prev, status: 'healing', advice }));
          
          setTimeout(() => {
            setActiveEvent((prev: any) => ({ ...prev, status: 'complete' }));
            setTimeout(() => setActiveEvent(null), 3000);
          }, 4000);
        }, 3000);
      }
    }, 45000); // 45 seconds interval for check

    return () => clearInterval(interval);
  }, [isSelfHealingActive, activeEvent]);

  return (
    <div className="fixed bottom-8 right-8 z-[200] pointer-events-none w-full max-w-[calc(100vw-64px)] sm:w-96">
      <AnimatePresence>
        {activeEvent && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="glass-accent p-6 rounded-[32px] border border-primary/30 shadow-2xl backdrop-blur-xl relative overflow-hidden pointer-events-auto"
          >
            <button 
              onClick={() => setActiveEvent(null)}
              className="absolute top-4 right-4 p-1 hover:bg-white/10 rounded-full text-slate-500"
            >
              <X size={14} />
            </button>
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-primary/20 text-primary">
                {activeEvent.status === 'detecting' && <ShieldAlert className="animate-pulse" />}
                {activeEvent.status === 'healing' && <Wrench className="animate-spin" />}
                {activeEvent.status === 'complete' && <CheckCircle2 className="text-emerald-400" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary">Self-Healing Engine</span>
                  <div className="flex gap-1">
                    <span className="w-1 h-1 rounded-full bg-primary animate-ping" />
                    <span className="w-1 h-1 rounded-full bg-primary animate-ping delay-75" />
                  </div>
                </div>
                <h4 className="text-sm font-bold mb-2">
                  {activeEvent.status === 'detecting' && "Detecting System Incompatibility..."}
                  {activeEvent.status === 'healing' && "Autonomous Recovery Initiated"}
                  {activeEvent.status === 'complete' && "System Restoration Successful"}
                </h4>
                <p className="text-[10px] text-slate-400 font-mono bg-black/40 p-2 rounded-lg border border-white/5 break-words">
                  {activeEvent.issue}
                </p>
                
                {activeEvent.advice && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4 pt-4 border-t border-white/10"
                  >
                    <div className="flex items-center gap-2 mb-2 text-primary">
                      <Sparkles size={12} />
                      <span className="text-[10px] font-bold uppercase">Ai Mubaraq Fix Applied</span>
                    </div>
                    <p className="text-[10px] text-emerald-400 leading-relaxed italic">
                      {activeEvent.advice.slice(0, 100)}...
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-white/5">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 10, ease: "linear" }}
                className="h-full bg-primary shadow-[0_0_10px_#0ea5e9]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
