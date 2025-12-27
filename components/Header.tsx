
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 sidebar-glass sticky top-0 z-[100]">
      <div className="flex items-center gap-4">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative w-10 h-10 bg-slate-900 border border-slate-700 rounded-lg flex items-center justify-center shadow-2xl">
            <i className="fa-solid fa-microchip text-indigo-500 text-xl animate-pulse"></i>
          </div>
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl font-black tracking-tighter leading-none flex items-center gap-2">
            SPRITEFORGE <span className="text-indigo-500">INDUSTRIAL</span>
            <span className="text-[8px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-1.5 py-0.5 rounded uppercase tracking-widest font-mono">v0.2.5</span>
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[9px] text-slate-500 font-mono tracking-widest uppercase">Deterministic Sprite Engine</span>
            <span className="flex gap-0.5">
              <span className="w-1 h-1 rounded-full bg-green-500 shadow-[0_0_5px_rgba(34,197,94,1)]"></span>
              <span className="w-1 h-1 rounded-full bg-green-500/30"></span>
              <span className="w-1 h-1 rounded-full bg-green-500/10"></span>
            </span>
          </div>
        </div>
      </div>
      
      <nav className="hidden md:flex items-center gap-8">
        <div className="flex gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[8px] font-black text-slate-600 uppercase tracking-tighter">System Load</span>
            <span className="text-[10px] font-mono text-slate-400">OPTIMAL 0.4ms</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[8px] font-black text-slate-600 uppercase tracking-tighter">Security Gate</span>
            <span className="text-[10px] font-mono text-green-500/80">PIXELGUARD ON</span>
          </div>
        </div>
        <div className="h-8 w-px bg-slate-800"></div>
        <button className="group relative px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-white transition-all shadow-lg shadow-indigo-600/20 active:scale-95 overflow-hidden">
          <span className="relative z-10 flex items-center gap-2">
            <i className="fa-solid fa-sliders text-xs"></i> Control Panel
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        </button>
      </nav>
    </header>
  );
};

export default Header;
