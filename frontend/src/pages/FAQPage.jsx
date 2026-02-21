import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/home/Navbar';
import Footer from '../components/home/Footer';
import { ChevronRight, ChevronDown, HelpCircle } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const FAQItem = ({ q, a }) => {
    const [open, setOpen] = useState(false);
    return (
        <div className={`border rounded-xl overflow-hidden transition-all ${open ? 'border-blue-300 shadow-sm' : 'border-gray-100'}`}>
            <button className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors" onClick={() => setOpen(p => !p)}>
                <span className="font-semibold text-gray-800 pr-4">{q}</span>
                <ChevronDown size={18} className={`text-blue-500 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
            </button>
            {open && <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4 bg-blue-50/30">{a}</div>}
        </div>
    );
};

const FAQPage = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`${API}/faqs?active=1`)
            .then(res => setItems(res.data.data || []))
            .catch(() => setItems([]))
            .finally(() => setLoading(false));
    }, []);

    // Group by category
    const grouped = items.reduce((acc, item) => {
        const cat = item.category || 'ทั่วไป';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(item);
        return acc;
    }, {});

    return (
        <div className="font-sans bg-gray-50 min-h-screen">
            <Navbar />
            <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-800 text-white py-16 pt-36">
                <div className="container mx-auto px-4 text-center">
                    <div className="flex items-center justify-center gap-2 text-blue-300 text-sm mb-3">
                        <Link to="/" className="hover:text-white">หน้าแรก</Link> <ChevronRight size={14} /> <span>คำถามที่พบบ่อย</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold mb-3">❓ คำถามที่พบบ่อย</h1>
                    <p className="text-blue-200 text-lg">ตอบทุกข้อสงสัยก่อนตัดสินใจ</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16 max-w-3xl">
                {loading ? (
                    <div className="space-y-3">{[1, 2, 3, 4].map(i => <div key={i} className="bg-gray-100 rounded-xl h-16 animate-pulse" />)}</div>
                ) : items.length === 0 ? (
                    <div className="text-center py-24 text-gray-400">
                        <HelpCircle size={60} className="mx-auto mb-4 opacity-20" />
                        <p className="text-xl font-medium">ยังไม่มีคำถาม</p>
                        <p className="text-sm mt-2">Admin สามารถเพิ่มคำถามได้ที่ Admin → FAQ</p>
                    </div>
                ) : (
                    Object.entries(grouped).map(([cat, faqs], si) => (
                        <div key={si} className="mb-10">
                            <h2 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                                <div className="w-1 h-6 bg-orange-500 rounded-full"></div>
                                {cat}
                            </h2>
                            <div className="space-y-3">
                                {faqs.map((item, ii) => <FAQItem key={item.id || ii} q={item.question} a={item.answer} />)}
                            </div>
                        </div>
                    ))
                )}

                <div className="mt-10 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-center text-white">
                    <h3 className="text-xl font-bold mb-2">ยังมีคำถามอื่นอีกไหม?</h3>
                    <p className="text-blue-200 mb-5 text-sm">ทีมงานของเราพร้อมตอบทุกคำถาม</p>
                    <Link to="/contact" className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold transition-all hover:scale-105">
                        ติดต่อเราเลย →
                    </Link>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default FAQPage;
