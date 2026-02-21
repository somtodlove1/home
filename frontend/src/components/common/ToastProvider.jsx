import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, XCircle, Info, AlertTriangle, X } from 'lucide-react';

const ToastContext = createContext(null);

export const useToast = () => useContext(ToastContext);

const ICONS = {
    success: { icon: CheckCircle2, bg: 'bg-green-50 border-green-200', text: 'text-green-700', icon_color: 'text-green-500' },
    error: { icon: XCircle, bg: 'bg-red-50 border-red-200', text: 'text-red-700', icon_color: 'text-red-500' },
    info: { icon: Info, bg: 'bg-blue-50 border-blue-200', text: 'text-blue-700', icon_color: 'text-blue-500' },
    warning: { icon: AlertTriangle, bg: 'bg-amber-50 border-amber-200', text: 'text-amber-700', icon_color: 'text-amber-500' },
};

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const toast = useCallback(({ message, type = 'info', duration = 3500 }) => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration);
    }, []);

    const remove = (id) => setToasts(prev => prev.filter(t => t.id !== id));

    return (
        <ToastContext.Provider value={{ toast }}>
            {children}
            <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-3 pointer-events-none">
                {toasts.map(t => {
                    const cfg = ICONS[t.type] || ICONS.info;
                    const Icon = cfg.icon;
                    return (
                        <div key={t.id} className={`pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-2xl border shadow-lg max-w-sm animate-slide-in ${cfg.bg}`}>
                            <Icon size={18} className={`flex-shrink-0 mt-0.5 ${cfg.icon_color}`} />
                            <p className={`text-sm font-medium flex-1 ${cfg.text}`}>{t.message}</p>
                            <button onClick={() => remove(t.id)} className={`${cfg.icon_color} hover:opacity-70 flex-shrink-0`}><X size={14} /></button>
                        </div>
                    );
                })}
            </div>
            <style>{`
                @keyframes slide-in { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
                .animate-slide-in { animation: slide-in 0.3s ease forwards; }
            `}</style>
        </ToastContext.Provider>
    );
};
