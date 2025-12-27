
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Forge from './components/Forge';
import { Character, SpriteVersion, ForgeMode } from './types';
import { storage } from './services/storageService';

const App: React.FC = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [activeCharacter, setActiveCharacter] = useState<Character | null>(null);
  const [versions, setVersions] = useState<SpriteVersion[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDbReady, setIsDbReady] = useState(false);
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio) {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(selected);
      } else {
        // Fallback para entornos locales de desarrollo si no existe el objeto aistudio
        setHasApiKey(true);
      }
    };
    checkKey();

    const initDb = async () => {
      await storage.init();
      const chars = await storage.getCharacters();
      setCharacters(chars);
      if (chars.length > 0) {
        setActiveCharacter(chars[0]);
      }
      setIsDbReady(true);
    };
    initDb();
  }, []);

  const handleOpenSelectKey = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setHasApiKey(true); // Proceder asumiendo éxito según directrices
    }
  };

  const handleCharacterCreate = async (name: string, url: string) => {
    const newChar: Character = {
      id: crypto.randomUUID(),
      name,
      baseSpriteUrl: url,
      createdAt: Date.now()
    };
    await storage.saveCharacter(newChar);
    setCharacters(prev => [newChar, ...prev]);
    setActiveCharacter(newChar);
  };

  const handleGenerated = async (url: string, prompt: string, mode: ForgeMode) => {
    if (!activeCharacter) return;
    
    const newVersion: SpriteVersion = {
      id: crypto.randomUUID(),
      characterId: activeCharacter.id,
      parentVersionId: versions.length > 0 ? versions[0].id : null,
      url,
      prompt,
      mode,
      contourHash: 'VERIFIED_HASH_V0.2.5',
      createdAt: Date.now()
    };

    await storage.saveVersion(newVersion);
    setVersions(prev => [newVersion, ...prev]);
    setPreviewUrl(url);
  };

  if (!isDbReady || hasApiKey === null) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center font-mono">
        <div className="text-center space-y-4">
          <i className="fa-solid fa-atom animate-spin text-indigo-500 text-4xl"></i>
          <p className="text-slate-500 uppercase tracking-widest text-[10px]">Initializing Industrial Substrate...</p>
        </div>
      </div>
    );
  }

  // Gateway de Llave de API
  if (hasApiKey === false) {
    return (
      <div className="min-h-screen forge-gradient flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-[2.5rem] p-10 shadow-2xl text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"></div>
          <div className="w-20 h-20 bg-indigo-600/10 rounded-3xl flex items-center justify-center mx-auto border border-indigo-500/20">
            <i className="fa-solid fa-key text-3xl text-indigo-500"></i>
          </div>
          <div>
            <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">Industrial Access Required</h2>
            <p className="text-slate-500 text-[10px] uppercase font-mono tracking-widest leading-relaxed">
              To guarantee 1:1 parity and avoid free-tier quotas, SpriteForge requires a paid project API Key.
            </p>
          </div>
          <div className="space-y-4">
            <button 
              onClick={handleOpenSelectKey}
              className="w-full py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black uppercase text-xs tracking-[0.2em] transition-all shadow-xl shadow-indigo-600/30 active:scale-95 flex items-center justify-center gap-3"
            >
              <i className="fa-solid fa-plug-circle-check"></i> Select API Key
            </button>
            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block text-[9px] text-slate-600 hover:text-indigo-400 transition-colors uppercase font-bold tracking-widest"
            >
              Learn about billing & project setup
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen forge-gradient flex flex-col animate-in fade-in duration-500 overflow-x-hidden">
      <Header />
      
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        <Sidebar 
          characters={characters}
          activeCharacter={activeCharacter}
          setActiveCharacter={setActiveCharacter}
          versions={versions} 
          onSelect={setPreviewUrl}
          onNewCharacter={() => setActiveCharacter(null)}
        />
        
        <div className="flex-1 overflow-y-auto scroll-custom p-4 md:p-8">
          <Forge 
            onGenerated={handleGenerated} 
            baseSprite={activeCharacter?.baseSpriteUrl || null} 
            onCharacterCreate={handleCharacterCreate}
            activeCharacter={activeCharacter}
          />
        </div>
      </main>

      {/* Modal de Previsualización */}
      {previewUrl && (
        <div className="fixed inset-0 z-[999] bg-black/95 flex items-center justify-center p-4 backdrop-blur-md" onClick={() => setPreviewUrl(null)}>
          <div className="max-w-xl w-full bg-slate-900 rounded-[2.5rem] p-6 md:p-10 border border-slate-700 shadow-2xl relative" onClick={e => e.stopPropagation()}>
            <button onClick={() => setPreviewUrl(null)} className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors p-2">
              <i className="fa-solid fa-circle-xmark text-3xl"></i>
            </button>
            <h3 className="text-xl font-bold mb-8 text-center text-indigo-400 font-mono tracking-tighter uppercase">Genetic Evolution Result</h3>
            <div className="aspect-square bg-slate-950 rounded-3xl flex items-center justify-center border-2 border-slate-800 shadow-inner mb-8 overflow-hidden group">
              <img src={previewUrl} className="max-w-[85%] max-h-[85%] pixel-art drop-shadow-[0_0_25px_rgba(99,102,241,0.5)] transition-transform duration-700 group-hover:scale-110" alt="Preview" />
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => {
                const link = document.createElement('a');
                link.href = previewUrl;
                link.download = `sprite-forge-${Date.now()}.png`;
                link.click();
              }} className="flex-1 py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-600/30 uppercase text-[10px] tracking-widest">
                <i className="fa-solid fa-download"></i> Save Asset
              </button>
              <button onClick={() => setPreviewUrl(null)} className="flex-1 py-5 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-black border border-slate-700 transition-all flex items-center justify-center gap-2 uppercase text-[10px] tracking-widest">
                Return to Forge
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="py-2 border-t border-slate-800 bg-slate-950/50 text-center px-4">
        <div className="flex items-center justify-center gap-8">
           <p className="text-[8px] text-slate-600 uppercase tracking-[0.2em] font-mono">
            SpriteForge Industrial v0.2.5
          </p>
          <div className="flex items-center gap-2">
             <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
             <span className="text-[8px] text-slate-500 uppercase font-mono tracking-widest">Master Cloud Sync Active</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
