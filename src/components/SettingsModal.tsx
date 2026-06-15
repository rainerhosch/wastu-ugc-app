"use client";
import React, { useState } from 'react';

export default function SettingsModal({ 
  currentKey, 
  onSave, 
  onClose, 
  onDisconnect 
}: { 
  currentKey: string; 
  onSave: (key: string) => void; 
  onClose: () => void; 
  onDisconnect: () => void; 
}) {
  const [inputValue, setInputValue] = useState(currentKey);

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-gray-950 border border-gray-900 rounded-3xl p-6 max-w-md w-full flex flex-col gap-4 shadow-2xl relative">
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors">
                <i className="fa-solid fa-xmark text-lg"></i>
            </button>
            <div className="flex items-center gap-2.5 pb-2.5 border-b border-gray-900">
                <i className="fa-solid fa-key text-amber-400"></i>
                <h3 className="font-bold text-white text-base">Hubungkan Akun Gemini AI Anda</h3>
            </div>
            
            <div className="bg-amber-950/20 border border-amber-500/20 rounded-xl p-3 text-xs text-gray-300 leading-relaxed">
                <p className="font-semibold text-amber-400 mb-1 flex items-center gap-1">
                    <i className="fa-solid fa-circle-info"></i> Info Kuota & Limit Akun
                </p>
                Dengan memasukkan API Key pribadi, proses pembuatan logo/produk akan langsung menggunakan limit kuota akun Google Anda sendiri. Kunci ini disimpan dengan aman di komputer Anda sendiri.
            </div>

            <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                    <label className="text-xs text-gray-300 font-semibold">Gemini API Key Anda</label>
                    <a href="https://aistudio.google.com/" target="_blank" rel="noreferrer" className="text-[10px] text-amber-400 hover:underline flex items-center gap-1">
                        Dapatkan API Key Gratis <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                </div>
                <input 
                  type="password" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="AIzaSy..." 
                  className="bg-gray-900 border border-gray-900 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-700 outline-none w-full" 
                />
            </div>

            <div className="flex flex-col gap-2 mt-2">
                <button onClick={() => onSave(inputValue)} className="w-full bg-amber-600 hover:bg-amber-500 text-white font-semibold py-3 px-4 rounded-xl text-sm transition-all shadow-lg shadow-amber-600/20">
                    Simpan & Hubungkan Akun
                </button>
                {currentKey && (
                  <button onClick={onDisconnect} className="w-full bg-transparent hover:bg-red-950/20 text-red-500 border border-red-500/20 hover:border-red-500/40 font-semibold py-2.5 px-4 rounded-xl text-xs transition-all">
                      Putuskan Akun / Gunakan Kuota Bersama
                  </button>
                )}
            </div>
        </div>
    </div>
  );
}
