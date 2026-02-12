import React, { useState, useEffect } from 'react';
import { Unit, Transaction, AppState } from './types';
import { generateId, formatRupiah } from './utils';
import UnitCard from './components/UnitCard';
import HistoryLog from './components/HistoryLog';
import BillingModal from './components/BillingModal';
import InfoModal from './components/InfoModal';
import { Gamepad2, Settings, Zap, Users, Wallet, HelpCircle } from 'lucide-react';

const STORAGE_KEY = 'gametime_billing_data_v1';

// Default initial state
const INITIAL_UNITS: Unit[] = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  name: `Unit ${i + 1}`,
  isOccupied: false,
  startTime: null,
}));

function App() {
  const [units, setUnits] = useState<Unit[]>(INITIAL_UNITS);
  const [history, setHistory] = useState<Transaction[]>([]);
  const [hourlyRate, setHourlyRate] = useState<number>(10000);
  const [modalData, setModalData] = useState<Transaction | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Derived Stats
  const activeUnitsCount = units.filter(u => u.isOccupied).length;
  const todayRevenue = history.reduce((acc, curr) => acc + curr.totalCost, 0);

  // Load from LocalStorage on mount
  useEffect(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);
      if (savedData) {
        const parsed: AppState = JSON.parse(savedData);
        if (parsed.units) setUnits(parsed.units);
        if (parsed.history) setHistory(parsed.history);
        if (parsed.hourlyRate) setHourlyRate(parsed.hourlyRate);
      }
    } catch (e) {
      console.error("Failed to load data", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to LocalStorage whenever state changes
  useEffect(() => {
    if (isLoaded) {
      const stateToSave: AppState = {
        units,
        history,
        hourlyRate,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    }
  }, [units, history, hourlyRate, isLoaded]);

  const handleStart = (id: number) => {
    setUnits(prev => prev.map(unit => {
      if (unit.id === id) {
        return { ...unit, isOccupied: true, startTime: Date.now() };
      }
      return unit;
    }));
  };

  const handleStop = (id: number) => {
    const unit = units.find(u => u.id === id);
    if (!unit || !unit.startTime) return;

    const endTime = Date.now();
    const durationMs = endTime - unit.startTime;
    const durationMinutes = Math.ceil(durationMs / 60000); 
    const cost = Math.ceil((durationMinutes / 60) * hourlyRate);

    const transaction: Transaction = {
      id: generateId(),
      unitName: unit.name,
      startTime: unit.startTime,
      endTime,
      durationMinutes,
      totalCost: cost,
      hourlyRateSnapshot: hourlyRate
    };

    setHistory(prev => [...prev, transaction]);
    setUnits(prev => prev.map(u => {
      if (u.id === id) {
        return { ...u, isOccupied: false, startTime: null };
      }
      return u;
    }));

    setModalData(transaction);
    setIsModalOpen(true);
  };

  const clearHistory = () => {
    if (confirm('Hapus riwayat transaksi hari ini?')) {
      setHistory([]);
    }
  };

  if (!isLoaded) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-emerald-500 font-mono">Memuat Sistem...</div>;

  return (
    <div className="min-h-screen bg-[#020617] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.15),rgba(0,0,0,0))] text-slate-200 font-sans selection:bg-emerald-500/30">
      
      {/* Background Grid Pattern */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(16, 185, 129, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 185, 129, 0.05) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      {/* Main Container */}
      <div className="relative z-10 container mx-auto px-4 max-w-7xl flex flex-col min-h-screen">
        
        {/* Header - Mobile optimized: Stacked on small, Row on md */}
        <header className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-6 mb-4 md:mb-8">
          <div className="flex items-center gap-4 justify-center md:justify-start">
            {/* Logo Section - Modified: Bigger, Transparent Background */}
            <div className="relative flex-shrink-0 group">
              <div className="absolute inset-0 bg-emerald-500 blur-2xl opacity-20 rounded-full group-hover:opacity-40 transition-opacity duration-500"></div>
              <Gamepad2 
                className="relative text-emerald-500 drop-shadow-[0_0_15px_rgba(16,185,129,0.6)] filter" 
                size={56} 
                strokeWidth={1.5}
              />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight uppercase italic drop-shadow-lg">DOOZETIME</h1>
              <p className="text-xs md:text-sm text-slate-400 font-medium tracking-wide">Sistem Billing Rental</p>
            </div>
          </div>

          {/* Quick Config - Full width on mobile for easier tapping */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:gap-4">
            <div className="glass-panel px-4 py-3 rounded-xl flex items-center gap-4 border-emerald-500/20 flex-grow justify-between sm:justify-start">
               <div className="flex items-center gap-3">
                 <div className="p-2 bg-slate-800/50 rounded-lg text-emerald-400">
                    <Settings size={18} />
                 </div>
                 <div className="flex flex-col">
                    <label className="text-[10px] uppercase font-bold text-slate-500 mb-0.5">Tarif / Jam</label>
                    <div className="flex items-center gap-1">
                      <span className="text-slate-400 text-sm font-medium">Rp</span>
                      <input
                        type="number"
                        inputMode="numeric"
                        value={hourlyRate}
                        onChange={(e) => setHourlyRate(Math.max(0, parseInt(e.target.value) || 0))}
                        className="bg-transparent border-none text-white font-mono font-bold text-lg w-24 focus:ring-0 p-0 placeholder-slate-600 focus:text-emerald-400 transition-colors"
                      />
                    </div>
                 </div>
               </div>
            </div>

            <button 
              onClick={() => setIsInfoOpen(true)}
              className="flex items-center justify-center gap-2 px-4 py-3 glass-panel rounded-xl text-slate-300 hover:text-white hover:border-emerald-500/50 transition-all border border-transparent group shadow-lg shadow-emerald-900/10 hover:shadow-emerald-900/30 active:scale-[0.98]"
            >
              <div className="bg-slate-800 p-1 rounded-full group-hover:bg-emerald-500/20 group-hover:text-emerald-400 transition-colors">
                 <HelpCircle size={18} />
              </div>
              <span className="text-sm font-bold uppercase tracking-wide">Panduan</span>
            </button>
          </div>
        </header>

        {/* Dashboard Summary Stats - Grid compact on mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
            <div className="glass-panel p-3 md:p-4 rounded-xl flex flex-col border-emerald-500/10">
                <div className="text-slate-500 text-[10px] md:text-xs font-bold uppercase mb-1 md:mb-2 flex items-center gap-2">
                    <Users size={14} className="text-emerald-500" /> Unit Aktif
                </div>
                <div className="text-xl md:text-2xl font-mono font-bold text-white truncate">
                    {activeUnitsCount} <span className="text-sm text-slate-500 font-sans font-normal">/ {units.length}</span>
                </div>
            </div>
             <div className="glass-panel p-3 md:p-4 rounded-xl flex flex-col border-emerald-500/10">
                <div className="text-slate-500 text-[10px] md:text-xs font-bold uppercase mb-1 md:mb-2 flex items-center gap-2">
                    <Wallet size={14} className="text-emerald-500" /> Pendapatan
                </div>
                <div className="text-xl md:text-2xl font-mono font-bold text-emerald-400 truncate">
                    {formatRupiah(todayRevenue).replace('Rp', '')}
                </div>
            </div>
             <div className="glass-panel p-3 md:p-4 rounded-xl flex flex-col border-emerald-500/10">
                <div className="text-slate-500 text-[10px] md:text-xs font-bold uppercase mb-1 md:mb-2 flex items-center gap-2">
                    <Zap size={14} className="text-emerald-500" /> Total Sesi
                </div>
                <div className="text-xl md:text-2xl font-mono font-bold text-emerald-300 truncate">
                    {history.length}
                </div>
            </div>
        </div>

        {/* Main Content Layout - Column on Mobile, Row on Desktop */}
        <div className="flex flex-col lg:flex-row gap-8 pb-12">
          
          {/* Left: Unit Grid */}
          <div className="flex-grow lg:w-2/3">
             <div className="flex items-center justify-between mb-4 md:mb-6">
                <h2 className="text-lg md:text-xl font-bold text-white flex items-center gap-2">
                    <span className="w-1.5 h-5 md:h-6 bg-emerald-500 rounded-sm skew-x-[-12deg] block"></span>
                    Kontrol Unit
                </h2>
             </div>
             
             <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">
              {units.map(unit => (
                <UnitCard
                  key={unit.id}
                  unit={unit}
                  hourlyRate={hourlyRate}
                  onStart={handleStart}
                  onStop={handleStop}
                />
              ))}
            </div>
          </div>

          {/* Right: History - Normal scroll on mobile, Sticky on Desktop */}
          <div className="lg:w-1/3 min-w-0 md:min-w-[320px]">
             <div className="flex items-center justify-between mb-4 md:mb-6 mt-4 lg:mt-0">
                <h2 className="text-lg md:text-xl font-bold text-white flex items-center gap-2">
                    <span className="w-1.5 h-5 md:h-6 bg-slate-500 rounded-sm skew-x-[-12deg] block"></span>
                    Aktivitas Terkini
                </h2>
             </div>
             
             {/* Sticky only on Large Screens */}
             <div className="h-auto lg:sticky lg:top-8 lg:h-[calc(100vh-150px)] lg:max-h-[600px]">
                <HistoryLog history={history} onClear={clearHistory} />
             </div>
          </div>

        </div>
        
        {/* Footer */}
        <footer className="mt-auto py-6 border-t border-slate-800/50 text-center">
            <p className="text-slate-600 text-[10px] md:text-xs font-medium">
                DOOZETIME SYSTEM &copy; {new Date().getFullYear()} &bull; PENYIMPANAN LOKAL AKTIF &bull; V2.1
            </p>
        </footer>

      </div>

      <BillingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        transaction={modalData} 
      />
      
      <InfoModal
        isOpen={isInfoOpen}
        onClose={() => setIsInfoOpen(false)}
      />
    </div>
  );
}

export default App;