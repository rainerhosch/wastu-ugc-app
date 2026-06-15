"use client";
import React, { useState, useRef } from 'react';

const PRODUCT_VIBES = [
    { id: 'segar', name: 'Segar / Fresh', icon: 'fa-droplet' },
    { id: 'creamy', name: 'Creamy / Pastel', icon: 'fa-cookie' },
    { id: 'juicy', name: 'Juicy / Segar Buah', icon: 'fa-lemon' },
    { id: 'mewah', name: 'Mewah / Luxury', icon: 'fa-crown' },
    { id: 'minimalis', name: 'Estetis Minimalis', icon: 'fa-sun' },
    { id: 'rustic', name: 'Rustic Kayu', icon: 'fa-tree' }
];

export default function ProductForm({ onGenerate }: { onGenerate: (params: any) => void }) {
  const [baseImage, setBaseImage] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('beverage bottle can glass');
  const [ratio, setRatio] = useState('1:1');
  const [vibe, setVibe] = useState('segar');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        setBaseImage(evt.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setBaseImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="glass-panel p-6 rounded-2xl flex flex-col gap-5 border border-gray-900">
        <div className="border-b border-gray-900 pb-4">
            <h2 className="font-bold text-lg text-white flex items-center gap-2">
                <i className="fa-solid fa-camera-retro text-amber-400"></i>
                Foto Produk AI Studio
            </h2>
            <p className="text-xs text-gray-400 mt-1">Ubah foto mentah menjadi iklan komersial bernilai jual tinggi.</p>
        </div>

        <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex justify-between">
                <span>Unggah Foto Produk Dasar</span>
                <span className="text-amber-500">*</span>
            </label>
            <div 
              onClick={!baseImage ? triggerUpload : undefined} 
              className="border-2 border-dashed border-gray-800 hover:border-amber-500 bg-gray-950/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all relative min-h-[140px] overflow-hidden"
            >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  accept="image/*" 
                  onChange={handleFileUpload} 
                  className="hidden" 
                />
                
                {!baseImage ? (
                  <div className="text-center flex flex-col items-center gap-2">
                      <i className="fa-solid fa-cloud-arrow-up text-3xl text-gray-600"></i>
                      <p className="text-sm font-semibold text-gray-300">Pilih atau Seret Foto Produk</p>
                      <p className="text-xs text-gray-500">Mendukung JPG, PNG, WEBP (Maks 5MB)</p>
                  </div>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center relative">
                      <img src={baseImage} alt="Base Preview" className="max-h-36 rounded-lg object-contain shadow-md" />
                      <button onClick={removeImage} className="absolute top-0 right-0 bg-red-600 hover:bg-red-700 text-white rounded-full w-8 h-8 flex items-center justify-center text-xs shadow-md z-10 transition-colors">
                          <i className="fa-solid fa-trash-can"></i>
                      </button>
                  </div>
                )}
            </div>
        </div>

        <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex justify-between">
                <span>Deskripsi Singkat / Prompt Produk</span>
                <span className="text-amber-500">*</span>
            </label>
            <textarea 
              rows={2} 
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Contoh: soto lamongan ibu budi, yang menggugah selera dengan kuah kuning hangat" 
              className="w-full bg-gray-950 border border-gray-900 focus:border-amber-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 outline-none transition-all resize-none"
            ></textarea>
        </div>

        <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">Kategori Produk</label>
            <div className="grid grid-cols-2 gap-2">
                <label className="cursor-pointer">
                    <input type="radio" name="product-category" value="beverage bottle can glass" checked={category === 'beverage bottle can glass'} onChange={e => setCategory(e.target.value)} className="peer hidden" />
                    <div className="peer-checked:border-amber-500 peer-checked:bg-amber-500/10 border border-gray-900 bg-gray-950 p-2.5 rounded-xl flex items-center gap-2 transition-all">
                        <i className="fa-solid fa-wine-glass text-gray-400 peer-checked:text-amber-400"></i>
                        <span className="text-xs font-medium text-gray-200">Minuman / Botol</span>
                    </div>
                </label>
                <label className="cursor-pointer">
                    <input type="radio" name="product-category" value="skincare bottle cosmetic tube pack" checked={category === 'skincare bottle cosmetic tube pack'} onChange={e => setCategory(e.target.value)} className="peer hidden" />
                    <div className="peer-checked:border-amber-500 peer-checked:bg-amber-500/10 border border-gray-900 bg-gray-950 p-2.5 rounded-xl flex items-center gap-2 transition-all">
                        <i className="fa-solid fa-spray-can-sparkles text-gray-400 peer-checked:text-amber-400"></i>
                        <span className="text-xs font-medium text-gray-200">Kosmetik / Botol</span>
                    </div>
                </label>
                <label className="cursor-pointer">
                    <input type="radio" name="product-category" value="gourmet food plate soup bowl pan snack pastry" checked={category === 'gourmet food plate soup bowl pan snack pastry'} onChange={e => setCategory(e.target.value)} className="peer hidden" />
                    <div className="peer-checked:border-amber-500 peer-checked:bg-amber-500/10 border border-gray-900 bg-gray-950 p-2.5 rounded-xl flex items-center gap-2 transition-all">
                        <i className="fa-solid fa-utensils text-gray-400 peer-checked:text-amber-400"></i>
                        <span className="text-xs font-medium text-gray-200">Makanan / Kuliner</span>
                    </div>
                </label>
                <label className="cursor-pointer">
                    <input type="radio" name="product-category" value="luxury fashion watch perfume box packaging gadget" checked={category === 'luxury fashion watch perfume box packaging gadget'} onChange={e => setCategory(e.target.value)} className="peer hidden" />
                    <div className="peer-checked:border-amber-500 peer-checked:bg-amber-500/10 border border-gray-900 bg-gray-950 p-2.5 rounded-xl flex items-center gap-2 transition-all">
                        <i className="fa-solid fa-gifts text-gray-400 peer-checked:text-amber-400"></i>
                        <span className="text-xs font-medium text-gray-200">Barang Mewah / Box</span>
                    </div>
                </label>
            </div>
        </div>

        <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">Ukuran / Aspect Ratio</label>
            <div className="grid grid-cols-4 gap-2">
                {['1:1', '16:9', '9:16', '4:3'].map(r => (
                  <label key={r} className="cursor-pointer">
                      <input type="radio" name="product-ratio" value={r} checked={ratio === r} onChange={e => setRatio(e.target.value)} className="peer hidden" />
                      <div className="peer-checked:border-amber-500 peer-checked:bg-amber-500/10 border border-gray-900 bg-gray-950 p-2 rounded-xl text-center transition-all">
                          <span className="text-xs font-bold text-gray-200 block">{r}</span>
                      </div>
                  </label>
                ))}
            </div>
        </div>

        <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">Nuansa / Vibe Latar</label>
            <div className="grid grid-cols-2 gap-3">
              {PRODUCT_VIBES.map(v => (
                 <label key={v.id} className="cursor-pointer">
                    <input type="radio" name="product-vibe" value={v.id} checked={vibe === v.id} onChange={() => setVibe(v.id)} className="peer hidden" />
                    <div className="peer-checked:border-amber-500 peer-checked:bg-amber-500/10 border border-gray-900 bg-gray-950 p-3 rounded-xl flex items-center gap-2.5 transition-all">
                        <i className={`fa-solid ${v.icon} text-gray-400 peer-checked:text-amber-400 text-sm`}></i>
                        <span className="text-xs font-semibold text-gray-200">{v.name}</span>
                    </div>
                 </label>
              ))}
            </div>
        </div>

        <button 
          onClick={() => onGenerate({ baseImage, description, category, ratio, vibe })}
          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-amber-600/20 transition-all flex items-center justify-center gap-2 mt-2"
        >
            <i className="fa-solid fa-magic animate-bounce"></i>
            Bikin Foto Produk AI
        </button>
    </div>
  );
}
