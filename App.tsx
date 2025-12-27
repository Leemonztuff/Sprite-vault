
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Forge from './components/Forge';
import { SpriteAsset } from './types';

const App: React.FC = () => {
  const [history, setHistory] = useState<SpriteAsset[]>([]);
  const [baseSprite, setBaseSprite] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Carga el historial desde localStorage al montar el componente
  useEffect(() => {
    const saved = localStorage.getItem('spriteforge_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load history");
      }
    }
  }, []);

  // Guarda el historial cuando cambia
  useEffect(() => {
    try {
      localStorage.setItem('spriteforge_history', JSON.stringify(history));
    } catch (e) {
      console.warn("Storage limit reached.");
    }
  }, [history]);

  const handleGenerated = (url: string, prompt: string) => {
    const newAsset: SpriteAsset = {
      id: crypto.randomUUID(),
      url,
      prompt,
      timestamp: Date.now()
    };
    setHistory(prev => [newAsset, ...prev]);
    setPreviewUrl(url);
  };

  return (
    <div className="min-h-screen forge-gradient flex flex-col animate-in fade-in duration-500 overflow-x-hidden">
      <Header />
      
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Sidebar visible solo en pantallas grandes para no estorbar en móvil */}
        <Sidebar 
          history={history} 
          onSelect={setPreviewUrl} 
        />
        
        <div className="flex-1 overflow-y-auto scroll-custom p-4 md:p-8">
          <Forge 
            onGenerated={handleGenerated} 
            baseSprite={baseSprite} 
            setBaseSprite={setBaseSprite} 
          />
        </div>
      </main>

      {/* Modal de Previsualización - Overlay total */}
      {previewUrl && (
        <div className="fixed inset-0 z-[999] bg-black/95 flex items-center justify-center p-4 backdrop-blur-md" onClick={() => setPreviewUrl(null)}>
          <div className="max-w-xl w-full bg-slate-900 rounded-3xl p-6 md:p-8 border border-slate-700 shadow-2xl relative" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setPreviewUrl(null)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors p-2"
            >
              <i className="fa-solid fa-circle-xmark text-3xl"></i>
            </button>
            <h3 className="text-xl font-bold mb-6 text-center text-indigo-400 font-mono tracking-tighter uppercase">Asset Forjado</h3>
            
            <div className="aspect-square bg-slate-950 rounded-2xl flex items-center justify-center border-4 border-slate-800 shadow-inner mb-6 overflow-hidden">
              <img src={previewUrl} className="max-w-[85%] max-h-[85%] pixel-art drop-shadow-[0_0_20px_rgba(99,102,241,0.4)]" alt="Preview" />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = previewUrl;
                  link.download = `sprite-${Date.now()}.png`;
                  link.click();
                }}
                className="flex-1 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
              >
                <i className="fa-solid fa-download"></i> Descargar PNG
              </button>
              <button 
                onClick={() => {
                  setBaseSprite(previewUrl);
                  setPreviewUrl(null);
                }}
                className="flex-1 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold border border-slate-700 transition-all flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-rotate"></i> Re-evolucionar
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="py-3 border-t border-slate-800 bg-slate-950/50 text-center px-4">
        <p className="text-[9px] text-slate-600 uppercase tracking-[0.2em] font-mono">
          SpriteForge RPG Engine v0.2 • Modality: Audio/Image Integrated
        </p>
      </footer>
    </div>
  );
};

export default App;
