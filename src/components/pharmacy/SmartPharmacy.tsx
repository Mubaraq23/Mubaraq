import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Package, ShieldAlert, BarChart3, Search, Filter, ArrowUpRight, Plus, X } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { cn } from '../../lib/utils';

const initialInventory = [
  { id: 'RX-9942', name: 'Amoxicillin 500mg', stock: 1240, expiry: '2025-12-10', method: 'FEFO', status: 'Safe' },
  { id: 'RX-1205', name: 'Paracetamol Infusion', stock: 42, expiry: '2024-06-15', method: 'FEFO', status: 'Low Stock' },
  { id: 'RX-8831', name: 'Insulin Glargine', stock: 85, expiry: '2024-08-20', method: 'FIFO', status: 'Safe' },
  { id: 'RX-4412', name: 'Epinephrine Injection', stock: 12, expiry: '2024-05-20', method: 'FEFO', status: 'Expiring Soon' },
];

export const SmartPharmacy = () => {
  const [inventory, setInventory] = useState(initialInventory);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', stock: '', expiry: '', method: 'FEFO' });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem = {
      id: `RX-${Math.floor(1000 + Math.random() * 9000)}`,
      name: formData.name,
      stock: parseInt(formData.stock),
      expiry: formData.expiry,
      method: formData.method,
      status: 'Safe'
    };
    setInventory([newItem, ...inventory]);
    setIsModalOpen(false);
    setFormData({ name: '', stock: '', expiry: '', method: 'FEFO' });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-glow mb-2">FARMASI PINTAR OTONOM</h1>
          <p className="text-slate-400 font-medium">Manajemen Inventaris Berbasis Metode FEFO/FIFO & Pelacakan Barcode</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-primary px-6 py-3 rounded-2xl flex items-center gap-2 hover:shadow-[0_0_20px_#0ea5e960] transition-all group"
          >
            <Plus size={20} className="group-hover:rotate-90 transition-transform" />
            <span className="font-black text-sm tracking-widest uppercase">Tambah Stok Obat</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass p-10 rounded-[3rem] border border-white/10 w-full max-w-xl"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-black">ENTRI DATA OBAT BARU</h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white/5 rounded-full"><X /></button>
              </div>
              <form onSubmit={handleAdd} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Nama Obat / Sediaan</label>
                  <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full glass-accent p-4 rounded-2xl border-none outline-none focus:ring-1 ring-primary" placeholder="Contoh: Cetirizine 10mg" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Jumlah Stok</label>
                    <input required type="number" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} className="w-full glass-accent p-4 rounded-2xl border-none outline-none focus:ring-1 ring-primary" placeholder="0" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Kadaluwarsa</label>
                    <input required type="date" value={formData.expiry} onChange={e => setFormData({...formData, expiry: e.target.value})} className="w-full glass-accent p-4 rounded-2xl border-none outline-none focus:ring-1 ring-primary" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Metode Distribusi</label>
                  <div className="flex gap-4">
                    {['FEFO', 'FIFO'].map(m => (
                      <button key={m} type="button" onClick={() => setFormData({...formData, method: m})} className={cn("flex-1 p-4 rounded-2xl border transition-all text-sm font-bold", formData.method === m ? "bg-primary border-primary" : "glass-accent border-white/5")}>{m}</button>
                    ))}
                  </div>
                </div>
                <button type="submit" className="w-full bg-primary py-5 rounded-2xl font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all">Simpan Dalam Blockchain SIMRS</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {[
          { label: 'Stok Menipis', value: '14', icon: ShieldAlert, color: 'text-amber-500' },
          { label: 'Kadaluwarsa (30 Hari)', value: '8', icon: BarChart3, color: 'text-red-500' },
          { label: 'Permintaan Aktif', value: '124', icon: ArrowUpRight, color: 'text-emerald-500' },
          { label: 'Audit Otonom', value: 'Selesai', icon: Database, color: 'text-primary' },
        ].map((stat, i) => (
          <div key={i} className="glass p-6 rounded-3xl border border-white/10 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">{stat.label}</p>
              <h4 className="text-2xl font-black">{stat.value}</h4>
            </div>
            <stat.icon className={stat.color} size={24} />
          </div>
        ))}
      </div>

      <div className="glass rounded-[40px] border border-white/10 overflow-hidden shadow-2xl">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow className="hover:bg-transparent border-white/10">
              <TableHead className="py-6 px-8 text-primary font-black uppercase tracking-widest text-[10px]">Kode SKU</TableHead>
              <TableHead className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Nama Obat / Sediaan</TableHead>
              <TableHead className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Stok Tersedia</TableHead>
              <TableHead className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Tanggal Kadaluwarsa</TableHead>
              <TableHead className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Metode Keluar</TableHead>
              <TableHead className="text-right px-8 text-slate-400 font-bold uppercase tracking-widest text-[10px]">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventory.map((item, idx) => (
              <TableRow key={item.id} className="hover:bg-white/5 border-white/5 transition-colors group cursor-pointer">
                <TableCell className="py-6 px-8 font-mono text-primary font-bold">{item.id}</TableCell>
                <TableCell className="font-bold">{item.name}</TableCell>
                <TableCell className="font-mono">{item.stock}</TableCell>
                <TableCell className="text-sm text-slate-400">{item.expiry}</TableCell>
                <TableCell>
                   <span className="px-3 py-1 rounded-lg bg-white/5 text-[10px] font-bold border border-white/10">
                     {item.method}
                   </span>
                </TableCell>
                <TableCell className="text-right px-8">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border",
                    item.status === 'Expiring Soon' ? "bg-red-500/10 text-red-500 border-red-500/20" :
                    item.status === 'Low Stock' ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
                    "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                  )}>
                    {item.status}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
