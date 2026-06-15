"use client";

import React, { useState, useRef, useEffect } from 'react';
import Header from './Header';
import SettingsModal from './SettingsModal';
import ToastContainer, { useToast } from './ToastContainer';
import LogoForm from './LogoForm';
import ProductForm from './ProductForm';
import WorkspaceCanvas from './WorkspaceCanvas';

export type AppMode = 'logo' | 'product';

export default function UgcApp() {
  const [mode, setMode] = useState<AppMode>('logo');
  const [apiKey, setApiKey] = useState<string>('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  // Workspace state
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingText, setLoadingText] = useState('Mengontak Model AI Wastu...');
  
  // Text Overlay State
  const [textOverlay, setTextOverlay] = useState({
    enabled: false,
    text: 'Miliki Sekarang',
    font: 'var(--font-bebas)',
    color: '#ffffff',
    size: 28,
    isUppercase: false,
    hasShadow: true,
    position: { x: 50, y: 50 } // percentage
  });

  const { toasts, showToast, removeToast } = useToast();

  useEffect(() => {
    const savedKey = localStorage.getItem('gemini_ugc_api_key');
    if (savedKey) setApiKey(savedKey);
  }, []);

  const handleSaveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('gemini_ugc_api_key', key);
    setIsSettingsOpen(false);
    showToast('API Key berhasil disimpan dan terhubung.', 'success');
  };

  const handleRemoveApiKey = () => {
    setApiKey('');
    localStorage.removeItem('gemini_ugc_api_key');
    setIsSettingsOpen(false);
    showToast('Koneksi API Key diputus. Menggunakan mode kuota bersama.', 'info');
  };

  const handleGenerateLogo = async (params: any) => {
    if (!apiKey) {
      showToast('Harap hubungkan API Key Gemini terlebih dahulu.', 'error');
      setIsSettingsOpen(true);
      return;
    }
    
    setIsGenerating(true);
    setLoadingText('Memproses gaya dan tipe logo...');
    setGeneratedImage(null);
    
    try {
      const response = await fetch('/api/generate-logo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...params, apiKey })
      });
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Gagal menghasilkan logo');
      
      setGeneratedImage(`data:image/jpeg;base64,${data.image}`);
      showToast('Logo berhasil dibuat!', 'success');
    } catch (err: any) {
      showToast(err.message, 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateProduct = async (params: any) => {
    if (!apiKey) {
      showToast('Harap hubungkan API Key Gemini terlebih dahulu.', 'error');
      setIsSettingsOpen(true);
      return;
    }

    setIsGenerating(true);
    setLoadingText('Menganalisis foto produk dasar...');
    setGeneratedImage(null);

    try {
      const response = await fetch('/api/generate-product', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...params, apiKey })
      });
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Gagal menghasilkan foto produk');
      
      setGeneratedImage(`data:image/jpeg;base64,${data.image}`);
      showToast('Foto produk berhasil dibuat!', 'success');
    } catch (err: any) {
      showToast(err.message, 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Header 
        hasApiKey={!!apiKey} 
        onOpenSettings={() => setIsSettingsOpen(true)} 
      />

      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 flex-grow w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Control Panel & Form (5 cols) */}
        <section className="lg:col-span-5 flex flex-col gap-6">
          {/* MODE SWITCHER */}
          <div className="glass-panel p-1.5 rounded-xl flex gap-1 border border-gray-900">
            <button 
              onClick={() => setMode('logo')} 
              className={`flex-1 py-3 px-4 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 ${mode === 'logo' ? 'bg-amber-600 text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-gray-900/50'}`}
            >
              <i className="fa-solid fa-compass-drafting"></i>
              Pembuat Logo
            </button>
            <button 
              onClick={() => setMode('product')} 
              className={`flex-1 py-3 px-4 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 ${mode === 'product' ? 'bg-amber-600 text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-gray-900/50'}`}
            >
              <i className="fa-solid fa-image"></i>
              Foto Produk AI
            </button>
          </div>

          {/* DYNAMIC API STATUS BANNER */}
          <div 
            onClick={() => setIsSettingsOpen(true)} 
            className={`cursor-pointer border rounded-2xl p-4 flex items-start justify-between gap-3 transition-all ${apiKey ? 'bg-green-950/40 border-green-500/30 hover:border-green-500/50' : 'bg-amber-950/40 border-amber-500/20 hover:border-amber-500/40'}`}
          >
            <div className="flex items-start gap-3">
              <div className={`${apiKey ? 'bg-green-500/10 text-green-400' : 'bg-amber-500/10 text-amber-400'} p-2.5 rounded-xl mt-0.5 shadow-inner`}>
                <i className={`fa-solid ${apiKey ? 'fa-circle-check animate-none' : 'fa-circle-nodes animate-pulse'} text-base`}></i>
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-200">
                  {apiKey ? 'Akun Gemini Pribadi Aktif' : 'Mode Kuota Bersama (Terbatas)'}
                </h4>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  {apiKey ? 'Menggunakan kuota & batas limit akun pribadi Anda. Pemrosesan maksimal bebas antrean.' : 'Klik di sini untuk menghubungkan Akun Gemini Anda sendiri guna mendapatkan akses tanpa batas & respons super cepat.'}
                </p>
              </div>
            </div>
            <span className="text-gray-500 hover:text-gray-300 text-[10px] mt-1"><i className="fa-solid fa-chevron-right"></i></span>
          </div>

          {/* FORMS */}
          {mode === 'logo' ? (
            <LogoForm onGenerate={handleGenerateLogo} />
          ) : (
            <ProductForm onGenerate={handleGenerateProduct} />
          )}
        </section>

        {/* RIGHT COLUMN: Output Preview & Live Editor (7 cols) */}
        <section className="lg:col-span-7 flex flex-col gap-6">
          <WorkspaceCanvas 
            image={generatedImage} 
            isGenerating={isGenerating}
            loadingText={loadingText}
            textOverlay={textOverlay}
            setTextOverlay={setTextOverlay}
            onClear={() => {
              setGeneratedImage(null);
              setTextOverlay(prev => ({...prev, enabled: false}));
            }}
          />
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-gray-900 bg-gray-950 py-5 px-6 text-center text-xs text-gray-500 mt-8">
        <p>&copy; 2026 Wastu Creative Studio UGC AI. Ditenagai oleh Google Imagen 4.0 & Gemini 2.5 Flash Image ("Nano Banana").</p>
      </footer>

      {isSettingsOpen && (
        <SettingsModal 
          currentKey={apiKey} 
          onSave={handleSaveApiKey} 
          onClose={() => setIsSettingsOpen(false)} 
          onDisconnect={handleRemoveApiKey}
        />
      )}

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
