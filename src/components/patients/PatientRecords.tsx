import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Plus, FileText, UserCircle, Calendar, ClipboardCheck, X, ChevronRight, LayoutGrid, Clock, Users, Activity } from 'lucide-react';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { useAppStore, type Patient } from '../../store/useAppStore';
import { cn } from '../../lib/utils';

export const PatientRecords = () => {
  const { 
    patients, addPatient, updatePatient, deletePatient, 
    polys, addPoly, updatePoly, deletePoly, 
    queues, addToQueue, updateQueueStatus, 
    doctors, addDoctor, updateDoctor, deleteDoctor,
    addTreatment, movePatient, updateVitals 
  } = useAppStore();
  const [activeTab, setActiveTab] = useState<'records' | 'polys' | 'queues' | 'doctors'>('records');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isPolyModalOpen, setIsPolyModalOpen] = useState(false);
  const [isPolyEditing, setIsPolyEditing] = useState(false);
  const [isDoctorModalOpen, setIsDoctorModalOpen] = useState(false);
  const [isDoctorEditing, setIsDoctorEditing] = useState(false);
  const [selectedPolyId, setSelectedPolyId] = useState<string | null>(null);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isAddingTreatment, setIsAddingTreatment] = useState(false);
  const [newTreatment, setNewTreatment] = useState({ name: '', category: 'Medis' as any, notes: '' });
  
  const [formData, setFormData] = useState({ 
    id: '',
    name: '', 
    gender: 'Laki-laki', 
    dob: '', 
    poly: '', 
    doc: '',
    path: 'Rawat Jalan',
    idType: 'KTP',
    status: 'Stable'
  });

  const [doctorData, setDoctorData] = useState({ name: '', specialization: '', sip: '', contact: '', email: '', status: 'Active' as 'Active' | 'Inactive' });

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    if (!formData.name.trim()) newErrors.name = 'Nama lengkap wajib diisi sesuai KTP/Identitas';
    if (!formData.dob) newErrors.dob = 'Tanggal lahir wajib diisi untuk verifikasi usia';
    if (!formData.poly || formData.poly === 'Pilih Poliklinik') newErrors.poly = 'Silakan pilih Poliklinik tujuan';
    if (!formData.doc || formData.doc === 'Pilih Dokter') newErrors.doc = 'Dokter pemeriksa harus ditentukan';
    if (!formData.gender) newErrors.gender = 'Jenis kelamin wajib dipilih';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleOpenDetail = (p: Patient) => {
    setSelectedPatient(p);
    setIsDetailOpen(true);
  };

  const handleAddTreatment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) return;
    
    const treatment = {
      id: `TR-${Date.now()}`,
      name: newTreatment.name,
      category: newTreatment.category,
      notes: newTreatment.notes,
      date: new Date().toISOString(),
      provider: 'Dr. Mubaraq'
    };
    
    addTreatment(selectedPatient.id, treatment);
    
    // INTEGRATION: Link Treatment to Billing
    const { addBilling, inventory, updateInventoryStock } = useAppStore.getState();
    const cost = treatment.category === 'Medis' ? 250000 : 
                 treatment.category === 'Farmasi' ? 150000 : 
                 treatment.category === 'Penunjang' ? 500000 : 100000;
    
    addBilling({
      id: `BIL-${Date.now()}`,
      patientName: selectedPatient.name,
      amount: cost,
      date: new Date().toISOString(),
      status: 'Unpaid'
    });

    // INTEGRATION: Link Farmasi Treatment to Inventory
    if (treatment.category === 'Farmasi') {
      const medicine = inventory.find(i => i.stock > 0);
      if (medicine) {
        // Since updateInventoryStock takes name (based on interface), we'll pass name
        updateInventoryStock(medicine.name, -1);
      }
    }

    setIsAddingTreatment(false);
    setNewTreatment({ name: '', category: 'Medis', notes: '' });
    
    // Refresh selected patient local state
    const updated = useAppStore.getState().patients.find(p => p.id === selectedPatient.id);
    if (updated) setSelectedPatient(updated);
  };

  const handleMoveStage = (stage: Patient['stage']) => {
    if (!selectedPatient) return;
    
    movePatient(selectedPatient.id, stage, stage === 'Pulang' ? 'Luar RS' : selectedPatient.location);
    
    // If finished, we can also remove from active queues if any
    if (stage === 'Pulang' || stage === 'Meninggal') {
      const q = queues.find(q => q.patientId === selectedPatient.id);
      if (q) updateQueueStatus(q.id, 'Completed');
    }
    
    // Refresh local selected patient
    const updated = useAppStore.getState().patients.find(p => p.id === selectedPatient.id);
    if (updated) setSelectedPatient(updated);
  };

  const [polyData, setPolyData] = useState({ name: '', room: '', head: '' });
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [queuePolyFilter, setQueuePolyFilter] = useState('Semua');
  const [queueStatusFilter, setQueueStatusFilter] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPatients = patients.filter(p => {
    const matchesSearch = (p.name || '').toLowerCase().includes((searchQuery || '').toLowerCase()) || 
                         (p.id || '').toLowerCase().includes((searchQuery || '').toLowerCase());
    const matchesStatus = statusFilter === 'Semua' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredQueues = queues.filter(q => {
    const matchesPoly = queuePolyFilter === 'Semua' || q.poly === queuePolyFilter;
    const matchesStatus = queueStatusFilter === 'Semua' || q.status === queueStatusFilter;
    return matchesPoly && matchesStatus;
  });

  const handleDeletePatient = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Hapus data pasien ini? Tindakan ini tidak dapat dibatalkan.")) {
      deletePatient(id);
    }
  };

  const handleEditPatient = (p: Patient, e: React.MouseEvent) => {
    e.stopPropagation();
    setFormData({
      id: p.id,
      name: p.name,
      dob: p.dob,
      gender: p.gender,
      poly: p.poly,
      doc: p.doc,
      path: p.registration?.path || 'Rawat Jalan',
      idType: p.registration?.idType || 'KTP',
      status: p.status
    });
    setIsEditing(true);
    setIsModalOpen(true);
  };
  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (isEditing) {
       updatePatient(formData.id, {
          name: formData.name,
          dob: formData.dob,
          gender: formData.gender,
          poly: formData.poly,
          doc: formData.doc,
          status: formData.status
       });
       setIsModalOpen(false);
       setIsEditing(false);
       setFormData({ id: '', name: '', gender: 'Laki-laki', dob: '', poly: 'Umum', doc: 'Dr. Mubaraq', path: 'Rawat Jalan', idType: 'KTP', status: 'Stable' });
       return;
    }

    const patientId = `RM-${Math.floor(100 + Math.random() * 900)}`;
    const newPatient: Patient = {
      id: patientId,
      name: formData.name,
      dob: formData.dob,
      gender: formData.gender,
      poly: formData.poly,
      doc: formData.doc,
      lastVisit: new Date().toISOString().split('T')[0],
      status: formData.status,
      stage: 'Pendaftaran',
      location: formData.path === 'IGD' || formData.path === 'Ambulans' ? 'UGD' : 'Reception',
      treatments: [
        {
          id: `TR-INIT-${Date.now()}`,
          name: 'Pendaftaran Selesai',
          category: 'Lainnya',
          date: new Date().toLocaleString(),
          provider: 'System Admin',
          notes: `Pasien didaftarkan melalui jalur ${formData.path} menggunakan identitas ${formData.idType}.`
        },
        {
          id: `TR-ANAM-${Date.now() + 1}`,
          name: 'Anamnesa Awal',
          category: 'Keperawatan',
          date: new Date().toLocaleString(),
          provider: 'Nurse On Duty',
          notes: 'Keluhan utama dicatat, riwayat alergi dicek.'
        },
        {
          id: `TR-VIT-${Date.now() + 2}`,
          name: 'Pemeriksaan Tanda Vital',
          category: 'Keperawatan',
          date: new Date().toLocaleString(),
          provider: 'Nurse On Duty',
          notes: 'TD, Nadi, Suhu, dan Respirasi dalam batas normal.'
        }
      ],
      registration: {
        path: formData.path as any,
        idType: formData.idType as any,
        hasSEP: formData.idType === 'BPJS',
        queueNumber: `${(formData.poly || 'U').charAt(0)}-${Math.floor(10 + Math.random() * 89)}`
      }
    };
    addPatient(newPatient);
    
    // Automatic Queueing
    const queueNumber = queues.filter(q => q.poly === formData.poly).length + 1;
    addToQueue({
      id: `Q-${Math.floor(1000 + Math.random() * 9000)}`,
      patientId,
      patientName: formData.name,
      poly: formData.poly,
      number: queueNumber,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Waiting'
    });

    setIsModalOpen(false);
    setFormData({ id: '', name: '', gender: 'Laki-laki', dob: '', poly: 'Umum', doc: 'Dr. Mubaraq', path: 'Rawat Jalan', idType: 'KTP', status: 'Stable' });
  };

  const handleAddPoly = (e: React.FormEvent) => {
    e.preventDefault();
    if (isPolyEditing && selectedPolyId) {
      updatePoly(selectedPolyId, polyData);
    } else {
      addPoly({
        id: `P-${Math.floor(10 + Math.random() * 90)}`,
        ...polyData
      });
    }
    setIsPolyModalOpen(false);
    setIsPolyEditing(false);
    setSelectedPolyId(null);
    setPolyData({ name: '', room: '', head: '' });
  };

  const handleAddDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (isDoctorEditing && selectedDoctorId) {
      updateDoctor(selectedDoctorId, doctorData);
    } else {
      addDoctor({
        id: `DOC-${Math.floor(100 + Math.random() * 900)}`,
        ...doctorData
      });
    }
    setIsDoctorModalOpen(false);
    setIsDoctorEditing(false);
    setSelectedDoctorId(null);
    setDoctorData({ name: '', specialization: '', sip: '', contact: '', email: '', status: 'Active' });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2 uppercase italic">Manajemen <span className="text-primary italic">RS Terpadu</span></h1>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">Rekam Medis, Antrean Otomatis & Fasilitas Poliklinik</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => window.location.reload()}
            className="bg-white border border-slate-200 px-8 py-4 rounded-2xl flex items-center gap-3 active:scale-95 transition-all text-xs font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 shadow-sm"
          >
            <Clock size={16} className="text-primary" /> Refresh System
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-primary text-white px-8 py-4 rounded-2xl flex items-center gap-3 hover:shadow-glow transition-all group font-black text-xs uppercase tracking-widest"
          >
            <Plus size={20} className="group-hover:rotate-90 transition-transform" />
            Tambah Pasien Baru
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 p-2 bg-white border border-slate-200 rounded-3xl w-full sm:w-fit shadow-sm">
        {[
          { id: 'records', label: 'Rekam Medis', icon: FileText },
          { id: 'polys', label: 'Poliklinik', icon: LayoutGrid },
          { id: 'queues', label: 'Antrean Live', icon: Clock },
          { id: 'doctors', label: 'Dokter', icon: UserCircle },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex items-center justify-center gap-3 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap",
              activeTab === tab.id ? "bg-primary text-white shadow-md shadow-primary/20" : "text-slate-500 hover:text-primary hover:bg-slate-50"
            )}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
        
        {polys.length === 0 && (
          <button 
            onClick={() => {
              if (polys.length === 0) {
                addPoly({ id: 'P-1', name: 'Umum', room: 'A-101', head: 'Dr. Mubaraq' });
                addPoly({ id: 'P-2', name: 'Gigi', room: 'B-201', head: 'Dr. Sarah' });
              }
              if (doctors.length === 0) {
                addDoctor({ id: 'D-1', name: 'Dr. Mubaraq', specialization: 'Umum', sip: '123/SIP/2024', contact: '0812', email: 'doc@rs.com', status: 'Active' });
                addDoctor({ id: 'D-2', name: 'Dr. Sarah', specialization: 'Gigi', sip: '456/SIP/2024', contact: '0813', email: 'sarah@rs.com', status: 'Active' });
              }
            }}
            className="flex items-center justify-center gap-3 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest bg-amber-50 text-amber-600 border border-amber-200 hover:bg-amber-100 transition-all font-sans"
          >
            <Users size={16} /> Initial Seed
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'records' && (
          <motion.div
            key="records"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Search & Filter Bar */}
            <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200/60 flex flex-wrap gap-4 items-center shadow-sm">
              <div className="flex-1 min-w-[300px] bg-slate-50 rounded-2xl px-6 py-4 flex items-center gap-4 border border-slate-100 focus-within:border-primary/30 transition-all shadow-inner">
                <Search className="text-slate-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Cari Pasien (Nama / No. RM)..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none focus:ring-0 text-[13px] font-bold text-slate-700 flex-1 outline-none uppercase tracking-widest placeholder:text-slate-300"
                />
              </div>

              <div className="flex gap-2 p-1 bg-slate-50 rounded-2xl border border-slate-100">
                {['Semua', 'Stable', 'Critical', 'Emergency'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={cn(
                       "px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                      statusFilter === status 
                        ? "bg-white text-primary shadow-sm border border-slate-200" 
                        : "text-slate-500 hover:text-primary"
                    )}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>


            {/* Stage Distribution Chart */}
            <div className="bg-white p-8 rounded-[3rem] border border-slate-200/60 shadow-sm mb-8">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">Sebaran <span className="text-primary italic">Pasien Terpusat</span></h3>
                 <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Berdasarkan Tahap Layanan</span>
                 </div>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    'Pendaftaran', 'Triase', 'Pemeriksaan', 'Penunjang', 'Rawat Inap', 'Farmasi', 'Billing', 'Pulang'
                  ].map(stage => ({
                    name: stage,
                    count: patients.filter(p => p.stage === stage).length
                  }))}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      stroke="#94a3b8" 
                      fontSize={10} 
                      axisLine={false} 
                      tickLine={false}
                      tick={{fontWeight: '900', fill: '#64748b'}}
                    />
                    <YAxis 
                      stroke="#94a3b8" 
                      fontSize={10} 
                      axisLine={false} 
                      tickLine={false}
                      tick={{fontWeight: '900', fill: '#64748b', dx: -10}}
                    />
                    <Tooltip 
                      cursor={{fill: '#f8fafc'}}
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e2e8f0', 
                        borderRadius: '20px',
                        boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                        fontSize: '11px',
                        fontWeight: '900',
                        textTransform: 'uppercase'
                      }} 
                    />
                    <Bar dataKey="count" radius={[10, 10, 4, 4]} barSize={50}>
                      {['#2563eb', '#10b981', '#0f172a', '#6366f1', '#f59e0b', '#8b5cf6', '#ec4899', '#64748b'].map((color, index) => (
                        <Cell key={`cell-${index}`} fill={color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Patients Table - Desktop */}
            <div className="hidden md:block bg-white rounded-[3rem] border border-slate-200/60 overflow-hidden shadow-sm">
              <Table className="min-w-[800px]">
                <TableHeader className="bg-slate-50/50">
                  <TableRow className="hover:bg-transparent border-slate-100">
                    <TableHead className="py-6 px-10 text-primary font-black uppercase tracking-widest text-xs">No. RM</TableHead>
                    <TableHead className="text-slate-500 font-black uppercase tracking-widest text-xs">Identitas</TableHead>
                    <TableHead className="text-slate-500 font-black uppercase tracking-widest text-xs">Info Medis</TableHead>
                    <TableHead className="text-slate-500 font-black uppercase tracking-widest text-xs">Alur / Tahapan</TableHead>
                    <TableHead className="text-slate-500 font-black uppercase tracking-widest text-xs">Status</TableHead>
                    <TableHead className="text-right px-10 text-slate-500 font-black uppercase tracking-widest text-xs">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPatients.map((p, idx) => (
                    <motion.tr 
                      key={p.id} 
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }} 
                      onClick={() => handleOpenDetail(p)}
                      className="hover:bg-slate-50/50 transition-colors border-slate-50 cursor-pointer group"
                    >
                      <TableCell className="py-6 px-10 font-black text-primary text-xs uppercase tracking-tighter">{p.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-all duration-500">
                             <UserCircle size={24} />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-black text-slate-900 uppercase text-xs tracking-tight group-hover:text-primary transition-colors">{p.name}</span>
                            <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Lahir: {p.dob}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                           <span className="text-xs font-black text-slate-700 uppercase tracking-widest">{p.gender}</span>
                           <span className="text-[10px] text-slate-400 font-black uppercase">Umur: {p.dob ? new Date().getFullYear() - new Date(p.dob).getFullYear() : '?'} Tahun</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-primary font-black uppercase px-3 py-1 rounded-lg bg-primary/10 border border-primary/20">{p.stage}</span>
                          <span className="text-[10px] text-slate-400 font-black uppercase">{p.location || 'N/A'}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                         <span className={cn(
                            "text-[10px] font-black uppercase px-3 py-1 rounded-lg border",
                            p.status === 'Stable' ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                            p.status === 'Emergency' ? "bg-amber-50 text-amber-600 border-amber-100 animate-pulse" :
                            "bg-rose-50 text-rose-600 border-rose-100 animate-bounce-y"
                          )}>
                            {p.status}
                          </span>
                      </TableCell>
                      <TableCell className="text-right px-10">
                         <div className="flex items-center justify-end gap-3 translate-x-2 group-hover:translate-x-0 transition-transform duration-500">
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenDetail(p);
                              }}
                              className="px-4 py-3 rounded-2xl bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all text-[9px] font-black uppercase tracking-widest shadow-sm"
                            >
                              Lihat Detail
                            </button>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                setFormData({
                                  id: p.id,
                                  name: p.name,
                                  dob: p.dob,
                                  gender: p.gender,
                                  poly: p.poly,
                                  doc: p.doc,
                                  path: p.registration?.path || 'Rawat Jalan',
                                  idType: p.registration?.idType || 'KTP',
                                  status: p.status
                                });
                                setIsEditing(true);
                                setIsModalOpen(true);
                              }}
                              className="p-3 rounded-2xl bg-amber-50 text-amber-600 hover:bg-amber-500 hover:text-white transition-all shadow-sm"
                            >
                               <FileText size={18} />
                            </button>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                deletePatient(p.id);
                              }}
                              className="p-3 rounded-2xl bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white transition-all shadow-sm"
                            >
                              <X size={18} />
                            </button>
                            <button className="p-3 rounded-2xl bg-primary text-white hover:shadow-glow transition-all"><ChevronRight size={18} /></button>
                         </div>
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Mobile Cards */}
            <div className="grid grid-cols-1 gap-4 md:hidden">
              {filteredPatients.map((p) => (
                <motion.div 
                  key={p.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => handleOpenDetail(p)}
                  className="glass p-5 rounded-[2rem] border border-white/10 cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <UserCircle size={24} />
                      </div>
                      <div>
                        <h4 className="font-black text-slate-800">{p.name}</h4>
                        <div className="flex items-center gap-2">
                          <p className="text-[9px] font-mono text-slate-500 uppercase">{p.id} • {p.gender}</p>
                          <span className={cn(
                            "text-[7px] font-black uppercase px-1.5 py-0.5 rounded-md",
                            p.status === 'Stable' ? "bg-emerald-500/10 text-emerald-400" :
                            p.status === 'Critical' ? "bg-amber-500/10 text-amber-500" :
                            "bg-red-500/10 text-red-500 animate-pulse"
                          )}>
                            {p.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="text-[8px] font-black text-primary uppercase bg-primary/10 px-2 py-1 rounded-full">{p.stage}</span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="flex flex-col">
                      <span className="text-[8px] text-slate-500 font-black uppercase tracking-widest">Dokter</span>
                      <span className="text-[10px] font-bold text-slate-300">{p.doc}</span>
                    </div>
                    <button className="bg-primary/20 text-primary p-2 rounded-xl">
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'polys' && (
          <motion.div
            key="polys"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="flex justify-between items-center bg-white p-8 rounded-[2.5rem] border border-slate-200/60 shadow-sm">
                <div>
                   <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">Daftar <span className="text-primary italic">Poliklinik</span></h3>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Layanan Unit Rawat Jalan & Khusus</p>
                </div>
                <button 
                  onClick={() => {
                    setIsPolyEditing(false);
                    setPolyData({ name: '', room: '', head: '' });
                    setIsPolyModalOpen(true);
                  }}
                  className="bg-primary text-white px-8 py-4 rounded-2xl flex items-center gap-3 hover:shadow-glow transition-all group font-black text-xs uppercase tracking-widest"
                >
                  <Plus size={20} className="group-hover:rotate-90 transition-transform" />
                  Tambah Poliklinik
                </button>
            </div>

            <div className="bg-white rounded-[3rem] border border-slate-200/60 overflow-hidden shadow-sm">
              <Table className="min-w-[800px]">
                <TableHeader className="bg-slate-50/50">
                  <TableRow className="hover:bg-transparent border-slate-100">
                    <TableHead className="py-6 px-10 text-primary font-black uppercase tracking-widest text-xs">ID Poly</TableHead>
                    <TableHead className="text-slate-500 font-black uppercase tracking-widest text-xs">Nama Poliklinik</TableHead>
                    <TableHead className="text-slate-500 font-black uppercase tracking-widest text-xs">Ruangan</TableHead>
                    <TableHead className="text-slate-500 font-black uppercase tracking-widest text-xs">Kepala Departemen</TableHead>
                    <TableHead className="text-right px-10 text-slate-500 font-black uppercase tracking-widest text-xs">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {polys.map((poly) => (
                    <TableRow key={poly.id} className="hover:bg-slate-50/50 transition-colors border-slate-50 group">
                      <TableCell className="py-6 px-10 font-black text-primary text-xs uppercase tracking-tighter">{poly.id}</TableCell>
                      <TableCell className="font-black text-slate-900 uppercase text-xs tracking-tight">{poly.name}</TableCell>
                      <TableCell className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{poly.room}</TableCell>
                      <TableCell className="font-black text-slate-800 uppercase text-xs tracking-tighter italic">{poly.head}</TableCell>
                      <TableCell className="text-right px-10">
                         <div className="flex items-center justify-end gap-3 translate-x-2 group-hover:translate-x-0 transition-transform duration-500">
                            <button 
                              onClick={() => {
                                setPolyData({ name: poly.name, room: poly.room, head: poly.head });
                                setSelectedPolyId(poly.id);
                                setIsPolyEditing(true);
                                setIsPolyModalOpen(true);
                              }}
                              className="p-3 bg-amber-50 text-amber-600 hover:bg-amber-500 hover:text-white rounded-xl transition-all shadow-sm"
                            >
                               <FileText size={16} />
                            </button>
                            <button 
                              onClick={() => deletePoly(poly.id)}
                              className="p-3 bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all shadow-sm"
                            >
                               <X size={16} />
                            </button>
                         </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </motion.div>
        )}

        {activeTab === 'queues' && (
          <motion.div
            key="queues"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
              <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 flex-1 w-full">
                  {[
                    { label: 'Menunggu', count: queues.filter(q => q.status === 'Waiting').length, color: 'text-amber-600', bg: 'bg-amber-50' },
                    { label: 'Diperiksa', count: queues.filter(q => q.status === 'In Progress').length, color: 'text-primary', bg: 'bg-blue-50' },
                    { label: 'Selesai', count: queues.filter(q => q.status === 'Completed').length, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: 'Total Hari Ini', count: queues.length, color: 'text-slate-900', bg: 'bg-slate-50' },
                  ].map((stat, i) => (
                    <div key={i} className={cn("p-6 rounded-[2rem] border border-slate-200/60 shadow-sm", stat.bg)}>
                      <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-2">{stat.label}</p>
                      <p className={cn("text-3xl font-black tracking-tighter", stat.color)}>{stat.count}</p>
                    </div>
                  ))}
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                  <div className="w-full sm:w-64 bg-white p-6 rounded-[2rem] border border-slate-200/60 shadow-sm">
                    <label className="text-[10px] font-black uppercase text-slate-500 mb-2 block tracking-widest">Filter Poliklinik</label>
                    <select 
                      value={queuePolyFilter}
                      onChange={(e) => setQueuePolyFilter(e.target.value)}
                      className="w-full bg-slate-50 text-xs font-black border border-slate-100 outline-none focus:ring-1 ring-primary/20 rounded-xl p-4 uppercase tracking-widest text-slate-700"
                    >
                      <option>Semua</option>
                      {polys.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                    </select>
                  </div>

                  <div className="w-full sm:w-64 bg-white p-6 rounded-[2rem] border border-slate-200/60 shadow-sm">
                    <label className="text-[10px] font-black uppercase text-slate-500 mb-2 block tracking-widest">Filter Status</label>
                    <select 
                      value={queueStatusFilter}
                      onChange={(e) => setQueueStatusFilter(e.target.value)}
                      className="w-full bg-slate-50 text-xs font-black border border-slate-100 outline-none focus:ring-1 ring-primary/20 rounded-xl p-4 uppercase tracking-widest text-slate-700"
                    >
                      <option>Semua</option>
                      <option value="Waiting">Menunggu</option>
                      <option value="In Progress">Diperiksa</option>
                      <option value="Completed">Selesai</option>
                    </select>
                  </div>
                </div>
              </div>

            {/* Queue Volume Visualization */}
            <div className="bg-white p-8 rounded-[3rem] border border-slate-200/60 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">Volume Antrean <span className="text-primary italic">Live</span></h3>
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Real-time Data</span>
                 </div>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={polys.map(p => ({
                    name: p.name,
                    count: queues.filter(q => q.poly === p.name).length
                  }))}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      stroke="#94a3b8" 
                      fontSize={10} 
                      axisLine={false} 
                      tickLine={false}
                      tick={{fontWeight: '900', fill: '#64748b'}}
                    />
                    <YAxis 
                      stroke="#94a3b8" 
                      fontSize={10} 
                      axisLine={false} 
                      tickLine={false}
                      tick={{fontWeight: '900', fill: '#64748b'}}
                    />
                    <Tooltip 
                      cursor={{fill: '#f8fafc'}}
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e2e8f0', 
                        borderRadius: '20px',
                        boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                        fontSize: '11px',
                        fontWeight: '900',
                        textTransform: 'uppercase'
                      }} 
                    />
                    <Bar dataKey="count" radius={[12, 12, 4, 4]} barSize={40}>
                      {polys.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={['#2563eb', '#10b981', '#0f172a', '#6366f1', '#f59e0b'][index % 5]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-[3rem] border border-slate-200/60 overflow-hidden shadow-sm">
              <Table className="min-w-[800px]">
                <TableHeader className="bg-slate-50/50">
                  <TableRow className="hover:bg-transparent border-slate-100">
                    <TableHead className="py-6 px-10 text-primary font-black uppercase tracking-widest text-xs">No. Antrean</TableHead>
                    <TableHead className="text-slate-500 font-black uppercase tracking-widest text-xs">Nama Pasien</TableHead>
                    <TableHead className="text-slate-500 font-black uppercase tracking-widest text-xs">Poliklinik</TableHead>
                    <TableHead className="text-slate-500 font-black uppercase tracking-widest text-xs">Daftar</TableHead>
                    <TableHead className="text-slate-500 font-black uppercase tracking-widest text-xs">Status</TableHead>
                    <TableHead className="text-right px-10 text-slate-500 font-black uppercase tracking-widest text-xs">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredQueues.sort((a, b) => a.number - b.number).map((q) => (
                    <TableRow key={q.id} className="hover:bg-slate-50/50 transition-colors border-slate-50 group">
                      <TableCell className="py-6 px-10">
                         <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center font-black text-xl text-white shadow-lg shadow-primary/20 rotate-3 group-hover:rotate-0 transition-transform">
                            {q.number}
                         </div>
                      </TableCell>
                      <TableCell className="font-black text-slate-900 uppercase text-xs tracking-tight">{q.patientName}</TableCell>
                      <TableCell>
                         <span className="text-[10px] font-black text-primary uppercase bg-primary/10 px-3 py-1.5 rounded-lg border border-primary/20">{q.poly}</span>
                      </TableCell>
                      <TableCell className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{q.time}</TableCell>
                      <TableCell>
                        <span className={cn(
                          "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border",
                          q.status === 'Waiting' ? "bg-amber-50 text-amber-600 border-amber-100" :
                          q.status === 'In Progress' ? "bg-blue-50 text-primary border-blue-100" :
                          "bg-emerald-50 text-emerald-600 border-emerald-100"
                        )}>{q.status}</span>
                      </TableCell>
                      <TableCell className="text-right px-10 space-x-2">
                        {q.status === 'Waiting' && (
                          <button onClick={() => updateQueueStatus(q.id, 'In Progress')} className="px-6 py-3 rounded-2xl bg-slate-100 text-slate-700 text-[10px] font-black uppercase hover:bg-primary hover:text-white transition-all shadow-sm">Panggil</button>
                        )}
                        {q.status === 'In Progress' && (
                          <button onClick={() => updateQueueStatus(q.id, 'Completed')} className="px-6 py-3 rounded-2xl bg-emerald-500 text-white text-[10px] font-black uppercase hover:shadow-glow transition-all">Selesai</button>
                        )}
                        {q.status === 'Completed' && (
                          <div className="inline-flex items-center gap-2 text-emerald-500">
                             <ClipboardCheck size={16} />
                             <span className="text-[10px] font-black uppercase">Archive</span>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </motion.div>
        )}

        {activeTab === 'doctors' && (
          <motion.div
            key="doctors"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {doctors.map((doc) => (
              <div key={doc.id} className="bg-white p-8 rounded-[3rem] border border-slate-200/60 hover:border-primary/30 transition-all flex flex-col items-center text-center shadow-sm hover:shadow-xl group relative overflow-hidden">
                <div className="absolute top-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button 
                    onClick={() => {
                        setDoctorData({ 
                          name: doc.name, 
                          specialization: doc.specialization, 
                          sip: doc.sip, 
                          contact: doc.contact, 
                          email: doc.email,
                          status: doc.status
                        });
                        setSelectedDoctorId(doc.id);
                        setIsDoctorEditing(true);
                        setIsDoctorModalOpen(true);
                    }}
                    className="p-2 bg-slate-50 text-slate-400 hover:text-primary rounded-xl transition-all"
                   >
                      <FileText size={16} />
                   </button>
                   <button 
                    onClick={() => deleteDoctor(doc.id)}
                    className="p-2 bg-slate-50 text-slate-400 hover:text-rose-500 rounded-xl transition-all"
                   >
                      <X size={16} />
                   </button>
                </div>
                <div className="w-24 h-24 rounded-[2.5rem] bg-primary/5 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-500 shadow-inner group-hover:bg-slate-900 group-hover:text-white">
                  <UserCircle size={48} />
                </div>
                <h3 className="text-xl font-black mb-1 uppercase text-slate-900 italic tracking-tight">{doc.name}</h3>
                <p className="text-primary text-[10px] font-black tracking-[0.2em] uppercase mb-4 italic">{doc.specialization}</p>
                <div className="w-full pt-6 border-t border-slate-100 flex flex-col items-center space-y-4">
                   <div className="flex flex-col items-center">
                     <p className="text-[9px] text-slate-400 font-black uppercase mb-1 tracking-widest">SIP NUMBER</p>
                     <p className="font-mono text-slate-600 font-bold text-[10px] uppercase bg-slate-50 px-4 py-1.5 rounded-full">{doc.sip}</p>
                   </div>
                   <span className={cn(
                     "px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border",
                     doc.status === 'Active' ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-slate-100 text-slate-400 border-slate-200"
                   )}>
                     Status: {doc.status}
                   </span>
                </div>
              </div>
            ))}
            <button 
              onClick={() => {
                setIsDoctorEditing(false);
                setDoctorData({ name: '', specialization: '', sip: '', contact: '', email: '', status: 'Active' });
                setIsDoctorModalOpen(true);
              }}
              className="bg-slate-50/50 p-8 rounded-[3rem] border border-slate-200 border-dashed hover:border-primary/30 hover:bg-white transition-all flex flex-col items-center justify-center gap-4 group shadow-sm hover:shadow-xl"
            >
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 group-hover:text-primary group-hover:border-primary transition-all">
                <Plus size={32} />
              </div>
              <span className="font-black text-[10px] uppercase tracking-widest text-slate-400 group-hover:text-primary transition-colors">Daftarkan Dokter Baru</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Patient Detail Modal */}
      <AnimatePresence>
        {isDetailOpen && selectedPatient && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-slate-900/60 backdrop-blur-md overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="bg-white p-6 sm:p-12 rounded-[4rem] border border-slate-200/60 w-full max-w-4xl shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setIsDetailOpen(false)} 
                className="absolute top-8 right-8 p-4 bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500 rounded-2xl transition-all z-10"
              >
                <X size={24}/>
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-1 space-y-8">
                    <div className="flex flex-col items-center text-center">
                    <div className="w-24 h-24 rounded-[2.5rem] bg-primary/10 flex items-center justify-center text-primary mb-6 shadow-glow-sm">
                      <UserCircle size={64} />
                    </div>
                    <h3 className="text-3xl font-black uppercase text-slate-900 italic tracking-tighter">{selectedPatient.name}</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2 italic">{selectedPatient.id} • {selectedPatient.gender}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 group hover:border-primary/20 transition-all cursor-default">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Status Lokasi</p>
                      <p className="font-black text-primary uppercase text-xs tracking-tighter italic">{selectedPatient.location || 'Reception'}</p>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Dokter DPJP</p>
                      <p className="font-black text-slate-700 uppercase text-xs tracking-tighter italic">{selectedPatient.doc}</p>
                    </div>
                  </div>

                  <div className="pt-6">
                    <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6 italic">Pelacakan Alur Pasien</p>
                    <div className="space-y-3">
                      {['Pendaftaran', 'Triase', 'Pemeriksaan', 'Penunjang', 'Rawat Inap', 'Farmasi', 'Billing', 'Pulang'].map((stage, idx) => {
                        const isCurrent = selectedPatient.stage === stage;
                        const isPast = ['Pendaftaran', 'Triase', 'Pemeriksaan', 'Penunjang', 'Rawat Inap', 'Farmasi', 'Billing', 'Pulang'].indexOf(selectedPatient.stage) > idx;
                        
                        return (
                          <button 
                            key={stage}
                            onClick={() => {
                              if (stage === 'Rawat Inap') {
                                // If already in Inpatient, don't re-transfer
                                if (selectedPatient.stage === 'Rawat Inap') return;
                                const wardId = prompt('Masukkan ID Bangsal (Melati/Anggrek/VIP):');
                                const bedNo = prompt('Masukkan Nomor Bed:');
                                if (wardId && bedNo) {
                                  const { transferToInpatient } = useAppStore.getState();
                                  transferToInpatient(selectedPatient.id, wardId, bedNo);
                                }
                              } else if (stage === 'Billing') {
                                const amountStr = prompt('Masukkan TOTAL TAGIHAN (angka saja):');
                                if (amountStr) {
                                  const { addBilling } = useAppStore.getState();
                                  addBilling({
                                    id: `BIL-${Date.now()}`,
                                    patientId: selectedPatient.id,
                                    patientName: selectedPatient.name,
                                    amount: parseInt(amountStr),
                                    date: new Date().toISOString(),
                                    status: 'Unpaid'
                                  });
                                }
                                handleMoveStage(stage as any);
                              } else {
                                handleMoveStage(stage as any);
                              }
                            }}
                            className={cn(
                              "w-full p-4 rounded-2xl border text-[10px] font-black uppercase tracking-widest flex items-center justify-between transition-all group",
                              isCurrent ? "bg-primary text-white border-primary shadow-glow-sm scale-[1.02]" :
                              isPast ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                              "bg-slate-50 text-slate-400 border-slate-100 hover:border-slate-300"
                            )}
                          >
                            <span className="flex items-center gap-3">
                              <span className={cn(
                                "w-6 h-6 rounded-lg flex items-center justify-center text-[10px] border",
                                isCurrent ? "bg-white text-primary border-white" :
                                isPast ? "bg-emerald-600 text-white border-emerald-600" :
                                "bg-slate-200 text-slate-500 border-slate-300"
                              )}>
                                {isPast ? <ClipboardCheck size={12} /> : idx + 1}
                              </span>
                              {stage}
                            </span>
                            {isCurrent && <ChevronRight size={14} className="animate-bounce-x" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-2 space-y-10">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: 'Tensi Blood', value: selectedPatient.vitals?.bp || '120/80', unit: 'mmHg', icon: '💓', field: 'bp' },
                      { label: 'Heart Rate', value: selectedPatient.vitals?.hr || 80, unit: 'BPM', icon: '🫀', field: 'hr' },
                      { label: 'Suhu Tubuh', value: selectedPatient.vitals?.temp || 36.5, unit: '°C', icon: '🌡️', field: 'temp' },
                      { label: 'SpO2 Saturation', value: selectedPatient.vitals?.spo2 || 98, unit: '%', icon: '🩸', field: 'spo2' },
                    ].map((vital, vid) => (
                      <div 
                        key={vid} 
                        onClick={() => {
                          const newVal = prompt(`Masukkan nilai baru untuk ${vital.label}:`, vital.value.toString());
                          if (newVal) {
                            const newVitals = { 
                              ...selectedPatient.vitals, 
                              [vital.field]: (vital.field === 'bp' ? newVal : Number(newVal)) 
                            };
                            updateVitals(selectedPatient.id, newVitals as any);
                            // Refresh local state
                            setSelectedPatient({ ...selectedPatient, vitals: newVitals as any });
                          }
                        }}
                        className="p-5 bg-slate-50 rounded-[2rem] border border-slate-100 flex flex-col items-center justify-center text-center group hover:bg-white hover:border-primary/20 transition-all shadow-sm cursor-pointer"
                      >
                         <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">{vital.icon}</span>
                         <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">{vital.label}</p>
                         <div className="flex items-baseline gap-1">
                            <span className="text-lg font-black text-slate-900 italic tracking-tighter">{vital.value}</span>
                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest italic">{vital.unit}</span>
                         </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <h4 className="text-2xl font-black uppercase text-slate-900 italic tracking-tighter">Riwayat Log <span className="text-primary italic">Terintegrasi</span></h4>
                    <button 
                      onClick={() => setIsAddingTreatment(true)}
                      className="bg-primary/10 text-primary px-6 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-primary hover:text-white transition-all shadow-sm"
                    >
                      <Plus size={16} className="inline mr-2" /> Tambah Record
                    </button>
                  </div>

                  <AnimatePresence>
                    {isAddingTreatment && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <form onSubmit={handleAddTreatment} className="bg-slate-50 p-8 rounded-[3rem] border border-slate-200 space-y-6">
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Nama Tindakan</label>
                              <input required value={newTreatment.name} onChange={e => setNewTreatment({...newTreatment, name: e.target.value})} className="w-full bg-white p-4 rounded-2xl border border-slate-100 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest" placeholder="Mis: Pemberian IVFD" />
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Kategori</label>
                              <select value={newTreatment.category} onChange={e => setNewTreatment({...newTreatment, category: e.target.value as any})} className="w-full bg-white p-4 rounded-2xl border border-slate-100 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest">
                                <option>Medis</option>
                                <option>Keperawatan</option>
                                <option>Farmasi</option>
                                <option>Penunjang</option>
                                <option>Lainnya</option>
                              </select>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Catatan / Detail</label>
                            <textarea value={newTreatment.notes} onChange={e => setNewTreatment({...newTreatment, notes: e.target.value})} className="w-full bg-white p-4 rounded-2xl border border-slate-100 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest min-h-[100px]" placeholder="Masukkan keterangan tambahan..." />
                          </div>
                          <div className="flex gap-4">
                            <button type="submit" className="flex-1 bg-primary text-white py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20 hover:shadow-glow transition-all">Simpan Tindakan</button>
                            <button type="button" onClick={() => setIsAddingTreatment(false)} className="px-8 py-4 bg-slate-200 text-slate-500 rounded-2xl font-black uppercase tracking-widest text-[10px]">Batal</button>
                          </div>
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Medical History Section */}
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200/60 shadow-sm mt-8 overflow-hidden">
                    <div className="flex items-center justify-between mb-8">
                      <h4 className="text-xl font-black uppercase italic tracking-tighter text-slate-900 flex items-center gap-4">
                        <Activity size={24} className="text-primary"/> Riwayat <span className="text-primary italic">Tindakan Medis</span>
                      </h4>
                      <button 
                        onClick={() => setIsAddingTreatment(true)}
                        className="bg-primary text-white px-6 py-3 rounded-2xl text-[9px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
                      >
                        <Plus size={16} /> Tambah Tindakan
                      </button>
                    </div>
                    
                    <div className="overflow-x-auto custom-scrollbar">
                      <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50/50">
                          <tr>
                            <th className="p-4 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100">Tanggal</th>
                            <th className="p-4 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100">Tindakan</th>
                            <th className="p-4 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100">Kategori</th>
                            <th className="p-4 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100">Tenaga Medis</th>
                            <th className="p-4 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {selectedPatient.treatments && selectedPatient.treatments.length > 0 ? (
                            [...selectedPatient.treatments]
                              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                              .map((t) => (
                                <tr key={t.id} className="hover:bg-slate-50/50 transition-colors group">
                                  <td className="p-4 text-[10px] font-bold text-slate-500 whitespace-nowrap italic">
                                    {new Date(t.date).toLocaleDateString('id-ID', { 
                                      day: '2-digit', 
                                      month: 'short', 
                                      year: 'numeric',
                                      hour: '2-digit',
                                      minute: '2-digit'
                                    })}
                                  </td>
                                  <td className="p-4">
                                    <p className="text-xs font-black uppercase italic text-slate-900 group-hover:text-primary transition-colors">{t.name}</p>
                                    {t.notes && <p className="text-[9px] text-slate-400 font-bold uppercase mt-1 truncate max-w-xs">{t.notes}</p>}
                                  </td>
                                  <td className="p-4">
                                    <span className={cn(
                                      "px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest border",
                                      t.category === 'Medis' ? "bg-blue-50 text-blue-600 border-blue-100" :
                                      t.category === 'Keperawatan' ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                                      t.category === 'Farmasi' ? "bg-amber-50 text-amber-600 border-amber-100" : 
                                      t.category === 'Penunjang' ? "bg-purple-50 text-purple-600 border-purple-100" :
                                      "bg-slate-50 text-slate-600 border-slate-100"
                                    )}>
                                      {t.category}
                                    </span>
                                  </td>
                                  <td className="p-4 text-[10px] font-black text-slate-700 italic tracking-tighter uppercase">{t.provider}</td>
                                  <td className="p-4 text-right">
                                    <button className="p-2 text-slate-300 hover:text-primary transition-colors">
                                      <Search size={14} />
                                    </button>
                                  </td>
                                </tr>
                              ))
                          ) : (
                            <tr>
                              <td colSpan={5} className="p-20 text-center">
                                <div className="flex flex-col items-center">
                                  <Activity size={40} className="text-slate-100 mb-4" />
                                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 italic">Belum ada riwayat tindakan medis tercatat</p>
                                </div>
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Polyclinic Modal */}
      <AnimatePresence>
        {isPolyModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white p-10 rounded-[3rem] border border-slate-200/60 w-full max-w-lg shadow-2xl relative"
            >
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-2xl font-black uppercase text-slate-900 italic tracking-tighter">
                   {isPolyEditing ? 'Update' : 'Tambah'} <span className="text-primary italic">Poliklinik</span>
                </h3>
                <button 
                    onClick={() => {
                        setIsPolyModalOpen(false);
                        setIsPolyEditing(false);
                        setSelectedPolyId(null);
                        setPolyData({ name: '', room: '', head: '' });
                    }} 
                    className="p-3 bg-slate-50 text-slate-400 hover:text-rose-500 rounded-xl transition-all"
                >
                  <X size={20}/>
                </button>
              </div>

              <form onSubmit={handleAddPoly} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Nama Poliklinik</label>
                  <input 
                    required 
                    value={polyData.name} 
                    onChange={e => setPolyData({...polyData, name: e.target.value})} 
                    className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-200 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700" 
                    placeholder="Mis: Jantung & Pembuluh" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">No. Ruangan</label>
                    <input 
                        required 
                        value={polyData.room} 
                        onChange={e => setPolyData({...polyData, room: e.target.value})} 
                        className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-200 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700" 
                        placeholder="A-102" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Kepala Departemen</label>
                    <input 
                        required 
                        value={polyData.head} 
                        onChange={e => setPolyData({...polyData, head: e.target.value})} 
                        className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-200 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700" 
                        placeholder="Dr. Nama" 
                    />
                  </div>
                </div>
                <button type="submit" className="w-full bg-primary text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-primary/20 hover:shadow-glow transition-all">
                  {isPolyEditing ? 'Simpan Perubahan' : 'Daftarkan Poliklinik'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Patient Registration Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-slate-900/40 backdrop-blur-md overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white p-6 sm:p-12 rounded-[3rem] border border-slate-200/60 w-full max-w-2xl shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-10 sticky top-0 bg-white/80 backdrop-blur-md pb-4 z-10 border-b border-slate-50">
                <div className="flex flex-col">
                   <h3 className="text-2xl font-black uppercase text-slate-900 italic tracking-tighter">Registrasi <span className="text-primary italic">Pasien Baru</span></h3>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Lengkapi data identitas & penjamin</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all text-slate-400"><X size={20}/></button>
              </div>
              <form onSubmit={handleAddPatient} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-2">
                   <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-3 block">Nama Lengkap Pasien Sesuai Identitas</label>
                   <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className={cn("w-full bg-slate-50 p-5 rounded-2xl border outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700 placeholder:text-slate-300", errors.name ? "border-rose-500" : "border-slate-100")} placeholder="Mis: I Nyoman Adi Kusuma" />
                   {errors.name && <p className="text-[9px] text-rose-500 font-black uppercase mt-1 ml-4 italic">{errors.name}</p>}
                </div>
                <div>
                   <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-3 block">Jalur Kedatangan</label>
                   <select value={formData.path} onChange={e => setFormData({...formData, path: e.target.value})} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700">
                      <option>Rawat Jalan</option>
                      <option>IGD</option>
                      <option>Rujukan</option>
                      <option>Ambulans</option>
                      <option>Telemedicine</option>
                      <option>VIP</option>
                   </select>
                </div>
                <div>
                   <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-3 block">Metode Identitas</label>
                   <select value={formData.idType} onChange={e => setFormData({...formData, idType: e.target.value})} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700">
                      <option>KTP</option>
                      <option>BPJS</option>
                      <option>Fingerprint</option>
                      <option>Face Recognition</option>
                      <option>Asuransi</option>
                   </select>
                </div>
                <div>
                   <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-3 block">Jenis Kelamin</label>
                   <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700">
                      <option>Laki-laki</option>
                      <option>Perempuan</option>
                   </select>
                </div>
                <div>
                   <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-3 block">Tanggal Lahir</label>
                   <input required type="date" value={formData.dob} onChange={e => setFormData({...formData, dob: e.target.value})} className={cn("w-full bg-slate-50 p-5 rounded-2xl border outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700", errors.dob ? "border-rose-500" : "border-slate-100")} />
                   {errors.dob && <p className="text-[9px] text-rose-500 font-black uppercase mt-1 ml-4 italic">{errors.dob}</p>}
                </div>
                <div>
                   <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-3 block">Poliklinik Tujuan</label>
                   <select value={formData.poly} onChange={e => setFormData({...formData, poly: e.target.value})} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700">
                      {polys.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                   </select>
                </div>
                <div>
                   <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-3 block">Dokter Pemeriksa</label>
                   <select value={formData.doc} onChange={e => setFormData({...formData, doc: e.target.value})} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700">
                      {doctors.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                   </select>
                </div>
                <div>
                   <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-3 block">Set Kondisi Awal</label>
                   <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700">
                      <option>Stable</option>
                      <option>Emergency</option>
                      <option>Critical</option>
                   </select>
                </div>
                <div className="md:col-span-2 pt-6">
                   <button type="submit" className="w-full bg-primary text-white py-6 rounded-[2rem] font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20 flex items-center justify-center gap-4 active:scale-95 hover:shadow-glow transition-all">
                      Confirm & Generate RM
                      <ChevronRight size={20} />
                   </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Poly Creation Modal */}
      <AnimatePresence>
        {isPolyModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-slate-900/40 backdrop-blur-md">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white p-12 rounded-[3.5rem] border border-slate-200/60 w-full max-w-xl shadow-2xl">
               <div className="flex justify-between items-center mb-10">
                  <div className="flex flex-col">
                    <h3 className="text-2xl font-black uppercase text-slate-900 italic tracking-tighter">Poliklinik <span className="text-primary italic">Baru</span></h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Tambahkan departemen medis baru</p>
                  </div>
                  <button onClick={() => setIsPolyModalOpen(false)} className="p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all text-slate-400"><X /></button>
               </div>
               <form onSubmit={handleAddPoly} className="space-y-8">
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-3 block">Nama Poliklinik</label>
                    <input required placeholder="Contoh: Poli Mata" value={polyData.name} onChange={e => setPolyData({...polyData, name: e.target.value})} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700 placeholder:text-slate-300" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-3 block">Nomor Ruangan</label>
                    <input required placeholder="Contoh: B-102" value={polyData.room} onChange={e => setPolyData({...polyData, room: e.target.value})} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700 placeholder:text-slate-300" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-3 block">Kepala Poliklinik (HOD)</label>
                    <input required placeholder="Nama Dokter" value={polyData.head} onChange={e => setPolyData({...polyData, head: e.target.value})} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700 placeholder:text-slate-300" />
                  </div>
                  <button type="submit" className="w-full bg-primary text-white py-6 rounded-[2rem] font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20 hover:shadow-glow transition-all active:scale-95">Aktifkan Poliklinik</button>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Doctor Creation Modal */}
      <AnimatePresence>
        {isDoctorModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-slate-900/40 backdrop-blur-md">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white p-12 rounded-[3.5rem] border border-slate-200/60 w-full max-w-xl shadow-2xl">
               <div className="flex justify-between items-center mb-10">
                  <div className="flex flex-col">
                    <h3 className="text-2xl font-black uppercase text-slate-900 italic tracking-tighter">Dokter <span className="text-primary italic">Detail</span></h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Kelola informasi tenaga medis</p>
                  </div>
                  <button onClick={() => setIsDoctorModalOpen(false)} className="p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all text-slate-400"><X /></button>
               </div>
               <form onSubmit={handleAddDoctor} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-3 block">Nama Lengkap</label>
                    <input required placeholder="Dr. Contoh" value={doctorData.name} onChange={e => setDoctorData({...doctorData, name: e.target.value})} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700 placeholder:text-slate-300" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-3 block">Spesialisasi</label>
                    <input required placeholder="Umum / Anak / Bedah" value={doctorData.specialization} onChange={e => setDoctorData({...doctorData, specialization: e.target.value})} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700 placeholder:text-slate-300" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-3 block">No. SIP</label>
                    <input required placeholder="SIP/123/24" value={doctorData.sip} onChange={e => setDoctorData({...doctorData, sip: e.target.value})} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700 placeholder:text-slate-300" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-3 block">Email</label>
                    <input type="email" required placeholder="dr@hospital.com" value={doctorData.email} onChange={e => setDoctorData({...doctorData, email: e.target.value})} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 outline-none focus:ring-2 ring-primary/20 text-xs font-black uppercase tracking-widest text-slate-700 placeholder:text-slate-300" />
                  </div>
                  <div className="md:col-span-2">
                    <button type="submit" className="w-full bg-primary text-white py-6 rounded-[2rem] font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20 hover:shadow-glow transition-all active:scale-95">Simpan Data Dokter</button>
                  </div>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
