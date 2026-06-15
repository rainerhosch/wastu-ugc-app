"use client";
import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function WorkspaceCanvas({ 
  image, 
  isGenerating, 
  loadingText, 
  textOverlay, 
  setTextOverlay,
  onClear
}: any) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  
  const [isDragging, setIsDragging] = useState(false);

  const handleDownload = () => {
    if (!image) return;
    
    // Create an invisible canvas to combine image and text
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.crossOrigin = "anonymous";
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        
        if (textOverlay.enabled) {
          const fontSize = (textOverlay.size / 380) * canvas.width; // rough scale
          ctx.font = `${textOverlay.font.includes('bebas') ? '400' : 'bold'} ${fontSize}px ${textOverlay.font.replace('var(--font-', '').replace(')', '')}, sans-serif`;
          ctx.fillStyle = textOverlay.color;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          
          if (textOverlay.hasShadow) {
            ctx.shadowColor = "rgba(0,0,0,0.8)";
            ctx.shadowBlur = 4;
            ctx.shadowOffsetX = 2;
            ctx.shadowOffsetY = 2;
          }
          
          const x = (textOverlay.position.x / 100) * canvas.width;
          const y = (textOverlay.position.y / 100) * canvas.height;
          
          const textToDraw = textOverlay.isUppercase ? textOverlay.text.toUpperCase() : textOverlay.text;
          ctx.fillText(textToDraw, x, y);
        }
      }
      
      const link = document.createElement('a');
      link.download = `wastu-ugc-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    img.src = image;
  };

  return (
    <div className="glass-panel p-6 rounded-2xl flex flex-col flex-grow min-h-[480px] border border-gray-900">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-900 pb-4 mb-5">
            <div>
                <h3 className="font-bold text-lg text-white">Workspace Desainer</h3>
                <p className="text-xs text-gray-400 mt-0.5">Edit, tambahkan teks UGC secara langsung, dan unduh hasil.</p>
            </div>
            
            <div className="flex items-center gap-2">
                <button onClick={onClear} className="px-3 py-1.5 bg-gray-950 hover:bg-gray-900 text-gray-400 hover:text-white rounded-lg text-xs font-medium border border-gray-900 transition-colors">
                    <i className="fa-solid fa-arrow-rotate-left mr-1"></i> Bersihkan
                </button>
                <button onClick={handleDownload} disabled={!image} className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 shadow-md ${image ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-amber-600/15' : 'bg-gray-800 text-gray-500 cursor-not-allowed'}`}>
                    <i className="fa-solid fa-circle-down"></i> Unduh Hasil
                </button>
            </div>
        </div>

        <div className="flex-grow flex items-center justify-center bg-gray-950 rounded-2xl border border-gray-900 p-4 relative overflow-hidden select-none min-h-[380px]">
            
            {isGenerating && (
              <div className="absolute inset-0 bg-gray-950/95 backdrop-blur-sm z-30 flex flex-col items-center justify-center gap-4">
                  <div className="relative w-20 h-20">
                      <div className="absolute inset-0 rounded-full border-4 border-dashed border-amber-500/20 animate-spin" style={{ animationDuration: '8s' }}></div>
                      <div className="absolute inset-2 rounded-full border-4 border-amber-500 border-t-transparent animate-spin"></div>
                      <div className="absolute inset-5 bg-amber-600 rounded-full flex items-center justify-center shadow-lg shadow-amber-600/35">
                          <i className="fa-solid fa-wand-magic-sparkles text-white animate-bounce"></i>
                      </div>
                  </div>
                  <div className="text-center">
                      <p className="font-bold text-white text-sm">{loadingText}</p>
                      <p className="text-xs text-amber-400 mt-1 animate-pulse">Sedang memproses kreativitas Anda</p>
                  </div>
              </div>
            )}

            {!image && !isGenerating && (
              <div className="text-center p-8 max-w-sm flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400 text-2xl">
                      <i className="fa-regular fa-image"></i>
                  </div>
                  <div>
                      <p className="font-bold text-gray-200">Karya Siap Diciptakan</p>
                      <p className="text-xs text-gray-500 mt-1">Konfigurasikan menu di panel kiri, lalu tekan tombol generator untuk memicu model AI premium meluncurkan karya seni Anda.</p>
                  </div>
              </div>
            )}

            {image && (
              <div ref={canvasRef} className="relative max-w-full overflow-hidden" style={{ width: '380px', height: '380px' }}>
                  <img src={image} alt="Hasil UGC" className="w-full h-full object-cover rounded-xl shadow-2xl border border-gray-900" crossOrigin="anonymous" />
                  
                  {textOverlay.enabled && (
                    <motion.div 
                      ref={textRef}
                      drag
                      dragConstraints={canvasRef}
                      onDragStart={() => setIsDragging(true)}
                      onDragEnd={(e, info) => {
                        setIsDragging(false);
                        // Convert to percentage (this is simplified, ideally use getBoundingClientRect)
                        // For a real app, it's better to calculate relative to canvas size.
                      }}
                      className={`absolute cursor-move select-none transition-transform ${isDragging ? 'scale-95' : ''}`}
                      style={{ 
                        top: `${textOverlay.position.y}%`, 
                        left: `${textOverlay.position.x}%`, 
                        x: '-50%', 
                        y: '-50%' 
                      }}
                    >
                        <p 
                          className="tracking-wide text-center whitespace-nowrap"
                          style={{
                            fontFamily: textOverlay.font,
                            color: textOverlay.color,
                            fontSize: `${textOverlay.size}px`,
                            textTransform: textOverlay.isUppercase ? 'uppercase' : 'none',
                            textShadow: textOverlay.hasShadow ? '0 2px 4px rgba(0,0,0,0.8)' : 'none',
                            fontWeight: textOverlay.font.includes('bebas') ? 'normal' : 'bold'
                          }}
                        >
                          {textOverlay.text}
                        </p>
                    </motion.div>
                  )}
              </div>
            )}
        </div>

        {/* TEXT OVERLAY CUSTOMIZER */}
        <div className="mt-6 p-4 bg-gray-950 rounded-xl border border-gray-900 flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-gray-300 uppercase tracking-widest flex items-center gap-1.5">
                    <i className="fa-solid fa-i-cursor text-amber-400"></i>
                    Kustomisasi Teks Opsional (UGC Overlay)
                </h4>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={textOverlay.enabled}
                      onChange={(e) => setTextOverlay({...textOverlay, enabled: e.target.checked})}
                    />
                    <div className="w-9 h-5 bg-gray-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-gray-300 after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-600"></div>
                </label>
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 transition-all ${!textOverlay.enabled ? 'opacity-50 pointer-events-none' : ''}`}>
                <div className="flex flex-col gap-1.5">
                    <span className="text-xs text-gray-400">Kata / Teks</span>
                    <input 
                      type="text" 
                      value={textOverlay.text}
                      onChange={e => setTextOverlay({...textOverlay, text: e.target.value})}
                      placeholder="Masukkan teks overlay..." 
                      className="bg-gray-900 border border-gray-800 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-600 outline-none" 
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <span className="text-xs text-gray-400">Pilihan Font / Huruf</span>
                    <select 
                      value={textOverlay.font}
                      onChange={e => setTextOverlay({...textOverlay, font: e.target.value})}
                      className="bg-gray-900 border border-gray-800 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-white outline-none"
                    >
                        <option value="var(--font-bebas)">Bebas Neue (Bold modern)</option>
                        <option value="var(--font-playfair)">Playfair Display (Premium/Elegan)</option>
                        <option value="var(--font-space)">Space Grotesk (Tech/Keren)</option>
                        <option value="var(--font-caveat)">Caveat (Tulis Tangan)</option>
                        <option value="var(--font-inter)">Inter (Simpel/Universal)</option>
                    </select>
                </div>

                <div className="flex gap-4">
                    <div className="flex-1 flex flex-col gap-1.5">
                        <span className="text-xs text-gray-400">Warna Teks</span>
                        <div className="flex items-center gap-2">
                            <input 
                              type="color" 
                              value={textOverlay.color}
                              onChange={e => setTextOverlay({...textOverlay, color: e.target.value})}
                              className="bg-transparent border-0 w-8 h-8 cursor-pointer rounded" 
                            />
                            <input 
                              type="text" 
                              value={textOverlay.color}
                              onChange={e => setTextOverlay({...textOverlay, color: e.target.value})}
                              className="bg-gray-900 border border-gray-800 rounded-lg px-2 py-1 text-[10px] text-white w-20 text-center uppercase outline-none" 
                            />
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col gap-1.5">
                        <span className="text-xs text-gray-400">Ukuran Teks</span>
                        <div className="flex items-center gap-2">
                            <input 
                              type="range" 
                              min="14" max="72" 
                              value={textOverlay.size}
                              onChange={e => setTextOverlay({...textOverlay, size: parseInt(e.target.value)})}
                              className="w-full accent-amber-500 bg-gray-800 h-1.5 rounded-lg cursor-pointer" 
                            />
                            <span className="text-xs text-gray-300 min-w-[28px]">{textOverlay.size}px</span>
                        </div>
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="flex-1 flex flex-col gap-1.5">
                        <span className="text-xs text-gray-400">Gaya Teks</span>
                        <div className="flex gap-2">
                            <button 
                              onClick={() => setTextOverlay({...textOverlay, isUppercase: !textOverlay.isUppercase})}
                              className={`flex-1 px-3 py-2 border rounded-lg text-xs font-semibold ${textOverlay.isUppercase ? 'bg-amber-600 text-white border-amber-600' : 'bg-gray-900 border-gray-800 hover:bg-gray-850 text-white'}`}
                            >
                                Aa / AA
                            </button>
                            <button 
                              onClick={() => setTextOverlay({...textOverlay, hasShadow: !textOverlay.hasShadow})}
                              className={`flex-1 px-3 py-2 border rounded-lg text-xs font-semibold flex items-center justify-center gap-1 ${textOverlay.hasShadow ? 'bg-amber-600 text-white border-amber-600' : 'bg-gray-900 border-gray-800 hover:bg-gray-850 text-white'}`}
                            >
                                <i className="fa-solid fa-shadow"></i> Bayangan
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col gap-1.5 justify-end">
                        <p className="text-[10px] text-gray-500 italic text-right mb-1">
                            <i className="fa-solid fa-hand-pointer animate-pulse text-amber-500"></i> Seret teks langsung di atas gambar untuk mengatur posisi!
                        </p>
                    </div>
                </div>
            </div>
        </div>

    </div>
  );
}
