import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';
import { Brain, Signal, ShieldAlert, Cpu, Menu, X, ChevronDown, UserCircle, LogOut, Clock } from 'lucide-react';
import { cn } from '../../lib/utils';
import { auth } from '../../lib/firebase';
import { GlobalAppController } from '../system/GlobalAppController';
import { DigitalClock } from '../ui/DigitalClock';

export const Shell = ({ children }: { children: React.ReactNode }) => {
  const { isSelfHealingActive, setSelfHealing, isSidebarOpen, toggleSidebar, userRole, setUserRole, user, logout } = useAppStore();
  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const roles: ('Doctor' | 'Nurse' | 'Admin' | 'Staff' | 'Finance')[] = ['Doctor', 'Nurse', 'Admin', 'Staff', 'Finance'];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="flex h-screen w-screen bg-background overflow-hidden font-sans relative"
    >
      {/* Sidebar - Desktop always, Mobile overlay */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 transform lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <Sidebar />
      </div>

      {/* Mobile Overlay */}
      <GlobalAppController />
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <main className="flex-1 flex flex-col relative overflow-hidden w-full">
        {/* Top Header */}
        <header className="h-20 glass border-b border-white/10 flex items-center justify-between px-4 md:px-8 z-40 shrink-0">
          <div className="flex items-center gap-4 md:gap-8">
            <button 
              onClick={toggleSidebar}
              className="lg:hidden p-2 rounded-xl glass-accent text-primary"
            >
              <Menu size={24} />
            </button>
            <button 
              onClick={() => setSelfHealing(!isSelfHealingActive)}
              className={cn(
                "hidden sm:flex items-center gap-2.5 px-4 py-2 rounded-full border transition-all active:scale-95 shadow-sm",
                isSelfHealingActive 
                  ? "bg-primary text-white border-primary shadow-primary/20" 
                  : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200"
              )}
            >
              <Brain size={16} className={isSelfHealingActive ? "animate-pulse" : "text-slate-400"} strokeWidth={3} />
              <span className="text-[11px] font-black uppercase tracking-[0.2em] italic">
                A Healing: {isSelfHealingActive ? 'ONLINE' : 'OFFLINE'}
              </span>
            </button>
            <div className="hidden xl:flex items-center gap-6">
              <div className="flex items-center gap-2.5 bg-slate-50 px-4 py-2 rounded-full border border-slate-100 shadow-inner text-[11px] font-black uppercase tracking-widest text-slate-900 italic">
                <Cpu size={16} className="text-primary" />
                <span>Quantum Sync: <span className="text-emerald-600">Active</span></span>
              </div>
              <DigitalClock />
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-6">
            {/* Role Selector */}
            <div className="relative">
              <button 
                onClick={() => setIsRoleMenuOpen(!isRoleMenuOpen)}
                className="flex items-center gap-2 px-4 py-2 glass-accent rounded-xl border border-white/5 hover:border-primary/50 transition-all group"
              >
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                  <UserCircle size={16} className="text-primary" />
                </div>
                <span className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-950 italic hidden sm:block">{userRole}</span>
                <ChevronDown size={14} strokeWidth={3} className={cn("text-slate-950 transition-transform", isRoleMenuOpen && "rotate-180")} />
              </button>
              
              <AnimatePresence>
                {isRoleMenuOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 glass p-2 rounded-2xl border border-white/10 z-[60] shadow-2xl"
                  >
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-3 py-2">Pilih Peran Simulasi</p>
                    {roles.map((role) => (
                      <button
                        key={role}
                        onClick={() => {
                          setUserRole(role);
                          setIsRoleMenuOpen(false);
                        }}
                        className={cn(
                          "w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all",
                          userRole === role ? "bg-primary text-white" : "hover:bg-white/5 text-slate-400"
                        )}
                      >
                        {role}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <AnimatePresence>
              {isSelfHealingActive && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="hidden md:flex items-center gap-2 px-4 py-2 glass-accent rounded-full border border-primary/20"
                >
                  <Brain size={16} className="text-primary animate-float" />
                  <span className="text-xs font-bold text-primary tracking-widest uppercase">Self-Healing</span>
                </motion.div>
              )}
            </AnimatePresence>
            <div className="flex items-center gap-2 md:gap-4">
              <div className="relative">
                 <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="w-8 md:w-10 h-8 md:h-10 rounded-full glass border border-white/10 flex items-center justify-center overflow-hidden hover:border-primary transition-all"
                 >
                   {user?.photoURL ? (
                     <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                   ) : (
                     <UserCircle size={20} className="text-slate-400" />
                   )}
                 </button>

                 <AnimatePresence>
                   {isProfileOpen && (
                     <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-2 w-56 glass p-2 rounded-2xl border border-white/10 z-[60] shadow-2xl"
                     >
                        <div className="px-4 py-3 border-b border-white/5 mb-2">
                           <p className="text-xs font-bold text-slate-800 truncate">{user?.displayName || 'User'}</p>
                           <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                        </div>
                        <button 
                          onClick={() => {
                            logout();
                            setIsProfileOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-2 hover:bg-red-500/10 text-slate-400 hover:text-red-500 rounded-xl transition-all text-xs font-bold"
                        >
                           <LogOut size={14} /> Keluar Sistem
                        </button>
                     </motion.div>
                   )}
                 </AnimatePresence>
              </div>

              <div className="w-8 md:w-10 h-8 md:h-10 rounded-full glass border border-white/10 flex items-center justify-center relative">
                <Signal size={16} className="text-slate-400" />
                <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-background animate-bounce" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-4 md:p-8 custom-scrollbar">
          {children}
        </div>
      </main>
    </motion.div>
  );
};
