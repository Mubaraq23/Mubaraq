import React from 'react';
import { motion } from 'framer-motion';
import { Ambulance, MapPin, Navigation, Phone, Siren, ChevronRight, Activity } from 'lucide-react';
import { cn } from '../../lib/utils';

const ambulances = [
  { id: 'AMB-01', location: 'Kuta Selatan', status: 'Emergency Call', speed: '85 km/h', eta: '4 min' },
  { id: 'AMB-02', location: 'Jimbaran Central', status: 'Returning', speed: '40 km/h', eta: '-' },
  { id: 'AMB-03', location: 'Hospital Base', status: 'Standby', speed: '0 km/h', eta: '-' },
  { id: 'AMB-04', location: 'Mubaraq Center', status: 'On Route', speed: '65 km/h', eta: '8 min' },
];

export const AmbulanceModule = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-6xl md:text-7xl font-black tracking-tighter text-slate-950 mb-3 uppercase italic leading-[0.8]">
            Manajemen <span className="text-primary italic">Ambulans</span><span className="text-rose-600 italic">.</span>
          </h1>
          <p className="text-slate-600 font-black text-xs uppercase tracking-[0.4em] italic ml-2 opacity-80">Monitoring Armada & Tracking GPS Pasien Penjemputan</p>
        </div>
        <div className="flex gap-4">
           <button className="bg-white border border-slate-200 px-8 py-4 rounded-2xl flex items-center justify-center gap-3 active:scale-95 transition-all text-xs font-black uppercase tracking-widest w-full sm:w-auto text-slate-700 hover:bg-slate-50 shadow-sm">
              <Ambulance size={18} className="text-primary" /> Tambah Armada
           </button>
           <button className="bg-rose-600 text-white px-8 py-4 rounded-2xl flex items-center gap-3 shadow-xl shadow-rose-200 group active:scale-95 transition-all">
              <Siren className="animate-pulse" size={18} />
              <span className="font-black text-xs uppercase tracking-widest">Dispatch Emergency</span>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Real-time Map Simulation */}
        <div className="lg:col-span-2 bg-white rounded-[3rem] border border-slate-200/60 relative overflow-hidden h-[600px] shadow-sm">
           <div className="absolute inset-0 bg-slate-50">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#2563eb 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }} />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_white_100%)] opacity-40" />
              {ambulances.map((amb, i) => (
                <motion.div
                  key={amb.id}
                  animate={{ 
                    x: [Math.random() * 200, Math.random() * 400, Math.random() * 100], 
                    y: [Math.random() * 100, Math.random() * 300, Math.random() * 50] 
                  }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute"
                >
                  <div className="flex flex-col items-center">
                    <div className={cn("p-3 rounded-2xl shadow-lg border border-white", amb.status === 'Emergency Call' ? 'bg-rose-600' : 'bg-primary')}>
                      <Ambulance size={20} className="text-white" />
                    </div>
                    <span className="text-[9px] font-black mt-2 bg-white px-3 py-1 rounded-full uppercase text-slate-700 shadow-sm border border-slate-100">{amb.id}</span>
                  </div>
                </motion.div>
              ))}
           </div>
           
           <div className="absolute top-8 left-8 bg-white/80 backdrop-blur-md p-8 rounded-[2rem] border border-slate-200/60 shadow-xl">
              <h4 className="text-[10px] font-black mb-6 uppercase tracking-widest text-primary">Live Dispatch Status</h4>
              <div className="space-y-4">
                 <div className="flex items-center gap-4 group">
                    <div className="w-3 h-3 rounded-full bg-rose-600 animate-pulse ring-4 ring-rose-100" />
                    <span className="text-[11px] font-black text-slate-800 uppercase tracking-tight">Emergency Call (2)</span>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full bg-primary ring-4 ring-blue-100" />
                    <span className="text-[11px] font-black text-slate-800 uppercase tracking-tight">On Route (1)</span>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
                    <span className="text-[11px] font-black text-slate-800 uppercase tracking-tight">Standby (1)</span>
                 </div>
              </div>
           </div>
        </div>

        <div className="space-y-6">
          <div className="flex justify-between items-center px-4">
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">Inventory Armada</h3>
            <button className="text-[10px] font-black text-primary uppercase bg-primary/5 px-4 py-1.5 rounded-full hover:bg-primary hover:text-white transition-all">Kelola Unit</button>
          </div>
          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            {ambulances.map((amb) => (
              <motion.div 
                key={amb.id}
                whileHover={{ y: -5 }}
                className="bg-white p-7 rounded-[2.5rem] border border-slate-200/60 group cursor-pointer transition-all hover:shadow-xl shadow-sm"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner">
                      <Ambulance size={28} />
                    </div>
                    <div>
                      <h4 className="font-black text-lg text-slate-900 tracking-tighter">{amb.id}</h4>
                      <p className="text-[10px] text-slate-400 flex items-center gap-1 font-black uppercase tracking-widest mt-0.5"><MapPin size={10} /> {amb.location}</p>
                    </div>
                  </div>
                  <span className={cn(
                    "px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border",
                    amb.status === 'Emergency Call' ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-slate-50 text-slate-500 border-slate-100'
                  )}>{amb.status}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 border-t border-slate-50 pt-6">
                  <div className="flex flex-col">
                     <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1">Velocity</span>
                     <span className="text-sm font-black text-slate-900">{amb.speed}</span>
                  </div>
                  <div className="flex flex-col items-end">
                     <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1">ETA Hospital</span>
                     <span className="text-sm font-black text-primary">{amb.eta}</span>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                       <Navigation size={14} />
                    </div>
                    <span className="text-[11px] font-black text-slate-600 uppercase tracking-tighter">Driver: Sastro</span>
                  </div>
                  <button className="p-3 bg-slate-50 text-slate-400 rounded-[1rem] group-hover:bg-primary group-hover:text-white transition-all">
                    <Phone size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Dispatch Records Section */}
      <div className="bg-white p-10 rounded-[3.5rem] border border-slate-200/60 shadow-sm">
        <div className="flex items-center justify-between mb-10">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600">
                 <Activity size={24} />
              </div>
              <div>
                 <h3 className="text-xl font-black uppercase tracking-tight text-slate-900 italic">Log Dispatch <span className="text-rose-600 italic">Terakhir</span></h3>
                 <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">4 Penjemputan aktif dalam 1 jam terakhir</p>
              </div>
           </div>
           <button className="px-8 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-100 transition-all">Lihat Seluruh Log</button>
        </div>
        
        <div className="space-y-4">
           {[
             { title: 'Pasien Serangan Jantung - JL. Sunset Road', detail: 'AMB-01 • Dispatcher: Sarah • 14:32 WIB', status: 'On-Site', color: 'text-amber-600', bg: 'bg-amber-50' },
             { title: 'Kecelakaan Lalu Lintas - Bypass Ngurah Rai', detail: 'AMB-04 • Dispatcher: Deni • 15:10 WIB', status: 'In Transit', color: 'text-rose-600', bg: 'bg-rose-50' }
           ].map((log, i) => (
              <div key={i} className="bg-slate-50/50 p-7 rounded-[2rem] border border-slate-100 flex items-center justify-between group hover:bg-white hover:shadow-xl transition-all duration-500">
                 <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-slate-400 group-hover:text-rose-600 transition-colors shadow-sm">
                       <Siren size={28} className={cn(log.status === 'In Transit' && 'animate-pulse')} />
                    </div>
                    <div>
                       <h5 className="font-black text-slate-900 uppercase tracking-tight text-sm">{log.title}</h5>
                       <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{log.detail}</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-10">
                    <div className="hidden md:flex flex-col items-end">
                       <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1">Status Dispatch</p>
                       <p className={cn("text-xs font-black uppercase tracking-widest", log.color)}>{log.status}</p>
                    </div>
                    <button className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-primary transition-all shadow-sm">
                       <ChevronRight size={20} />
                    </button>
                 </div>
              </div>
           ))}
        </div>
      </div>
    </div>
  );
};
