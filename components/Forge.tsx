
import React, { useState, useRef } from 'react';
import { generateOutfit } from '../services/geminiService';
import { OutfitCategory, ForgeMode } from '../types';

interface ForgeProps {
  onGenerated: (url: string, prompt: string) => void;
  baseSprite: string | null;
  setBaseSprite: (url: string) => void;
}

const Forge: React.FC<ForgeProps> = ({ onGenerated, baseSprite, setBaseSprite }) => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [category, setCategory] = useState<OutfitCategory>(OutfitCategory.FANTASY);
  const [mode, setMode] = useState<ForgeMode>(ForgeMode.DRAFT);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const presets = [
    { name: "Slayer", prompt: "Outfit: Heavy obsidian plate armor, glowing runes\nBoots: Reinforced iron sabatons\nGloves: Clawed metal gauntlets\nExtras: Tattered battle-worn cape" },
    { name: "Sniper", prompt: "Outfit: Tactical camo ghillie suit, utility vest\nBoots: Combat stealth boots\nGloves: Precision grip gloves\nExtras: Night-vision goggles on head" },
    { name: "Nobility", prompt: "Outfit: Imperial velvet tunic, gold brocade\nBoots: Silk embroidered slippers\nGloves: White lace gloves\nExtras: Jewel-encrusted belt" }
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) setBaseSprite(event.target.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleForge = async () => {
    if (!baseSprite) return alert("System Alert: Character Identity Anchor missing.");
    if (!prompt.trim()) return alert("System Alert: Outfit declaration empty.");

    if (mode === ForgeMode.MASTER && window.aistudio) {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) await window.aistudio.openSelectKey();
    }

    setIsGenerating(true);
    try {
      const resultUrl = await generateOutfit(baseSprite, prompt, category, mode);
      onGenerated(resultUrl, prompt);
    } catch (err: any) {
      alert("PIXELGUARD Error: Structural deviation too high or network timeout.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* COL 1: Input & Visualizer (7 units) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none font-mono text-xs">HASH_VERIFIED</div>
            <label className="block text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em] mb-6 flex items-center">
              <span className="w-12 h-px bg-indigo-500 mr-4"></span> [ANCHOR_01] Identity Source
            </label>
            
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-full md:w-64 aspect-square">
                {!baseSprite ? (
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-full rounded-2xl border-2 border-dashed border-slate-800 hover:border-indigo-500 hover:bg-indigo-500/5 transition-all flex flex-col items-center justify-center cursor-pointer p-4 text-center group bg-slate-950/40"
                  >
                    <i className="fa-solid fa-cloud-arrow-up text-2xl text-slate-700 group-hover:text-indigo-500 mb-3"></i>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Load Source Sprite</p>
                  </div>
                ) : (
                  <div className="relative w-full h-full bg-slate-950 rounded-2xl overflow-hidden flex items-center justify-center border border-slate-800 shadow-inner group">
                    <img src={baseSprite} className="max-w-[80%] max-h-[80%] pixel-art drop-shadow-[0_0_15px_rgba(99,102,241,0.2)] z-10" alt="Base" />
                    <button onClick={() => setBaseSprite(null)} className="absolute top-4 right-4 w-10 h-10 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl transition-all flex items-center justify-center border border-red-500/20 z-20 shadow-lg">
                      <i className="fa-solid fa-trash-can"></i>
                    </button>
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-4 font-mono">
                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800">
                  <h4 className="text-[9px] font-black text-slate-500 uppercase mb-2">Contour Hash Matrix</h4>
                  <div className="grid grid-cols-4 gap-1 opacity-40">
                    {[...Array(16)].map((_, i) => (
                      <div key={i} className={`h-1 rounded-full ${baseSprite ? 'bg-indigo-500' : 'bg-slate-800'}`}></div>
                    ))}
                  </div>
                  <p className="text-[8px] text-slate-700 mt-2 uppercase">
                    {baseSprite ? "Mask Lock: Active (99.8% Match Required)" : "Waiting for identity vector..."}
                  </p>
                </div>
                <div className="flex gap-3">
                   <div className="flex-1 p-3 bg-indigo-500/5 rounded-xl border border-indigo-500/20">
                      <span className="block text-[8px] text-indigo-400 uppercase font-black">PIXELGUARD™</span>
                      <span className="text-[10px] text-slate-300 font-bold">{baseSprite ? 'STATUS: ARMED' : 'STATUS: IDLE'}</span>
                   </div>
                   <div className="flex-1 p-3 bg-slate-950 rounded-xl border border-slate-800">
                      <span className="block text-[8px] text-slate-500 uppercase font-black">PALETTE</span>
                      <span className="text-[10px] text-slate-300 font-bold">LOCKED</span>
                   </div>
                </div>
              </div>
            </div>
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
          </div>

          <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl relative">
            <div className="flex items-center justify-between mb-6">
              <label className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em] flex items-center">
                <span className="w-12 h-px bg-indigo-500 mr-4"></span> [EVOLVE_02] Outfit Block
              </label>
              <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
                {(Object.keys(ForgeMode) as Array<keyof typeof ForgeMode>).map(m => (
                  <button 
                    key={m}
                    onClick={() => setMode(ForgeMode[m])}
                    className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${mode === ForgeMode[m] ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-600 hover:text-slate-400'}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-6 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono transition-all h-40 scroll-custom placeholder-slate-800"
              placeholder="Inject outfit parameters here..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />

            <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-3">
              {Object.values(OutfitCategory).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`text-[9px] py-3 rounded-xl border font-black uppercase tracking-widest transition-all ${
                    category === cat 
                    ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400' 
                    : 'bg-slate-950 border-slate-800 text-slate-600 hover:border-slate-700'
                  }`}
                >
                  {cat.split(') ')[1]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* COL 2: Status & Forge Button (5 units) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 shadow-inner h-full flex flex-col">
            <h3 className="text-[10px] font-black text-slate-600 mb-8 uppercase tracking-[0.4em] text-center">Neural Workflow Status</h3>
            
            <div className="flex-1 space-y-10">
              <StatusStep icon="fa-fingerprint" label="ID Anchor Alignment" status={baseSprite ? "SUCCESS" : "WAITING"} active={!!baseSprite} />
              <StatusStep icon="fa-wave-square" label="Silhouette Frequency" status={baseSprite ? "SYNCED" : "IDLE"} active={!!baseSprite} />
              <StatusStep icon="fa-shield-halved" label="PIXELGUARD™ Verification" status={isGenerating ? "SCANNING" : "ARMED"} active={true} />
              <StatusStep icon="fa-palette" label="Harmonizer Substrate" status="READY" active={true} />
            </div>

            <button
              onClick={handleForge}
              disabled={isGenerating}
              className={`w-full mt-12 py-6 rounded-2xl font-black uppercase tracking-[0.3em] text-xs flex items-center justify-center gap-4 transition-all shadow-2xl group border-2 ${
                isGenerating
                ? 'bg-slate-900 text-slate-700 border-slate-800'
                : mode === ForgeMode.MASTER
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-400/50 shadow-indigo-500/40 active:scale-95'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700 active:scale-95'
              }`}
            >
              {isGenerating ? (
                <>
                  <i className="fa-solid fa-atom animate-spin text-lg"></i>
                  Synchronizing Matrix...
                </>
              ) : (
                <>
                  <i className="fa-solid fa-hammer text-lg group-hover:rotate-12 transition-transform"></i>
                  {baseSprite ? `Ignite ${mode} Forge` : 'Anchor Required'}
                </>
              )}
            </button>
          </div>

          <div className="p-6 bg-indigo-600/5 border border-indigo-500/20 rounded-3xl flex items-center gap-4">
             <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/30">
                <i className="fa-solid fa-bolt text-indigo-400"></i>
             </div>
             <div>
                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-tighter">Engine Tip</p>
                <p className="text-[9px] text-slate-500 font-medium">Use specific materials (obsidian, silk, leather) for better PIXELGUARD texture rendering.</p>
             </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-2">
         {presets.map(p => (
           <button 
             key={p.name}
             onClick={() => setPrompt(p.prompt)}
             className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-[9px] font-black text-slate-500 hover:text-indigo-400 hover:border-indigo-500/50 transition-all uppercase tracking-widest"
           >
             + Load Preset: {p.name}
           </button>
         ))}
      </div>
    </div>
  );
};

const StatusStep = ({ icon, label, status, active }: { icon: string, label: string, status: string, active: boolean }) => (
  <div className={`flex items-center gap-5 transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-20'}`}>
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border-2 ${status === "SUCCESS" || status === "SYNCED" ? 'bg-green-500/10 border-green-500/30 text-green-500 shadow-[0_0_15px_rgba(34,197,94,0.2)]' : 'bg-slate-900 border-slate-800 text-slate-600'}`}>
      <i className={`fa-solid ${icon} text-lg`}></i>
    </div>
    <div className="flex-1">
      <h5 className="text-[10px] font-black text-slate-300 font-mono tracking-tighter uppercase">{label}</h5>
      <p className={`text-[9px] font-black font-mono ${status === "SUCCESS" || status === "SYNCED" || status === "ARMED" ? 'text-green-500/60' : status === "SCANNING" ? 'text-indigo-500 animate-pulse' : 'text-slate-700'}`}>
        {status}
      </p>
    </div>
  </div>
);

export default Forge;
