import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, CreditCard, DollarSign, FileText, ChevronRight, X, PieChart, Printer, Plus } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { cn } from '../../lib/utils';

export const FinanceModule = () => {
  const { patients, movePatient, billings, addBilling, updateBillingStatus } = useAppStore();
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(null);

  const billingPatients = patients.filter(p => p.stage === 'Billing');
  const selectedPatient = patients.find(p => p.id === selectedInvoiceId);

  const totalRevenue = billings
    .filter(b => b.status === 'Paid')
    .reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2 uppercase italic tracking-tighter">Keuangan & <span className="text-primary italic">Billing Terpadu</span></h1>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.2em]">Konsolidasi Biaya Medik, Klaim Asuransi & ERP Healthcare</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
           <button 
             onClick={() => alert("Tambah Invoice Manual Terintegrasi")}
             className="bg-primary text-white border border-primary/10 px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95 transition-all hover:bg-primary/90"
           >
              <Plus size={18} /> Invoice Baru
           </button>
           <div className="bg-white px-8 py-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                 <PieChart size={24} className="text-primary" />
              </div>
              <div className="text-right">
                 <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest italic">Revenue Today</p>
                 <p className="text-lg font-black text-slate-900 tracking-tighter uppercase italic">Rp {(totalRevenue / 1000000).toFixed(1)}M</p>
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 bg-white rounded-[4rem] border border-slate-200/60 shadow-sm overflow-hidden relative">
            <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
               <DollarSign size={180} />
            </div>
            <div className="p-10 border-b border-slate-50 flex justify-between items-center relative z-10 px-12">
               <h3 className="text-2xl font-black uppercase tracking-tighter flex items-center gap-4 text-slate-900 italic">
                 <DollarSign className="text-emerald-500 w-8 h-8" /> Invoice <span className="text-emerald-500 italic text-xl">Pending</span>
               </h3>
               <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic bg-amber-50 px-4 py-1.5 rounded-full border border-amber-100">{billingPatients.length} Menunggu Pelunasan</span>
            </div>
            
            <div className="divide-y divide-slate-50 relative z-10">
              {billingPatients.length > 0 ? billingPatients.map(p => {
                const estimatedBilling = (p.treatments?.length || 0) * 150000 + 50000;
                return (
                  <div 
                    key={p.id} 
                    onClick={() => setSelectedInvoiceId(p.id)}
                    className="p-10 hover:bg-slate-50 transition-all cursor-pointer flex items-center justify-between group px-12"
                  >
                     <div className="flex items-center gap-8">
                        <div className="w-16 h-16 rounded-[1.5rem] bg-white border border-slate-100 flex items-center justify-center text-slate-300 group-hover:text-primary transition-all duration-500 shadow-inner group-hover:rotate-12">
                           <FileText size={32} />
                        </div>
                        <div>
                           <p className="font-black text-xl text-slate-900 italic tracking-tighter uppercase">{p.name}</p>
                           <div className="flex items-center gap-3 mt-2">
                              <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest bg-slate-50 px-3 py-1 rounded-lg border border-slate-100 inline-block">{p.id}</p>
                              <p className="text-[10px] font-black text-primary uppercase tracking-widest italic">{p.registration?.path || 'UMUM'}</p>
                           </div>
                        </div>
                     </div>
                     <div className="flex items-center gap-10">
                        <div className="text-right hidden sm:block">
                           <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1 italic">Estimasi Tagihan</p>
                           <p className="text-2xl font-black text-slate-900 italic tracking-tighter">Rp {estimatedBilling.toLocaleString()}</p>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-slate-200 group-hover:bg-primary group-hover:text-white transition-all shadow-sm group-hover:translate-x-2 transition-transform duration-500">
                           <ChevronRight size={24} />
                        </div>
                     </div>
                  </div>
                );
              }) : (
                 <div className="text-center py-32 opacity-20">
                    <PieChart size={80} className="mx-auto mb-6 text-slate-300" />
                    <p className="font-black uppercase tracking-[0.3em] text-slate-400 italic">Semua tagihan terproses lunas</p>
                 </div>
               )}
            </div>
         </div>

         <div className="space-y-8">
            <div className="bg-slate-900 p-10 rounded-[4rem] text-white relative overflow-hidden group shadow-2xl">
               <h4 className="text-[10px] font-black uppercase text-primary tracking-[0.3em] mb-10 italic">Metode Pembayaran</h4>
               <div className="space-y-4">
                  {['QRIS AI / E-WALLET', 'VA BANK BCA/MANDIRI', 'KARTU KREDIT / DEBIT', 'TUNAI / CASH'].map(m => (
                    <div key={m} className="p-6 rounded-[2rem] bg-white/5 border border-white/10 flex items-center gap-4 hover:bg-white/10 transition-all cursor-pointer group/item">
                       <CreditCard size={20} className="text-slate-500 group-hover/item:text-primary transition-colors" />
                       <span className="text-[11px] font-black uppercase tracking-widest italic">{m}</span>
                    </div>
                  ))}
               </div>
               
               <div className="mt-10 p-6 rounded-[2rem] bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-4">
                  <ShieldCheck size={24} className="text-emerald-500" />
                  <p className="text-[9px] font-bold text-slate-400 leading-relaxed uppercase italic">Semua transaksi diamankan dengan enkripsi AES-256 Bit.</p>
               </div>
            </div>
            
            <div className="bg-white p-10 rounded-[3.5rem] border border-slate-200/60 shadow-sm">
               <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-10 italic flex items-center gap-3">
                  <ShieldCheck size={16} /> Bridging Asuransi Aktif
               </h4>
               <div className="space-y-6">
                  {[
                    { name: 'BPJS KESEHATAN', status: 'V-Claim' },
                    { name: 'PRUDENTIAL', status: 'Direct' },
                    { name: 'ALLIANZ', status: 'TPA' },
                    { name: 'MANDIRI INHEALTH', status: 'Direct' }
                  ].map(a => (
                    <div key={a.name} className="flex justify-between items-center px-2 group/ins overflow-hidden">
                       <span className="text-[11px] font-black text-slate-700 tracking-tighter uppercase italic group-hover/ins:translate-x-1 transition-transform">{a.name}</span>
                       <span className="text-[8px] font-black bg-emerald-50 text-emerald-500 px-3 py-1 rounded-full border border-emerald-100 uppercase tracking-widest group-hover/ins:bg-emerald-500 group-hover/ins:text-white transition-all">{a.status}</span>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </div>

      <AnimatePresence>
        {selectedInvoiceId && selectedPatient && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-slate-900/40 backdrop-blur-md">
             <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 40 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 40 }}
               className="bg-white p-12 rounded-[5rem] border border-white shadow-2xl w-full max-w-xl relative overflow-hidden"
             >
                <div className="flex justify-between items-center mb-12 border-b border-slate-50 pb-8">
                   <h3 className="text-4xl font-black uppercase tracking-tighter text-slate-900 italic">Finalisasi <span className="text-primary italic text-3xl">Billing Pasien</span></h3>
                   <button onClick={() => setSelectedInvoiceId(null)} className="p-4 bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500 rounded-full transition-all border border-slate-100 shadow-sm"><X size={28}/></button>
                </div>
                
                <div className="space-y-10">
                   <div className="p-10 rounded-[4rem] bg-slate-50 border border-slate-100 text-center relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-1 bg-primary/20" />
                      <p className="text-[10px] font-black uppercase text-slate-400 mb-8 tracking-[0.2em] italic">Opsi Pembayaran Digital</p>
                      <div className="flex justify-center gap-8">
                         <div className="w-24 h-24 rounded-[2rem] border-2 border-primary bg-primary/5 flex flex-col items-center justify-center text-primary cursor-pointer hover:bg-primary/10 transition-all group">
                            <CreditCard size={32} className="group-hover:scale-110 transition-transform" />
                            <span className="text-[8px] font-black mt-2 tracking-widest uppercase">Digital</span>
                         </div>
                         <div className="w-24 h-24 rounded-[2rem] border border-slate-200 bg-white flex flex-col items-center justify-center text-slate-300 cursor-pointer hover:border-primary hover:text-primary transition-all group">
                            <DollarSign size={32} className="group-hover:scale-110 transition-transform" />
                            <span className="text-[8px] font-black mt-2 tracking-widest uppercase text-slate-300 group-hover:text-primary">Cash</span>
                         </div>
                      </div>
                   </div>

                   <div className="space-y-5 px-4 italic">
                      <div className="flex justify-between text-sm">
                         <span className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Layanan Medis & Tindakan</span>
                         <span className="font-black text-slate-900 uppercase italic">Rp {(selectedPatient.treatments?.length || 0) * 150000}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                         <span className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Administrasi & ERP Hub</span>
                         <span className="font-black text-slate-900 uppercase italic">Rp 50.000</span>
                      </div>
                      <div className="pt-8 border-t border-slate-100 flex justify-between items-end">
                         <span className="text-xs font-black uppercase text-primary tracking-[0.4em] mb-2 underline decoration-4 underline-offset-8">Grand Total</span>
                         <span className="text-5xl font-black text-slate-900 tracking-tighter italic">Rp {((selectedPatient.treatments?.length || 0) * 150000 + 50000).toLocaleString()}</span>
                      </div>
                   </div>

                   <div className="space-y-4 pt-4">
                      <button 
                       onClick={() => {
                         const amount = (selectedPatient.treatments?.length || 0) * 150000 + 50000;
                         addBilling({
                            id: `INV-${Date.now()}`,
                            patientName: selectedPatient.name,
                            amount: amount,
                            date: new Date().toISOString(),
                            status: 'Paid',
                            method: 'QRIS'
                         });
                         movePatient(selectedPatient.id, 'Pulang', 'Home');
                         setSelectedInvoiceId(null);
                         alert("Pembayaran Berhasil! Pasien diizinkan pulang.");
                       }}
                       className="w-full bg-slate-900 text-white py-8 rounded-[2.5rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-slate-900/20 flex items-center justify-center gap-4 group hover:bg-primary transition-all active:scale-95 italic"
                      >
                         <ShieldCheck size={20} className="group-hover:animate-bounce" /> Konfirmasi Pelunasan & Checkout
                      </button>
                      <button className="w-full py-2 text-[10px] font-black uppercase text-slate-300 hover:text-slate-900 transition-all flex items-center justify-center gap-3 tracking-[0.2em] italic">
                         <Printer size={16} /> Cetak Kwitansi & SEP Pasien
                      </button>
                   </div>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
