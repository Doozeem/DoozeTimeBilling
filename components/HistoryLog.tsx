import React from 'react';
import { Transaction } from '../types';
import { formatRupiah, formatDurationText } from '../utils';
import { History, Trash2, TrendingUp, Clock } from 'lucide-react';

interface HistoryLogProps {
  history: Transaction[];
  onClear: () => void;
}

const HistoryLog: React.FC<HistoryLogProps> = ({ history, onClear }) => {
  const sortedHistory = [...history].reverse();
  const todayTotal = history.reduce((acc, curr) => acc + curr.totalCost, 0);

  return (
    <div className="glass-panel rounded-xl overflow-hidden flex flex-col h-full border-slate-800 max-h-[500px] lg:max-h-none">
      {/* Header */}
      <div className="p-4 md:p-5 border-b border-slate-800/60 flex flex-wrap justify-between items-center gap-4 bg-slate-900/30">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500/10 p-2 rounded-lg text-emerald-500">
            <History size={20} />
          </div>
          <h3 className="text-base md:text-lg font-bold text-white tracking-tight">Riwayat Transaksi</h3>
        </div>
        
        <div className="flex items-center gap-3 ml-auto">
           {history.length > 0 && (
            <button 
                onClick={onClear}
                className="group flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-500 hover:text-red-400 hover:bg-red-950/30 transition-colors border border-transparent hover:border-red-900/50"
            >
                <Trash2 size={14} />
                <span>Hapus Data</span>
            </button>
            )}
        </div>
      </div>
      
      {/* Table Area */}
      <div className="overflow-x-auto custom-scrollbar flex-grow">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800/60 bg-slate-950/20 text-[10px] md:text-xs uppercase tracking-wider text-slate-500 font-bold">
              <th className="px-4 py-3 md:px-6 md:py-4 whitespace-nowrap">Unit</th>
              <th className="px-4 py-3 md:px-6 md:py-4 whitespace-nowrap">Waktu</th>
              <th className="px-4 py-3 md:px-6 md:py-4 whitespace-nowrap text-center">Durasi</th>
              <th className="px-4 py-3 md:px-6 md:py-4 whitespace-nowrap text-right">Biaya</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/40 text-xs md:text-sm">
            {sortedHistory.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center justify-center gap-3 opacity-30">
                    <Clock size={40} className="text-slate-600" />
                    <span className="text-sm md:text-base text-slate-500">Belum ada transaksi tercatat</span>
                  </div>
                </td>
              </tr>
            ) : (
              sortedHistory.map((item) => (
                <tr key={item.id} className="group hover:bg-slate-800/30 transition-colors">
                  <td className="px-4 py-3 md:px-6 md:py-4 font-medium text-slate-200">
                    <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-emerald-500"></span>
                        {item.unitName}
                    </div>
                  </td>
                  <td className="px-4 py-3 md:px-6 md:py-4 text-slate-400 font-mono text-[10px] md:text-xs whitespace-nowrap">
                    {new Date(item.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} 
                    <span className="mx-1 md:mx-2 text-slate-600">→</span>
                    {new Date(item.endTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </td>
                  <td className="px-4 py-3 md:px-6 md:py-4 text-slate-300 text-center">
                    <span className="px-2 py-1 rounded bg-slate-800/50 border border-slate-700/50 text-[10px] md:text-xs whitespace-nowrap">
                        {formatDurationText(item.durationMinutes * 60000)}
                    </span>
                  </td>
                  <td className="px-4 py-3 md:px-6 md:py-4 text-right">
                    <span className="font-mono font-bold text-emerald-400">{formatRupiah(item.totalCost)}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      {/* Footer Total */}
      <div className="mt-auto border-t border-slate-800/60 bg-slate-950/30 p-4 flex justify-between items-center">
        <span className="text-xs md:text-sm text-slate-500 font-medium">Total Pendapatan</span>
        <div className="flex items-center gap-2">
            <TrendingUp size={16} className="text-emerald-500" />
            <span className="text-lg md:text-xl font-bold text-white tracking-tight">{formatRupiah(todayTotal)}</span>
        </div>
      </div>
    </div>
  );
};

export default HistoryLog;