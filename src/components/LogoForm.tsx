"use client";
import React, { useState } from 'react';

const LOGO_STYLES = [
    { id: 'minimalis', name: 'Minimalis Modern', icon: 'fa-vector-square' },
    { id: 'mewah', name: 'Mewah & Klasik', icon: 'fa-gem' },
    { id: 'ceria', name: 'Ceria & Playful', icon: 'fa-face-laugh-beam' },
    { id: 'vintage', name: 'Retro / Vintage', icon: 'fa-history' },
    { id: 'tech', name: 'Futuristik / Tech', icon: 'fa-microchip' },
    { id: 'organik', name: 'Organik & Alam', icon: 'fa-leaf' }
];

export default function LogoForm({ onGenerate }: { onGenerate: (params: any) => void }) {
  const [brandName, setBrandName] = useState('');
  const [slogan, setSlogan] = useState('');
  const [styleId, setStyleId] = useState('minimalis');
  const [logoType, setLogoType] = useState('modern emblem badge');

  return (
    <div className="glass-panel p-6 rounded-2xl flex flex-col gap-5 border border-gray-900">
        <div className="border-b border-gray-900 pb-4">
            <h2 className="font-bold text-lg text-white flex items-center gap-2">
                <i className="fa-solid fa-pen-nib text-amber-400"></i>
                Kustomisasi Logo Anda
            </h2>
            <p className="text-xs text-gray-400 mt-1">Cukup pilih tipe & nuansa tanpa memikirkan prompt teknis.</p>
        </div>

        <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex justify-between">
                <span>Nama Brand / Logo</span>
                <span className="text-amber-500">*</span>
            </label>
            <input 
              type="text" 
              value={brandName}
              onChange={e => setBrandName(e.target.value)}
              placeholder="Contoh: Kopi Wastu, Bakso Solo" 
              className="w-full bg-gray-950 border border-gray-900 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition-all" 
            />
        </div>

        <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                Slogan Brand <span className="text-gray-500 text-[10px]">(Opsional)</span>
            </label>
            <input 
              type="text" 
              value={slogan}
              onChange={e => setSlogan(e.target.value)}
              placeholder="Contoh: Nikmat Tiada Tara" 
              className="w-full bg-gray-950 border border-gray-900 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition-all" 
            />
        </div>

        <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">Gaya / Style Logo</label>
            <div className="grid grid-cols-2 gap-3">
              {LOGO_STYLES.map(style => (
                 <label key={style.id} className="cursor-pointer">
                    <input type="radio" name="logo-style" value={style.id} checked={styleId === style.id} onChange={() => setStyleId(style.id)} className="peer hidden" />
                    <div className="peer-checked:border-amber-500 peer-checked:bg-amber-500/10 border border-gray-900 bg-gray-950 p-3 rounded-xl flex items-center gap-2.5 transition-all">
                        <i className={`fa-solid ${style.icon} text-gray-400 peer-checked:text-amber-400 text-sm`}></i>
                        <span className="text-xs font-semibold text-gray-200">{style.name}</span>
                    </div>
                 </label>
              ))}
            </div>
        </div>

        <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">Tipe Layout Logo</label>
            <div className="grid grid-cols-2 gap-3">
                <label className="cursor-pointer">
                    <input type="radio" name="logo-type" value="modern emblem badge" checked={logoType === 'modern emblem badge'} onChange={e => setLogoType(e.target.value)} className="peer hidden" />
                    <div className="peer-checked:border-amber-500 peer-checked:bg-amber-500/10 border border-gray-900 bg-gray-950 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center transition-all">
                        <i className="fa-solid fa-shield-halved text-gray-400 peer-checked:text-amber-400 text-lg"></i>
                        <span className="text-xs font-medium text-gray-200">Emblem Modern</span>
                    </div>
                </label>
                <label className="cursor-pointer">
                    <input type="radio" name="logo-type" value="minimalist geometric icon mark" checked={logoType === 'minimalist geometric icon mark'} onChange={e => setLogoType(e.target.value)} className="peer hidden" />
                    <div className="peer-checked:border-amber-500 peer-checked:bg-amber-500/10 border border-gray-900 bg-gray-950 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center transition-all">
                        <i className="fa-solid fa-shapes text-gray-400 peer-checked:text-amber-400 text-lg"></i>
                        <span className="text-xs font-medium text-gray-200">Ikon Geometris</span>
                    </div>
                </label>
                <label className="cursor-pointer">
                    <input type="radio" name="logo-type" value="vintage elegant badge label" checked={logoType === 'vintage elegant badge label'} onChange={e => setLogoType(e.target.value)} className="peer hidden" />
                    <div className="peer-checked:border-amber-500 peer-checked:bg-amber-500/10 border border-gray-900 bg-gray-950 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center transition-all">
                        <i className="fa-solid fa-award text-gray-400 peer-checked:text-amber-400 text-lg"></i>
                        <span className="text-xs font-medium text-gray-200">Lencana Vintage</span>
                    </div>
                </label>
                <label className="cursor-pointer">
                    <input type="radio" name="logo-type" value="luxury monogram gold typography" checked={logoType === 'luxury monogram gold typography'} onChange={e => setLogoType(e.target.value)} className="peer hidden" />
                    <div className="peer-checked:border-amber-500 peer-checked:bg-amber-500/10 border border-gray-900 bg-gray-950 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center transition-all">
                        <i className="fa-solid fa-signature text-gray-400 peer-checked:text-amber-400 text-lg"></i>
                        <span className="text-xs font-medium text-gray-200">Monogram Mewah</span>
                    </div>
                </label>
            </div>
        </div>

        <button 
          onClick={() => onGenerate({ brandName, slogan, styleId, logoType })}
          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-amber-600/20 transition-all flex items-center justify-center gap-2 mt-2"
        >
            <i className="fa-solid fa-wand-magic-sparkles animate-pulse"></i>
            Bikin Logo AI Sekarang
        </button>
    </div>
  );
}
