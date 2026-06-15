export default function Header({ hasApiKey, onOpenSettings }: { hasApiKey: boolean, onOpenSettings: () => void }) {
  return (
    <header className="glass-panel sticky top-0 z-50 px-6 py-4 border-b border-gray-900">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3.5">
                <div className="bg-gray-950 p-1.5 rounded-xl border border-gray-800 shadow-lg shadow-amber-500/10 flex items-center justify-center w-12 h-12 overflow-hidden relative">
                    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=80&q=80" alt="Wastu Logo" className="w-full h-full object-cover rounded-lg" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-white tracking-wide">
                        Wastu Creative Studio <span className="text-[10px] bg-amber-500/20 text-amber-400 px-2.5 py-0.5 rounded-full font-semibold ml-1.5 border border-amber-500/30">UGC AI v1.4</span>
                    </h1>
                    <p className="text-[11px] text-gray-400">Pembuat Logo & Iklan Foto Produk Kreatif STT Wastukancana</p>
                </div>
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                <button onClick={onOpenSettings} className="flex items-center gap-2 bg-gray-950 hover:bg-gray-900 px-4 py-2 rounded-xl border border-gray-900 text-xs font-semibold transition-all text-gray-300">
                    <span className={`h-2.5 w-2.5 rounded-full ${hasApiKey ? 'bg-green-500 animate-none' : 'bg-orange-500 animate-pulse'}`}></span>
                    <span>{hasApiKey ? 'Akun Gemini Terhubung' : 'Hubungkan Akun Gemini'}</span>
                </button>
            </div>
        </div>
    </header>
  );
}
