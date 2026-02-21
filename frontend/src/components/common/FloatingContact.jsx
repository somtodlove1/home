import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const FloatingContact = () => {
    const [open, setOpen] = useState(false);
    const [info, setInfo] = useState({ phone: '094-507-6062', line: '@PG888', facebook: 'สิทธิทองคำดี-โอสือทีม' });

    useEffect(() => {
        axios.get(`${API}/configs`).then(res => {
            const c = res.data.data || {};
            if (c.contact_info) setInfo(prev => ({ ...prev, ...c.contact_info }));
        }).catch(() => { });
    }, []);

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

            {/* Popup Options */}
            <div className={`flex flex-col gap-2 items-end transition-all duration-300 ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>

                {/* LINE */}
                <a
                    href={`https://line.me/ti/p/${info.line?.replace('@', '')}`}
                    target="_blank" rel="noreferrer"
                    className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-4 py-2.5 rounded-full shadow-lg text-sm font-semibold transition-all hover:scale-105"
                >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63l-.001 4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H5.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" /></svg>
                    LINE: {info.line}
                </a>

                {/* โทร */}
                <a
                    href={`tel:${info.phone}`}
                    className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-full shadow-lg text-sm font-semibold transition-all hover:scale-105"
                >
                    📞 โทร: {info.phone}
                </a>

                {/* Facebook */}
                <a
                    href="https://facebook.com"
                    target="_blank" rel="noreferrer"
                    className="flex items-center gap-3 bg-[#1877F2] hover:bg-blue-800 text-white px-4 py-2.5 rounded-full shadow-lg text-sm font-semibold transition-all hover:scale-105"
                >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                    Facebook
                </a>
            </div>

            {/* Main Toggle Button */}
            <button
                onClick={() => setOpen(p => !p)}
                className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-white transition-all duration-300 hover:scale-110 ${open ? 'bg-red-500 rotate-45' : 'bg-gradient-to-br from-blue-600 to-blue-800 animate-pulse-soft'}`}
            >
                {open ? '✕' : '💬'}
            </button>

            <style>{`
                @keyframes pulse-soft { 0%,100%{box-shadow:0 0 0 0 rgba(37,99,235,.4)} 70%{box-shadow:0 0 0 10px rgba(37,99,235,0)} }
                .animate-pulse-soft { animation: pulse-soft 2s infinite; }
            `}</style>
        </div>
    );
};

export default FloatingContact;
