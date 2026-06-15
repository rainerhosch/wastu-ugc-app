"use client";
import React, { useState, useCallback } from 'react';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return { toasts, showToast, removeToast };
}

export default function ToastContainer({ toasts, removeToast }: { toasts: ToastMessage[], removeToast: (id: string) => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {toasts.map(toast => {
        let bgClass = 'bg-gray-950 border-gray-900';
        let iconClass = 'text-amber-400 fa-info-circle';
        
        if (toast.type === 'success') {
          bgClass = 'bg-green-950/80 border-green-500/30';
          iconClass = 'text-green-400 fa-circle-check';
        } else if (toast.type === 'error') {
          bgClass = 'bg-red-950/80 border-red-500/30';
          iconClass = 'text-red-400 fa-circle-exclamation';
        }

        return (
          <div key={toast.id} className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm text-gray-200 shadow-xl transition-all glass-panel animate-in slide-in-from-bottom-5 fade-in duration-300 ${bgClass}`}>
            <i className={`fa-solid ${iconClass} text-base`}></i>
            <div className="flex-grow font-medium">{toast.message}</div>
            <button className="text-gray-500 hover:text-white text-xs" onClick={() => removeToast(toast.id)}>
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        );
      })}
    </div>
  );
}
