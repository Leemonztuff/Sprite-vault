
import React from 'react';
import { SpriteAsset } from '../types';

interface SidebarProps {
  history: SpriteAsset[];
  onSelect: (url: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ history, onSelect }) => {
  return (
    <aside className="w-72 border-r border-slate-800 h-[calc(100vh-64px)] overflow-y-auto scroll-custom sidebar-glass p-4 hidden lg:block">
      <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 px-2">Outfit History</h2>
      
      <div className="space-y-3">
        {history.length === 0 ? (
          <div className="text-center py-10 px-4 border-2 border-dashed border-slate-800 rounded-xl">
            <i className="fa-solid fa-ghost text-slate-700 text-3xl mb-2"></i>
            <p className="text-xs text-slate-500">Your generated outfits will appear here.</p>
          </div>
        ) : (
          history.map((asset) => (
            <div 
              key={asset.id}
              onClick={() => onSelect(asset.url)}
              className="group cursor-pointer bg-slate-900 border border-slate-800 rounded-xl p-2 hover:border-indigo-500/50 transition-all hover:shadow-lg hover:shadow-indigo-500/5"
            >
              <div className="aspect-square w-full bg-slate-950 rounded-lg mb-2 overflow-hidden flex items-center justify-center relative">
                <img 
                  src={asset.url} 
                  alt={asset.prompt} 
                  className="max-w-[80%] max-h-[80%] pixel-art group-hover:scale-110 transition-transform"
                />
              </div>
              <p className="text-[10px] text-slate-400 truncate px-1">
                {asset.prompt}
              </p>
              <p className="text-[8px] text-slate-600 px-1 mt-0.5 font-mono">
                {new Date(asset.timestamp).toLocaleTimeString()}
              </p>
            </div>
          ))
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
