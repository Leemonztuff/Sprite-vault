
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 sidebar-glass sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <i className="fa-solid fa-microchip text-white text-xl"></i>
        </div>
        <div className="flex flex-col -gap-1">
          <h1 className="text-xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            SPRITEFORGE <span className="text-indigo-500">RPG</span>
          </h1>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-slate-500 font-mono tracking-widest leading-none">V0.2 MODULAR ENGINE</span>
            <span className="w-1 h-1 rounded-full bg-green-500"></span>
          </div>
        </div>
      </div>
      
      <nav className="hidden md:flex items-center gap-6">
        <a href="#" className="text-[10px] font-black text-slate-400 hover:text-white transition-colors uppercase tracking-[0.2em]">Neural Stack</a>
        <a href="#" className="text-[10px] font-black text-slate-400 hover:text-white transition-colors uppercase tracking-[0.2em]">Diagnostics</a>
        <button className="px-5 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-300 transition-all active:scale-95">
          <i className="fa-solid fa-gear mr-2 text-indigo-500"></i> Engine Config
        </button>
      </nav>
    </header>
  );
};

export default Header;
