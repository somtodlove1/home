import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/home/Navbar';
import Footer from '../components/home/Footer';
import { Search, Building2, BedDouble, Bath, Maximize, ChevronRight, SlidersHorizontal } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const HouseCatalogPage = () => {
    const [houses, setHouses] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState('default');
    const [priceRange, setPriceRange] = useState('all');

    useEffect(() => {
        axios.get(`${API}/houses`).then(res => {
            const data = res.data.data || [];
            setHouses(data);
            setFiltered(data);
        }).catch(() => { }).finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        let result = [...houses];
        if (search) result = result.filter(h => h.name?.toLowerCase().includes(search.toLowerCase()) || h.description?.toLowerCase().includes(search.toLowerCase()));
        if (priceRange === 'under1m') result = result.filter(h => h.price < 1000000);
        if (priceRange === '1m-3m') result = result.filter(h => h.price >= 1000000 && h.price <= 3000000);
        if (priceRange === 'over3m') result = result.filter(h => h.price > 3000000);
        if (sortBy === 'price_asc') result.sort((a, b) => a.price - b.price);
        if (sortBy === 'price_desc') result.sort((a, b) => b.price - a.price);
        if (sortBy === 'newest') result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        setFiltered(result);
    }, [search, sortBy, priceRange, houses]);

    return (
        <div className="font-sans bg-gray-50 min-h-screen">
            <Navbar />

            {/* Header Banner */}
            <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-800 text-white py-16 pt-36">
                <div className="container mx-auto px-4 text-center">
                    <div className="flex items-center justify-center gap-2 text-blue-300 text-sm mb-3">
                        <Link to="/" className="hover:text-white">หน้าแรก</Link> <ChevronRight size={14} /> <span>แบบบ้านทั้งหมด</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold mb-3">แบบบ้านทั้งหมด</h1>
                    <p className="text-blue-200 text-lg">เลือกแบบบ้านที่ใช่สำหรับคุณ</p>
                </div>
            </div>

            {/* Filters */}
            <div className="sticky top-0 z-30 bg-white border-b shadow-sm">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex flex-col md:flex-row gap-4 items-center">
                        <div className="relative flex-1 max-w-md">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="ค้นหาแบบบ้าน..."
                                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="flex items-center gap-3">
                            <SlidersHorizontal size={16} className="text-gray-400" />
                            <select value={priceRange} onChange={e => setPriceRange(e.target.value)} className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option value="all">ราคาทั้งหมด</option>
                                <option value="under1m">ต่ำกว่า 1 ล้าน</option>
                                <option value="1m-3m">1 - 3 ล้าน</option>
                                <option value="over3m">มากกว่า 3 ล้าน</option>
                            </select>
                            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option value="default">เรียงโดย: ค่าเริ่มต้น</option>
                                <option value="price_asc">ราคา: น้อย → มาก</option>
                                <option value="price_desc">ราคา: มาก → น้อย</option>
                                <option value="newest">ล่าสุด</option>
                            </select>
                        </div>
                        <span className="text-sm text-gray-500 ml-auto">{filtered.length} แบบบ้าน</span>
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="container mx-auto px-4 py-12">
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="bg-white rounded-2xl h-80 animate-pulse"></div>)}
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="text-center py-24 text-gray-400">
                        <Building2 size={60} className="mx-auto mb-4 opacity-20" />
                        <p className="text-xl font-medium">ไม่พบแบบบ้านที่ตรงกับเงื่อนไข</p>
                        <button onClick={() => { setSearch(''); setPriceRange('all'); setSortBy('default'); }} className="mt-4 text-blue-600 underline text-sm">ล้างตัวกรอง</button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtered.map((house, i) => (
                            <Link key={i} to={`/house-model/${house.id}`} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1">
                                <div className="h-52 overflow-hidden relative">
                                    <img src={house.image_url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=80'} alt={house.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    {house.price && <div className="absolute top-3 right-3 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">{Number(house.price).toLocaleString('th-TH')} ฿</div>}
                                </div>
                                <div className="p-5">
                                    <h3 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-blue-600 transition-colors">{house.name}</h3>
                                    <p className="text-gray-500 text-sm line-clamp-2 mb-4">{house.description}</p>
                                    <div className="flex items-center gap-4 text-gray-500 text-xs">
                                        {house.bedrooms && <span className="flex items-center gap-1"><BedDouble size={13} />{house.bedrooms} ห้องนอน</span>}
                                        {house.bathrooms && <span className="flex items-center gap-1"><Bath size={13} />{house.bathrooms} ห้องน้ำ</span>}
                                        {house.area && <span className="flex items-center gap-1"><Maximize size={13} />{house.area} ตร.ม.</span>}
                                    </div>
                                    <button className="mt-4 w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors">
                                        ดูรายละเอียด →
                                    </button>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default HouseCatalogPage;
