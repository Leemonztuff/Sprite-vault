
import React from 'react';
import { Character, SpriteVersion } from '../types';

interface SidebarProps {
  characters: Character[];
  activeCharacter: Character | null;
  setActiveCharacter: (char: Character) => void;
  versions: SpriteVersion[];
  onSelect: (url: string) => void;
  onNewCharacter: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  characters, 
  activeCharacter, 
  setActiveCharacter, 
  versions, 
  onSelect,
  onNewCharacter 
}) => {
  return (
    <aside className="w-80 border-r border-slate-800 h-[calc(100vh-64px)] overflow-hidden flex flex-col sidebar-glass hidden lg:flex">
      
      {/* Character DNA Hub */}
      <div className="p-6 border-b border-slate-800 bg-slate-950/40">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Identity Anchors</h2>
          <button 
            onClick={onNewCharacter}
            className="w-7 h-7 rounded-lg bg-indigo-600/10 border border-indigo-500/30 text-indigo-500 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all shadow-lg shadow-indigo-500/5"
          >
            <i className="fa-solid fa-plus text-xs"></i>
          </button>
        </div>
        
        <div className="flex gap-3 overflow-x-auto pb-2 scroll-custom scroll-smooth">
          {characters.length === 0 && (
            <div className="w-full py-2 text-center text-[8px] text-slate-600 uppercase font-mono tracking-widest border border-dashed border-slate-800 rounded-lg">
              No Data Ingested
            </div>
          )}
          {characters.map(char => (
            <div 
              key={char.id}
              onClick={() => setActiveCharacter(char)}
              className={`flex-shrink-0 w-14 h-14 rounded-2xl border-2 transition-all cursor-pointer overflow-hidden flex items-center justify-center bg-slate-900 group relative ${activeCharacter?.id === char.id ? 'border-indigo-500 shadow-xl shadow-indigo-500/30 scale-105' : 'border-slate-800 opacity-40 hover:opacity-100 hover:border-slate-700'}`}
            >
              <img src={char.baseSpriteUrl} className="max-w-[70%] max-h-[70%] pixel-art drop-shadow-forge" alt={char.name} />
              {activeCharacter?.id === char.id && (
                <div className="absolute inset-x-0 bottom-0 h-1 bg-indigo-500"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Genetic Tree Visualization */}
      <div className="flex-1 overflow-y-auto p-6 scroll-custom space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Genetic Lineage</h2>
          <span className="px-2 py-0.5 bg-slate-900 rounded border border-slate-800 text-[8px] font-mono text-slate-400">
            GEN_{versions.length}
          </span>
        </div>
        
        {versions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-8 bg-slate-950/20 border border-slate-800/50 rounded-3xl">
            <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center mb-4 border border-slate-800 group transition-all">
              <i className="fa-solid fa-dna text-slate-700 text-2xl group-hover:text-indigo-500 group-hover:rotate-45 transition-all duration-700"></i>
            </div>
            <p className="text-[9px] text-slate-500 uppercase font-bold text-center leading-relaxed tracking-[0.2em]">
              The forge is cold.<br/><span className="text-slate-700">Sequence an outfit to begin.</span>
            </p>
          </div>
        ) : (
          <div className="space-y-4 relative">
            <div className="absolute left-[19px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-indigo-500/50 via-slate-800 to-transparent"></div>
            
            {versions.map((v, index) => (
              <div 
                key={v.id}
                onClick={() => onSelect(v.url)}
                className="relative pl-10 group cursor-pointer transition-all hover:translate-x-1"
              >
                {/* Genetic Node */}
                <div className={`absolute left-[14px] top-5 w-3 h-3 rounded-full border-2 border-slate-950 z-10 transition-all duration-500 ${index === 0 ? 'bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.8)]' : 'bg-slate-700 group-hover:bg-indigo-400'}`}></div>
                
                <div className={`p-4 bg-slate-900 border transition-all duration-300 rounded-2xl group-hover:bg-slate-800/80 ${index === 0 ? 'border-indigo-500/40 bg-indigo-500/[0.03]' : 'border-slate-800 hover:border-slate-700 shadow-sm'}`}>
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-slate-950 rounded-xl overflow-hidden flex items-center justify-center relative shadow-inner border border-slate-800">
                      <img src={v.url} className="max-w-[85%] max-h-[85%] pixel-art transform group-hover:scale-125 transition-transform duration-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-[8px] font-black uppercase tracking-widest ${index === 0 ? 'text-indigo-400' : 'text-slate-500'}`}>
                          {index === 0 ? 'Current Mutation' : `Iteration ${versions.length - index}`}
                        </span>
                        <span className="text-[7px] font-mono text-slate-700 uppercase">{v.mode}</span>
                      </div>
                      <p className="text-[10px] text-slate-300 truncate font-mono mb-2 group-hover:text-white transition-colors">{v.prompt}</p>
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-px bg-slate-800"></span>
                        <span className="text-[7px] text-slate-600 font-mono uppercase tracking-tighter">
                          {new Date(v.createdAt).toLocaleDateString()} // {new Date(v.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Industrial Substrate Monitor */}
      <div className="p-6 bg-slate-950/60 border-t border-slate-800">
         <div className="flex items-center justify-between text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">
            <span className="flex items-center gap-2">
              <i className="fa-solid fa-hard-drive text-indigo-500/50"></i>
              Storage Core
            </span>
            <span className="text-slate-400">{versions.length} / 100 Assets</span>
         </div>
         <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
            <div 
              className="h-full bg-gradient-to-r from-indigo-600 to-violet-600 transition-all duration-1000" 
              style={{ width: `${Math.min(versions.length, 100)}%` }}
            ></div>
         </div>
         <p className="text-[7px] text-slate-700 mt-2 font-mono uppercase tracking-widest text-right">Optimization Active: 98% Efficiency</p>
      </div>
    </aside>
  );
};

export default Sidebar;
