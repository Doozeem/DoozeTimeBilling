import React from 'react';
import { formatRupiah, formatDurationText } from '../utils';
import { Transaction } from '../types';
import { CheckCircle, X } from 'lucide-react';

interface BillingModalProps {
  isOpen: boolean;
  onClose: () => void;
  transaction: Transaction | null;
}

const BillingModal: React.FC<BillingModalProps> = ({ isOpen, onClose, transaction }) => {
  if (!isOpen || !transaction) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-emerald-500/20 rounded-xl shadow-[0_0_50px_-12px_rgba(16,185,129,0.3)] w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="bg-emerald-600/10 border-b border-emerald-500/20 p-6 flex flex-col items-center justify-center relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
          <div className="bg-emerald-500/20 p-3 rounded-full mb-3 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            <CheckCircle className="w-8 h-8 text-emerald-500" />
          </div>
          <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Sesi Selesai</h2>
          <p className="text-emerald-400 font-medium">{transaction.unitName}</p>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          
          <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg border border-slate-800">
            <span className="text-slate-400">Waktu Mulai</span>
            <span className="text-slate-200 font-mono">
              {new Date(transaction.startTime).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg border border-slate-800">
            <span className="text-slate-400">Waktu Selesai</span>
            <span className="text-slate-200 font-mono">
              {new Date(transaction.endTime).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg border border-slate-800">
            <span className="text-slate-400">Total Durasi</span>
            <span className="text-emerald-400 font-bold">
              {formatDurationText((transaction.durationMinutes * 60000))}
            </span>
          </div>

          <div className="my-4 border-t border-dashed border-slate-700"></div>

          <div className="flex flex-col gap-1">
            <span className="text-sm text-slate-500 text-center uppercase tracking-widest">Total Tagihan</span>
            <div className="text-4xl font-black text-center text-white tracking-tight drop-shadow-md">
              {formatRupiah(transaction.totalCost)}
            </div>
            <span className="text-xs text-slate-600 text-center">
              Tarif: {formatRupiah(transaction.hourlyRateSnapshot)} / Jam
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800">
          <button
            onClick={onClose}
            className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-black font-bold rounded-lg transition-all active:scale-[0.98] uppercase tracking-wide"
          >
            Tutup & Simpan
          </button>
        </div>
      </div>
    </div>
  );
};

export default BillingModal;