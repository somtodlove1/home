import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/home/Navbar';
import Footer from '../components/home/Footer';
import { ChevronRight, X, Images } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const ALL_CATS = ['ทั้งหมด', 'สร้างบ้านใหม่', 'รีโนเวท', 'ต่อเติม', 'ซ่อมแซม'];

const PortfolioPage = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activecat, setActivecat] = useState('ทั้งหมด');
    const [lightbox, setLightbox] = useState(null);

    useEffect(() => {
        axios.get(`${API}/portfolio?active=1`)
            .then(res => setItems(res.data.data || []))
            .catch(() => setItems([]))
            .finally(() => setLoading(false));
    }, []);

    const visible = activecat === 'ทั้งหมด' ? items : items.filter(p => p.category === activecat);

    return (
        <div className="font-sans bg-gray-50 min-h-screen">
            <Navbar />
            <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-800 text-white py-16 pt-36">
                <div className="container mx-auto px-4 text-center">
                    <div className="flex items-center justify-center gap-2 text-blue-300 text-sm mb-3">
                        <Link to="/" className="hover:text-white">หน้าแรก</Link> <ChevronRight size={14} /> <span>ผลงานของเรา</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold mb-3">ผลงานของเรา</h1>
                    <p className="text-blue-200 text-lg">โปรเจกต์ที่แล้วเสร็จ</p>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="sticky top-0 z-30 bg-white border-b shadow-sm">
                <div className="container mx-auto px-4 py-4 flex gap-2 overflow-x-auto">
                    {ALL_CATS.map(cat => (
                        <button key={cat} onClick={() => setActivecat(cat)}
                            className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activecat === cat ? 'bg-blue-600 text-white shadow' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                            {cat}
                        </button>
                    ))}
                    <span className="ml-auto text-sm text-gray-400 self-center whitespace-nowrap">{visible.length} ผลงาน</span>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                {loading ? (
                    <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                        {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="break-inside-avoid bg-gray-100 rounded-2xl h-48 animate-pulse mb-6" />)}
                    </div>
                ) : visible.length === 0 ? (
                    <div className="text-center py-24 text-gray-400">
                        <Images size={60} className="mx-auto mb-4 opacity-20" />
                        <p className="text-xl font-medium">ยังไม่มีผลงานในหมวดนี้</p>
                        <button onClick={() => setActivecat('ทั้งหมด')} className="mt-4 text-blue-600 underline text-sm">ดูทั้งหมด</button>
                    </div>
                ) : (
                    <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                        {visible.map((item, i) => (
                            <div key={item.id || i} className="break-inside-avoid group cursor-pointer relative overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300"
                                onClick={() => setLightbox(item)}>
                                <img
                                    src={item.image_url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80'}
                                    alt={item.title} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                                    <span className="text-xs text-blue-300 font-medium mb-1">{item.category} • {item.year}</span>
                                    <p className="text-white font-bold text-lg">{item.title}</p>
                                    <p className="text-gray-300 text-sm">📍 {item.location}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="bg-gradient-to-r from-blue-700 to-blue-900 py-16 text-center text-white">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">ต้องการให้เราสร้างบ้านในฝันของคุณ?</h2>
                <Link to="/contact" className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-lg">
                    ติดต่อเราเลย →
                </Link>
            </div>

            {lightbox && (
                <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
                    <div className="max-w-3xl w-full bg-white rounded-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
                        <img src={lightbox.image_url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80'} alt={lightbox.title} className="w-full max-h-[60vh] object-cover" />
                        <div className="p-6 flex items-center justify-between">
                            <div>
                                <span className="text-xs text-blue-600 font-semibold">{lightbox.category} • {lightbox.year}</span>
                                <h3 className="text-xl font-bold text-gray-900">{lightbox.title}</h3>
                                <p className="text-gray-500 text-sm">📍 {lightbox.location}</p>
                            </div>
                            <div className="flex gap-3">
                                <Link to="/contact" className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-blue-700">ขอใบเสนอราคา</Link>
                                <button onClick={() => setLightbox(null)} className="p-2 rounded-xl hover:bg-gray-100"><X size={20} /></button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            <Footer />
        </div>
    );
};

export default PortfolioPage;
