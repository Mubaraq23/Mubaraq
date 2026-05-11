import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, ClipboardCheck, Package, History, Search, FileText, ChevronRight, X, AlertCircle, Plus, ShieldCheck } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { cn } from '../../lib/utils';

export const PharmacyModule = () => {
  const { patients, movePatient, inventory, updateInventoryStock, addInventoryItem, deleteInventoryItem } = useAppStore();
  const [selectedPrescription, setSelectedPrescription] = useState<string | null>(null);
  const [isManualEntryOpen, setIsManualEntryOpen] = useState(false);
  const [manualPrescription, setManualPrescription] = useState({ patientName: '', medicine: '', qty: 1 });

  const pharmacyPatients = patients.filter(p => p.stage === 'Farmasi');

  const [isStockModalOpen, setIsStockModalOpen] = useState(false);
  const [newStock, setNewStock] = useState({ name: '', stock: 0, unit: 'Tab' });

  const lowStockCount = inventory.filter(i => i.status === 'Low' || i.status === 'Out').length;

  const handleAddStock = (e: React.FormEvent) => {
    e.preventDefault();
    const existing = inventory.find(i => (i.name || '').toLowerCase() === (newStock.name || '').toLowerCase());
    if (existing) {
      updateInventoryStock(newStock.name, -newStock.stock); // Negative reduction = addition
    } else {
      addInventoryItem({
        id: `INV-${Date.now()}`,
        ...newStock,
        price: 1000,
        status: 'Safe'
      });
    }
    setIsStockModalOpen(false);
    setNewStock({ name: '', stock: 0, unit: 'Tab' });
  };

  const handleManualPrescription = (e: React.FormEvent) => {
    e.preventDefault();
    const item = inventory.find(i => (i.name || '').toLowerCase().includes((manualPrescription.medicine || '').toLowerCase()));
    
    if (!item) {
      alert("OBAT TIDAK DITEMUKAN: Silakan tambahkan item ke inventaris terlebih dahulu.");
      return;
    }

    if (item.stock < manualPrescription.qty) {
      const needed = manualPrescription.qty - item.stock;
      alert(`STOK KRITIS: Hanya tersedia ${item.stock} ${item.unit}. Kekurangan ${needed} unit. Disarankan untuk RE-ORDER segera.`);
      return;
    }

    // Update stock in store
    updateInventoryStock(item.name, manualPrescription.qty);

    alert(`Resep untuk ${manualPrescription.patientName} berhasil diproses. Mengurangi ${manualPrescription.qty} ${item.unit} dari stok.`);
    setIsManualEntryOpen(false);
    setManualPrescription({ patientName: '', medicine: '', qty: 1 });
  };

  const processPrescription = (patientId: string) => {
    // In a real app we'd get the actual prescribed drugs from the patient's record
    // For this prototype, we'll simulate picking generic Paracetamol if available
    const paracetamol = inventory.find(i => i.name.toLowerCase().includes('paracetamol'));
    
    if (paracetamol && paracetamol.stock < 10) {
      alert(`STOK OBAT (Paracetamol) MENIPIS/HABIS! Hubungi bagian logistik untuk pemesanan ulang.`);
      return;
    }

    const medicineGiven = paracetamol && paracetamol.stock >= 10 ? '10 unit Paracetamol' : 'Obat Racikan Farmasi';
    
    if (paracetamol && paracetamol.stock >= 10) {
      updateInventoryStock(paracetamol.name, 10);
    }
    
    // Add treatment to patient history
    const { addTreatment } = useAppStore.getState();
    addTreatment(patientId, {
      id: `PHARM-${Date.now()}`,
      name: `Pemberian Obat: ${medicineGiven}`,
      category: 'Farmasi',
      date: new Date().toLocaleString(),
      provider: 'Apoteker Mubaraq',
      notes: 'Obat telah disiapkan dan diverifikasi oleh sistem.'
    });

    movePatient(patientId, 'Billing', 'Kasir');
    setSelectedPrescription(null);
    alert(`Berhasil! ${medicineGiven} diproses dan stok diperbarui.`);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2 uppercase italic tracking-tighter">Instalasi <span className="text-primary italic">Farmasi Pintar</span></h1>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.2em]">Validasi Resep Elektronik & Manajemen Stok Otomatis</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
           <button 
             onClick={() => window.location.reload()}
             className="bg-white border border-slate-200 px-8 py-4 rounded-2xl flex items-center justify-center gap-3 active:scale-95 transition-all text-xs font-black uppercase tracking-widest w-full sm:w-auto text-slate-600 hover:bg-slate-50 shadow-sm"
           >
              <Database size={16} className="text-primary" /> Refresh System
           </button>
           <button 
             onClick={() => setIsStockModalOpen(true)}
             className="bg-white border border-slate-200 px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-sm flex items-center justify-center gap-3 active:scale-95 transition-all text-slate-600 hover:bg-slate-50"
           >
              <Plus size={18} className="text-primary" /> Tambah Stok Obat
           </button>
           <button 
             onClick={() => setIsManualEntryOpen(true)}
             className="bg-primary text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95 transition-all hover:shadow-glow"
           >
              <Plus size={18} /> Input Resep Manual
           </button>
           <div className="bg-amber-50 border border-amber-100 px-8 py-4 rounded-2xl flex items-center gap-4 shadow-sm group">
              <Package size={22} className="text-amber-500 group-hover:rotate-12 transition-transform" />
              <div>
                 <p className="text-[9px] font-black uppercase text-amber-600 tracking-widest mb-0.5 italic">Stok Kritis</p>
                 <p className="text-xs font-black text-slate-900 uppercase tracking-tighter">{lowStockCount} Item Rendah</p>
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Prescription Queue */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[4rem] border border-slate-200/60 shadow-sm">
          <div className="flex items-center justify-between mb-12 px-2">
             <h3 className="text-2xl font-black uppercase tracking-tighter flex items-center gap-4 text-slate-900 italic">
               <ClipboardCheck className="text-primary w-8 h-8" /> Antrean <span className="text-primary italic">E-Resep</span>
             </h3>
             <span className="text-[10px] font-black px-6 py-2.5 bg-blue-50 text-primary rounded-full border border-blue-100 uppercase tracking-widest">{pharmacyPatients.length} Antrean</span>
          </div>
          
          <div className="space-y-6">
            {pharmacyPatients.length > 0 ? pharmacyPatients.map((p, idx) => (
              <motion.div 
                key={p.id} 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setSelectedPrescription(p.id)}
                className="p-8 rounded-[3.5rem] bg-slate-50 border border-slate-200 flex items-center justify-between group hover:bg-white hover:border-primary hover:shadow-2xl transition-all duration-500 cursor-pointer shadow-sm"
              >
                <div className="flex items-center gap-8">
                  <div className="w-16 h-16 rounded-[1.8rem] bg-white flex items-center justify-center text-slate-500 group-hover:text-primary transition-colors border border-slate-200 shadow-inner group-hover:rotate-12 transition-all duration-500">
                    <FileText size={32} />
                  </div>
                  <div>
                    <h4 className="font-black text-2xl text-slate-950 italic tracking-tighter uppercase">{p.name}</h4>
                    <div className="flex items-center gap-3 mt-3">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] bg-white px-4 py-1.5 rounded-full border border-slate-200">{p.id}</span>
                      <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100 italic">{p.doc}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-10">
                   <div className="text-right hidden sm:block">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 italic">Queue Entry</p>
                      <p className="text-base font-black text-slate-950 tracking-tighter">09:45 WIB</p>
                   </div>
                   <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all shadow-md border border-slate-200 group-hover:translate-x-2 transition-all duration-500">
                      <ChevronRight size={28} />
                   </div>
                </div>
              </motion.div>
            )) : (
              <div className="text-center py-32 bg-slate-50/50 rounded-[3rem] border border-slate-100 border-dashed">
                <Database size={80} className="mx-auto mb-6 text-slate-100" />
                <p className="font-black uppercase tracking-[0.3em] text-slate-300 italic">Tidak ada antrean resep aktif</p>
              </div>
            )}
          </div>
        </div>

        {/* Inventory Monitor */}
        <div className="bg-white p-10 rounded-[4rem] border border-slate-200/60 shadow-sm relative overflow-hidden group hover:shadow-xl transition-all duration-500">
           <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Package size={120} />
           </div>
           <div className="flex items-center justify-between mb-12 relative z-10 px-2">
              <h3 className="text-xl font-black mb-0 uppercase tracking-tighter flex items-center gap-3 italic text-slate-900">
                <Package className="text-emerald-500" /> Cek Stok <span className="text-emerald-500 italic">A-Sync</span>
              </h3>
           </div>
           <div className="space-y-10 relative z-10">
              {inventory.map((item, idx) => (
                <motion.div 
                  key={item.id} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className="flex flex-col gap-4 group/item"
                >
                   <div className="flex justify-between items-end px-2">
                      <div>
                        <p className="font-black text-base tracking-tight text-slate-950 uppercase italic tracking-tighter">{item.name}</p>
                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mt-1 italic">{item.id}</p>
                      </div>
                      <p className="text-xs font-black uppercase text-primary tracking-widest italic">{item.stock} {item.unit}</p>
                   </div>
                   <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((item.stock / 1500) * 100, 100)}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={cn("h-full rounded-full shadow-sm", 
                          item.status === 'Out' ? 'bg-rose-500 shadow-rose-200' : 
                          item.status === 'Low' ? 'bg-amber-400 shadow-amber-200' : 
                          'bg-primary shadow-blue-200'
                        )} 
                      />
                   </div>
                </motion.div>
              ))}
              <button className="w-full mt-10 bg-slate-950 text-white py-7 rounded-[2rem] font-black uppercase text-[11px] tracking-[0.2em] shadow-2xl shadow-slate-300 hover:bg-primary transition-all duration-500 group-hover:scale-[1.02] active:scale-95 italic">
                Manajemen Logistik Farmasi
              </button>
           </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedPrescription && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-slate-900/40 backdrop-blur-md">
             <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 40 }}
                className="bg-white p-12 rounded-[5rem] border border-white shadow-2xl w-full max-w-3xl max-h-[85vh] overflow-y-auto relative"
             >
                <button onClick={() => setSelectedPrescription(null)} className="absolute top-8 right-8 p-4 bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500 rounded-full transition-all border border-slate-100"><X size={28}/></button>

                <div className="flex items-center gap-6 mb-12 border-b border-slate-50 pb-10">
                    <div className="w-20 h-20 rounded-[2.5rem] bg-blue-50 border border-blue-100 flex items-center justify-center text-primary shadow-inner">
                        <ClipboardCheck size={40} />
                    </div>
                    <div>
                        <h2 className="text-4xl font-black uppercase tracking-tighter text-slate-900 italic">Validasi <span className="text-primary italic text-3xl">E-Resep</span></h2>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-2">Verifikasi Keamanan Obat & Interaksi Farmasi</p>
                    </div>
                </div>

                <div className="space-y-10">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-slate-50 p-8 rounded-[3rem] border border-slate-100 group hover:bg-white hover:shadow-xl transition-all duration-500">
                         <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3 italic">Item Obat 01</p>
                         <p className="font-black text-xl uppercase tracking-tighter text-slate-900 italic">Amoxicillin 500mg</p>
                         <p className="text-[11px] text-primary font-black uppercase mt-3 bg-white px-4 py-1.5 rounded-full border border-blue-100 inline-block">3x1 Sesudah Makan • 10 Tab</p>
                      </div>
                      <div className="bg-slate-50 p-8 rounded-[3rem] border border-slate-100 group hover:bg-white hover:shadow-xl transition-all duration-500">
                         <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3 italic">Item Obat 02</p>
                         <p className="font-black text-xl uppercase tracking-tighter text-slate-900 italic">Paracetamol 500mg</p>
                         <p className="text-[11px] text-emerald-600 font-black uppercase mt-3 bg-white px-4 py-1.5 rounded-full border border-emerald-100 inline-block">3x1 Bila Demam • 10 Tab</p>
                      </div>
                   </div>

                   <div className="p-8 rounded-[3rem] bg-emerald-50 border border-emerald-100 flex items-center gap-6 group hover:shadow-lg transition-all duration-500">
                      <div className="w-16 h-16 rounded-[1.5rem] bg-white border border-emerald-200 flex items-center justify-center text-emerald-500 shrink-0 shadow-sm animate-pulse">
                         <ShieldCheck size={32} />
                      </div>
                      <div>
                         <p className="font-black uppercase text-[10px] text-emerald-600 tracking-[0.3em] mb-1 italic">Hasil Screening Ai Mubaraq</p>
                         <p className="text-sm font-bold text-slate-500 uppercase tracking-tight leading-relaxed">Sistem tidak menemukan kontraindikasi klinis. Resep aman untuk segera disiapkan sesuai protokol.</p>
                      </div>
                   </div>

                   <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <button 
                        onClick={() => processPrescription(selectedPrescription)}
                        className="flex-[2] bg-primary text-white py-8 rounded-[2.5rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-primary/30 hover:shadow-glow hover:-translate-y-1 active:scale-95 transition-all italic"
                      >
                         Siapkan & Selesaikan Antrean
                      </button>
                      <button className="flex-1 bg-white border border-slate-200 py-8 rounded-[2.5rem] text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-all shadow-sm">
                         Cetak Label Etiket
                      </button>
                   </div>
                </div>
             </motion.div>
          </div>
        )}

        {isManualEntryOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-slate-900/40 backdrop-blur-md">
             <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white p-16 rounded-[5rem] border border-white shadow-2xl max-w-xl w-full relative"
             >
                <button 
                  onClick={() => setIsManualEntryOpen(false)}
                  className="absolute top-10 right-10 w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center hover:bg-rose-50 hover:text-rose-500 transition-all border border-slate-100 text-slate-400"
                >
                  <X size={24} />
                </button>

                <h2 className="text-4xl font-black uppercase mb-12 italic tracking-tighter text-slate-900 border-b border-slate-50 pb-8">Input Resep <span className="text-primary italic uppercase">Manual</span></h2>
                
                <form onSubmit={handleManualPrescription} className="space-y-8 italic">
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest">Nama Pasien / Scan MR</label>
                      <input 
                        required
                        value={manualPrescription.patientName}
                        onChange={e => setManualPrescription({...manualPrescription, patientName: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-700 uppercase text-sm tracking-widest"
                        placeholder="Nama pasien..."
                      />
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest">Cari Obat (Master Data)</label>
                      <input 
                        required
                        value={manualPrescription.medicine}
                        onChange={e => setManualPrescription({...manualPrescription, medicine: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-700 uppercase text-sm tracking-widest"
                        placeholder="Cari obat..."
                      />
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest">Kuantitas / Jumlah</label>
                      <input 
                        type="number"
                        required
                        min="1"
                        value={manualPrescription.qty}
                        onChange={e => setManualPrescription({...manualPrescription, qty: parseInt(e.target.value)})}
                        className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-700 uppercase text-sm tracking-widest"
                      />
                   </div>

                   <button className="w-full bg-slate-900 text-white py-7 rounded-[2.5rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-slate-900/20 mt-8 hover:bg-primary transition-all active:scale-95 italic">
                      Validasi Stok & Simpan Resep
                   </button>
                </form>
             </motion.div>
          </div>
        )}

        {isStockModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-slate-900/40 backdrop-blur-md">
             <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white p-16 rounded-[5rem] border border-white shadow-2xl max-w-xl w-full relative"
             >
                <button 
                  onClick={() => setIsStockModalOpen(false)}
                  className="absolute top-10 right-10 w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center hover:bg-rose-50 hover:text-rose-500 transition-all border border-slate-100 text-slate-400"
                >
                  <X size={24} />
                </button>

                <h2 className="text-4xl font-black uppercase mb-12 italic tracking-tighter text-slate-900 border-b border-slate-50 pb-8">Update Stok <span className="text-emerald-500 italic uppercase">Inventaris</span></h2>
                
                <form onSubmit={handleAddStock} className="space-y-8 italic">
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest">Nama Obat / Deskripsi Item</label>
                      <input 
                        required
                        value={newStock.name}
                        onChange={e => setNewStock({...newStock, name: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-700 uppercase text-sm tracking-widest"
                        placeholder="Mis: Paracetamol 500mg"
                      />
                   </div>
                   <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest">Jumlah Tambahan</label>
                          <input 
                            type="number"
                            required
                            min="1"
                            value={newStock.stock}
                            onChange={e => setNewStock({...newStock, stock: parseInt(e.target.value)})}
                            className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-700 uppercase text-sm tracking-widest"
                          />
                      </div>
                      <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase text-slate-400 ml-6 tracking-widest">Satuan Unit</label>
                          <select 
                            value={newStock.unit}
                            onChange={e => setNewStock({...newStock, unit: e.target.value})}
                            className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 outline-none focus:ring-2 ring-primary/20 focus:bg-white transition-all font-black text-slate-900 uppercase text-xs tracking-widest h-[62px]"
                          >
                            <option>Tab</option>
                            <option>Vial</option>
                            <option>Ampul</option>
                            <option>Bottle</option>
                            <option>Box</option>
                          </select>
                      </div>
                   </div>

                   <button className="w-full bg-emerald-600 text-white py-7 rounded-[2.5rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-emerald-900/20 mt-8 hover:bg-emerald-500 transition-all active:scale-95 italic">
                      Perbarui Inventaris Apotek
                   </button>
                </form>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
