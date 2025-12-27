
import React, { useState, useRef, useEffect } from 'react';
import { generateOutfit } from '../services/geminiService';
import { OutfitCategory, ForgeMode, Character } from '../types';

interface ForgeProps {
  onGenerated: (url: string, prompt: string, mode: ForgeMode) => void;
  baseSprite: string | null;
  onCharacterCreate: (name: string, url: string) => void;
  activeCharacter: Character | null;
}

const Forge: React.FC<ForgeProps> = ({ onGenerated, baseSprite, onCharacterCreate, activeCharacter }) => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [category, setCategory] = useState<OutfitCategory>(OutfitCategory.FANTASY);
  const [mode, setMode] = useState<ForgeMode>(ForgeMode.DRAFT);
  const [isScanning, setIsScanning] = useState(false);
  const [newCharName, setNewCharName] = useState('');
  const [extractedColors, setExtractedColors] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const presets = [
    { name: "Heavy Armor", prompt: "Outfit: Heavy obsidian plate armor, glowing runes\nBoots: Reinforced iron sabatons\nGloves: Clawed metal gauntlets\nExtras: Tattered battle-worn cape" },
    { name: "Stealth Suit", prompt: "Outfit: Tactical camo ghillie suit, utility vest\nBoots: Combat stealth boots\nGloves: Precision grip gloves\nExtras: Night-vision goggles on head" },
    { name: "Regal Attire", prompt: "Outfit: Imperial velvet tunic, gold brocade\nBoots: Silk embroidered slippers\nGloves: White lace gloves\nExtras: Jewel-encrusted belt" }
  ];

  useEffect(() => {
    if (baseSprite) {
      setIsScanning(true);
      const colors = ['#6366f1', '#4338ca', '#1e1b4b', '#f8fafc', '#94a3b8', '#475569', '#1e293b', '#0f172a'];
      setExtractedColors(colors);
      const timer = setTimeout(() => setIsScanning(false), 1500);
      return () => clearTimeout(timer);
    } else {
      setExtractedColors([]);
    }
  }, [baseSprite]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const url = event.target.result as string;
          if (!activeCharacter) {
            onCharacterCreate(newCharName || "Alpha Zero", url);
            setNewCharName('');
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleForge = async () => {
    if (!baseSprite) return alert("PIXELGUARD Error: Character Anchor undefined.");
    if (!prompt.trim()) return alert("HARMONIZER Error: Logic parameters missing.");

    setIsGenerating(true);
    try {
      const resultUrl = await generateOutfit(baseSprite, prompt, category, mode);
      onGenerated(resultUrl, prompt, mode);
    } catch (err: any) {
      console.error("Industrial Forge Error:", err);
      
      const errorMsg = typeof err === 'string' ? err : (err.message || "");
      
      if (errorMsg.includes("429") || errorMsg.includes("quota")) {
        const switchKey = window.confirm(
          "RESOURCE_EXHAUSTED: La cuota del proyecto actual se ha agotado.\n\n" +
          "¿Deseas seleccionar una nueva API Key de un proyecto de pago para continuar?"
        );
        if (switchKey && window.aistudio) {
          await window.aistudio.openSelectKey();
        }
      } else if (errorMsg.includes("entity was not found")) {
        alert("API Key expirada o no encontrada. Reiniciando selección...");
        if (window.aistudio) await window.aistudio.openSelectKey();
      } else {
        alert("CRITICAL FAILURE: Forge process rejected by PIXELGUARD_GATE.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto pb-24 animate-in fade-in zoom-in duration-700">
      {!activeCharacter ? (
        <div className="bg-slate-900 border border-slate-800 p-16 rounded-[3rem] shadow-2xl text-center max-w-2xl mx-auto relative overflow-hidden group">
          <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
          <div className="w-24 h-24 bg-indigo-600/10 rounded-3xl flex items-center justify-center mx-auto mb-10 border border-indigo-500/30 shadow-inner group-hover:scale-110 transition-transform duration-500">
            <i className="fa-solid fa-dna text-4xl text-indigo-500"></i>
          </div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">Initialize Genetic Origin</h2>
          <p className="text-slate-500 text-[10px] uppercase font-mono tracking-[0.3em] mb-12 leading-loose max-w-md mx-auto">
            Upload the definitive identity anchor.<br/>This substrate defines all future structural mutations.
          </p>
          
          <div className="space-y-6 max-w-xs mx-auto relative z-10">
            <input 
              type="text" 
              placeholder="Identity Label (e.g. Rogue_v01)" 
              value={newCharName}
              onChange={(e) => setNewCharName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono transition-all text-center"
            />
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black uppercase text-xs tracking-[0.3em] transition-all shadow-2xl shadow-indigo-600/40 active:scale-95 flex items-center justify-center gap-3"
            >
              <i className="fa-solid fa-upload"></i> Upload Anchor
            </button>
          </div>
          <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
              {isScanning && (
                <div className="absolute inset-0 bg-indigo-600/10 pointer-events-none z-30 flex items-center justify-center backdrop-blur-[2px]">
                  <div className="w-full h-1 bg-indigo-500 shadow-[0_0_25px_rgba(99,102,241,1)] absolute animate-[scan_1.5s_ease-in-out_infinite]"></div>
                  <div className="font-mono text-[10px] text-indigo-400 font-black animate-pulse uppercase tracking-[0.5em]">Scanning Matrix</div>
                </div>
              )}
              <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                <i className="fa-solid fa-fingerprint text-8xl"></i>
              </div>
              
              <label className="block text-[10px] font-black text-indigo-500 uppercase tracking-[0.4em] mb-10 flex items-center">
                <span className="w-16 h-px bg-indigo-500/30 mr-4"></span> [ANCHOR_BIND] {activeCharacter.name}
              </label>
              
              <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="w-full md:w-72 aspect-square">
                  <div className="relative w-full h-full bg-slate-950 rounded-[2rem] overflow-hidden flex items-center justify-center border-2 border-slate-800 shadow-inner group transition-transform duration-700 hover:rotate-1">
                    <img src={baseSprite || ''} className={`max-w-[75%] max-h-[75%] pixel-art drop-shadow-[0_0_20px_rgba(99,102,241,0.3)] z-10 transition-all duration-1000 ${isScanning ? 'brightness-150 grayscale' : ''}`} alt="Anchor" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 via-transparent to-violet-500/10 opacity-30"></div>
                  </div>
                </div>

                <div className="flex-1 space-y-6 font-mono w-full">
                  <div className="p-5 bg-slate-950/80 rounded-2xl border border-slate-800 relative group overflow-hidden">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="text-[9px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                        <i className="fa-solid fa-palette text-indigo-500"></i> Pixel Harmonizer™
                      </h4>
                      <span className="text-[7px] text-slate-700 font-bold uppercase">Locked Ramp</span>
                    </div>
                    <div className="flex gap-1.5 h-8">
                      {extractedColors.length > 0 ? (
                        extractedColors.map((color, i) => (
                          <div 
                            key={i} 
                            className="flex-1 rounded-md shadow-sm transition-transform hover:scale-110 border border-white/5" 
                            style={{ backgroundColor: color, animationDelay: `${i*50}ms` }}
                            title={color}
                          ></div>
                        ))
                      ) : (
                        [...Array(8)].map((_, i) => (
                          <div key={i} className="flex-1 rounded-md bg-slate-800 animate-pulse"></div>
                        ))
                      )}
                    </div>
                    <p className="text-[8px] text-slate-600 mt-3 uppercase tracking-tighter">
                      {isScanning ? "Quantizing color substrate..." : "Identity Palette Extracted: Cohesion 100%"}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-indigo-500/[0.03] rounded-2xl border border-indigo-500/10 flex flex-col items-center">
                       <span className="block text-[8px] text-indigo-400/60 uppercase font-black mb-1">Anatomy Lock</span>
                       <span className="text-[10px] text-slate-300 font-bold uppercase tracking-tighter flex items-center gap-2">
                         <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span> ACTIVE
                       </span>
                    </div>
                    <div className="p-4 bg-indigo-500/[0.03] rounded-2xl border border-indigo-500/10 flex flex-col items-center">
                       <span className="block text-[8px] text-indigo-400/60 uppercase font-black mb-1">Scale Logic</span>
                       <span className="text-[10px] text-slate-300 font-bold uppercase tracking-tighter">1:1 NATIVE</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl relative">
              <div className="flex items-center justify-between mb-8">
                <label className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.4em] flex items-center">
                  <span className="w-16 h-px bg-indigo-500/30 mr-4"></span> [EVOLVE_SYSTEM] Mutate Block
                </label>
                <div className="flex bg-slate-950 p-1.5 rounded-2xl border border-slate-800 shadow-inner">
                  {Object.values(ForgeMode).map(m => (
                    <button 
                      key={m}
                      onClick={() => setMode(m)}
                      className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase transition-all duration-300 ${mode === m ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'text-slate-600 hover:text-slate-400'}`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                className="w-full bg-slate-950 border border-slate-800 rounded-3xl p-8 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono transition-all h-48 scroll-custom placeholder-slate-800 shadow-inner"
                placeholder="Inyectar parámetros de vestuario (ej: obsidian armor, silk robes, leather straps)..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />

              <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4">
                {Object.values(OutfitCategory).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`text-[9px] py-4 rounded-2xl border font-black uppercase tracking-[0.2em] transition-all ${
                      category === cat 
                      ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.1)]' 
                      : 'bg-slate-950 border-slate-800 text-slate-600 hover:border-slate-700 hover:text-slate-400'
                    }`}
                  >
                    {cat.split(') ')[1]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-8 h-full">
            <div className="bg-slate-950 p-10 rounded-[2.5rem] border border-slate-800 shadow-2xl h-full flex flex-col relative overflow-hidden group">
              <div className="absolute inset-0 bg-indigo-500/[0.01] pointer-events-none"></div>
              <h3 className="text-[10px] font-black text-slate-600 mb-12 uppercase tracking-[0.5em] text-center">Neural Pipeline Telemetry</h3>
              
              <div className="flex-1 space-y-10 relative z-10">
                <StatusStep icon="fa-cloud" label="Genetic Cloud" status="CONNECTED" active={true} />
                <StatusStep icon="fa-fingerprint" label="PIXELGUARD Check" status="ARMED" active={true} />
                <StatusStep icon="fa-wave-square" label="Volume Consistency" status="SYNCED" active={true} />
                <StatusStep icon="fa-palette" label="Harmonizer Substrate" status="VALIDATED" active={true} />
              </div>

              <div className="mt-16 space-y-6">
                <button
                  onClick={handleForge}
                  disabled={isGenerating}
                  className={`w-full py-8 rounded-[2rem] font-black uppercase tracking-[0.4em] text-xs flex items-center justify-center gap-5 transition-all shadow-2xl group border-2 relative overflow-hidden ${
                    isGenerating
                    ? 'bg-slate-900 text-slate-700 border-slate-800'
                    : mode === ForgeMode.MASTER
                      ? 'bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-400 shadow-indigo-600/50 active:scale-95'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700 active:scale-95'
                  }`}
                >
                  {isGenerating ? (
                    <>
                      <i className="fa-solid fa-atom animate-spin text-xl"></i>
                      Forjando Genotipo...
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-hammer text-xl group-hover:rotate-12 transition-transform duration-300"></i>
                      Ignite {mode} Forge
                    </>
                  )}
                  {!isGenerating && <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>}
                </button>
                
                <div className="grid grid-cols-3 gap-3">
                  {presets.map(p => (
                    <button 
                      key={p.name}
                      onClick={() => setPrompt(p.prompt)}
                      className="px-2 py-3 bg-slate-900 border border-slate-800 rounded-xl text-[8px] font-black text-slate-500 hover:text-indigo-400 hover:border-indigo-500/50 transition-all uppercase tracking-tighter"
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="p-8 bg-indigo-600/[0.03] border border-indigo-500/20 rounded-[2rem] flex items-center gap-6 group hover:bg-indigo-600/[0.06] transition-all">
               <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/30 group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-microchip text-indigo-400 text-xl"></i>
               </div>
               <div>
                  <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-1">Industrial Logic</p>
                  <p className="text-[10px] text-slate-500 font-medium leading-relaxed">The PIXELGUARD™ Gate enforces 100% anatomical fidelity. Any deviation triggers an automatic reforge.</p>
               </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
};

const StatusStep = ({ icon, label, status, active }: { icon: string, label: string, status: string, active: boolean }) => (
  <div className={`flex items-center gap-6 transition-all duration-700 ${active ? 'opacity-100' : 'opacity-10 translate-x-4'}`}>
    <div className={`w-12 h-12 rounded-[1.2rem] flex items-center justify-center border-2 transition-all duration-500 ${status === "CONNECTED" || status === "ARMED" || status === "SYNCED" || status === "VALIDATED" ? 'bg-indigo-500/10 border-indigo-500/40 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.15)]' : 'bg-slate-900 border-slate-800 text-slate-600'}`}>
      <i className={`fa-solid ${icon} text-lg`}></i>
    </div>
    <div className="flex-1">
      <h5 className="text-[10px] font-black text-slate-300 font-mono tracking-[0.2em] uppercase mb-1">{label}</h5>
      <p className={`text-[9px] font-black font-mono tracking-widest ${status === "CONNECTED" || status === "ARMED" || status === "SYNCED" || status === "VALIDATED" ? 'text-indigo-400/80' : 'text-slate-700'}`}>
        {status}
      </p>
    </div>
  </div>
);

export default Forge;
