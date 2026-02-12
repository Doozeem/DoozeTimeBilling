import React from 'react';
import { X, Save, Clock, Calculator, ShieldCheck, Cpu, Store, CheckCircle2 } from 'lucide-react';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-emerald-500/20 rounded-2xl shadow-[0_0_50px_-12px_rgba(16,185,129,0.15)] w-full max-w-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-950/50 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500/10 p-2 rounded-lg text-emerald-500">
              <Cpu size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">Panduan DOOZETIME</h2>
              <p className="text-xs text-slate-500 font-mono uppercase">Sistem Billing Multi-Usaha</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-500 hover:text-white hover:bg-slate-800 p-2 rounded-full transition-all"
          >
            <X size={24} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto custom-scrollbar space-y-8 text-slate-300">
          
          {/* Section 1: Intro */}
          <section>
            <p className="leading-relaxed">
              <strong className="text-emerald-400">DOOZETIME</strong> adalah aplikasi billing universal berbasis web. Dirancang khusus untuk membantu operasional UMKM yang menghitung biaya layanan berdasarkan <strong>durasi waktu</strong>.
            </p>
          </section>

          {/* Section 2: Use Cases (UMKM Types) - NEW SECTION */}
          <section className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-5">
             <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
               <Store className="text-emerald-500" size={20} />
               Cocok Untuk Berbagai Usaha
             </h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
               {[
                 "Rental PS / Xbox / PC Gaming",
                 "Arena Biliar & Snooker",
                 "Sewa Lapangan (Futsal/Badminton)",
                 "Studio Musik & Ruang Karaoke",
                 "Sewa Mainan / Sepeda / Skuter",
                 "Co-working Space / Meeting Room",
                 "Terapi / Pijat Refleksi (Per Jam)",
                 "Sewa Kamera / Alat Fotografi"
               ].map((item, idx) => (
                 <div key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                   <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" />
                   <span>{item}</span>
                 </div>
               ))}
             </div>
          </section>

          {/* Section 3: Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/50 hover:border-emerald-500/30 transition-colors">
              <div className="flex items-center gap-3 mb-2 text-white">
                <Clock className="text-emerald-500" size={20} />
                <h3 className="font-bold">Timer Real-time</h3>
              </div>
              <p className="text-sm text-slate-500">
                Waktu berjalan akurat detik demi detik dengan indikator visual status unit.
              </p>
            </div>

            <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/50 hover:border-emerald-500/30 transition-colors">
              <div className="flex items-center gap-3 mb-2 text-white">
                <Calculator className="text-emerald-500" size={20} />
                <h3 className="font-bold">Hitung Otomatis</h3>
              </div>
              <p className="text-sm text-slate-500">
                Biaya dihitung proporsional per menit. Tidak perlu kalkulator manual.
              </p>
            </div>

            <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/50 hover:border-emerald-500/30 transition-colors">
              <div className="flex items-center gap-3 mb-2 text-white">
                <Save className="text-emerald-500" size={20} />
                <h3 className="font-bold">Anti-Reset</h3>
              </div>
              <p className="text-sm text-slate-500">
                Aman jika browser tertutup/refresh. Waktu tetap berjalan di latar belakang.
              </p>
            </div>

            <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/50 hover:border-emerald-500/30 transition-colors">
              <div className="flex items-center gap-3 mb-2 text-white">
                <ShieldCheck className="text-emerald-500" size={20} />
                <h3 className="font-bold">Privasi Data</h3>
              </div>
              <p className="text-sm text-slate-500">
                Data tersimpan lokal di perangkat Anda (Local Storage). Tanpa server luar.
              </p>
            </div>
          </div>

          {/* Section 4: How It Works */}
          <section className="bg-emerald-950/10 border border-emerald-500/10 rounded-xl p-5">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="bg-emerald-500 w-1.5 h-1.5 rounded-full"></span>
              Cara Penggunaan Singkat
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <span className="bg-slate-800 text-slate-400 w-6 h-6 rounded flex items-center justify-center font-mono text-xs flex-shrink-0">1</span>
                <span>Atur <strong>Harga Per Jam</strong> pada kolom input di bagian atas (Header).</span>
              </li>
              <li className="flex gap-3">
                <span className="bg-slate-800 text-slate-400 w-6 h-6 rounded flex items-center justify-center font-mono text-xs flex-shrink-0">2</span>
                <span>Klik tombol <strong>MULAI</strong> pada Unit (Meja/Ruang/Alat) yang digunakan pelanggan.</span>
              </li>
              <li className="flex gap-3">
                <span className="bg-slate-800 text-slate-400 w-6 h-6 rounded flex items-center justify-center font-mono text-xs flex-shrink-0">3</span>
                <span>Klik tombol <strong>SELESAI</strong> saat sesi berakhir. Total tagihan akan muncul otomatis.</span>
              </li>
            </ul>
          </section>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 rounded-b-2xl">
          <button 
            onClick={onClose}
            className="w-full bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-lg font-bold transition-colors"
          >
            Tutup Panduan
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;