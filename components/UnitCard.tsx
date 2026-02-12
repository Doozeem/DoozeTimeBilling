import React, { useEffect, useState } from 'react';
import { Unit } from '../types';
import { Play, Square, Clock, Monitor, DollarSign } from 'lucide-react';
import { formatDuration } from '../utils';

interface UnitCardProps {
  unit: Unit;
  hourlyRate: number;
  onStart: (id: number) => void;
  onStop: (id: number) => void;
}

const UnitCard: React.FC<UnitCardProps> = ({ unit, hourlyRate, onStart, onStop }) => {
  const [elapsedMs, setElapsedMs] = useState<number>(0);
  const [currentCost, setCurrentCost] = useState<number>(0);

  // Update timer every second if occupied
  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval>;

    if (unit.isOccupied && unit.startTime) {
      setElapsedMs(Date.now() - unit.startTime);
      intervalId = setInterval(() => {
        const now = Date.now();
        const diff = now - unit.startTime!;
        setElapsedMs(diff);
      }, 1000);
    } else {
      setElapsedMs(0);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [unit.isOccupied, unit.startTime]);

  // Calculate estimated cost
  useEffect(() => {
    if (unit.isOccupied) {
      const minutes = elapsedMs / 60000;
      const cost = Math.ceil(minutes * (hourlyRate / 60));
      setCurrentCost(cost);
    } else {
      setCurrentCost(0);
    }
  }, [elapsedMs, hourlyRate, unit.isOccupied]);

  return (
    <div 
      className={`
        group relative overflow-hidden rounded-xl border transition-all duration-500
        ${unit.isOccupied 
          ? 'bg-slate-900/90 border-emerald-500 shadow-[0_0_30px_-10px_rgba(16,185,129,0.4)]' 
          : 'bg-slate-900/40 border-slate-800 hover:border-emerald-500/50 hover:bg-slate-800/50 hover:shadow-lg'
        }
      `}
    >
      {/* Background decoration */}
      <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl transition-opacity duration-700 ${unit.isOccupied ? 'bg-emerald-600/30 opacity-100' : 'bg-slate-700/10 opacity-0 group-hover:opacity-100'}`}></div>

      <div className="p-4 md:p-5 flex flex-col h-full relative z-10">
        
        {/* Header Row */}
        <div className="flex justify-between items-start mb-4 md:mb-6">
          <div className="flex items-center gap-3">
            <div className={`
              p-2 md:p-2.5 rounded-lg transition-colors duration-300
              ${unit.isOccupied ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : 'bg-slate-800 text-slate-500 group-hover:text-emerald-500 group-hover:bg-slate-700'}
            `}>
              <Monitor size={18} className={`md:w-5 md:h-5 ${unit.isOccupied ? 'animate-pulse' : ''}`} />
            </div>
            <div>
              <h3 className="text-base md:text-lg font-bold text-white tracking-tight leading-tight">{unit.name}</h3>
              <span className={`text-[10px] font-bold tracking-wider uppercase ${unit.isOccupied ? 'text-emerald-400' : 'text-slate-500'}`}>
                {unit.isOccupied ? '● Sesi Aktif' : '○ Tersedia'}
              </span>
            </div>
          </div>
        </div>

        {/* Main Display Area */}
        <div className="flex-grow flex flex-col items-center justify-center py-2 mb-4">
          <div className={`
            font-mono text-4xl md:text-5xl font-medium tracking-tighter tabular-nums transition-colors duration-300
            ${unit.isOccupied ? 'text-emerald-50 drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'text-slate-700 group-hover:text-slate-500'}
          `}>
            {formatDuration(elapsedMs)}
          </div>
          
          {/* Live Stats Row */}
          <div className={`
            mt-4 flex items-center justify-center gap-4 px-4 py-1.5 rounded-full transition-all duration-500
            ${unit.isOccupied ? 'bg-emerald-950/40 border border-emerald-500/20 opacity-100' : 'opacity-0 translate-y-2'}
          `}>
            <div className="flex items-center gap-1.5">
              <DollarSign size={12} className="text-emerald-400" />
              <span className="text-emerald-200 font-mono text-xs md:text-sm font-bold">
                {currentCost.toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-auto">
          {unit.isOccupied ? (
            <button
              onClick={() => onStop(unit.id)}
              className="w-full flex items-center justify-center gap-2 py-3 md:py-3.5 rounded-lg bg-red-600 hover:bg-red-500 active:scale-[0.98] text-white font-bold transition-all shadow-lg shadow-red-900/40 border border-t-white/10"
            >
              <Square size={16} fill="currentColor" />
              <span className="tracking-wide text-sm md:text-base">SELESAI</span>
            </button>
          ) : (
            <button
              onClick={() => onStart(unit.id)}
              className="w-full flex items-center justify-center gap-2 py-3 md:py-3.5 rounded-lg bg-slate-800 hover:bg-emerald-600 text-slate-400 hover:text-black font-bold transition-all group-hover:shadow-lg group-hover:shadow-emerald-900/20 border border-slate-700 hover:border-emerald-500"
            >
              <Play size={16} fill="currentColor" />
              <span className="tracking-wide text-sm md:text-base">MULAI</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default UnitCard;