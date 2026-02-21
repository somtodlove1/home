import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/home/Navbar';
import Footer from '../components/home/Footer';
import { ChevronRight, ClipboardList, Clock, TrendingUp, CheckCircle2, XCircle, Package } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const statusConfig = {
    pending: { label: 'รอดำเนินการ', color: 'bg-amber-100 text-amber-700 border border-amber-200', icon: Clock, step: 1 },
    in_progress: { label: 'กำลังดำเนินการ', color: 'bg-blue-100 text-blue-700 border border-blue-200', icon: TrendingUp, step: 2 },
    completed: { label: 'เสร็จสิ้น', color: 'bg-green-100 text-green-700 border border-green-200', icon: CheckCircle2, step: 3 },
    cancelled: { label: 'ยกเลิก', color: 'bg-red-100 text-red-700 border border-red-200', icon: XCircle, step: -1 },
};

const ProgressBar = ({ status }) => {
    const steps = ['ส่งคำขอ', 'กำลังดำเนินการ', 'เสร็จสิ้น'];
    const currentStep = statusConfig[status]?.step ?? 0;
    if (status === 'cancelled') return (
        <div className="flex items-center gap-2 py-2">
            <XCircle size={16} className="text-red-500" />
            <span className="text-sm text-red-600 font-medium">คำขอนี้ถูกยกเลิก</span>
        </div>
    );
    return (
        <div className="flex items-center gap-0 mt-3">
            {steps.map((step, i) => (
                <React.Fragment key={i}>
                    <div className="flex flex-col items-center">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${i + 1 <= currentStep ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'}`}>
                            {i + 1 <= currentStep ? '✓' : i + 1}
                        </div>
                        <span className={`text-[10px] mt-1 text-center max-w-[60px] ${i + 1 <= currentStep ? 'text-blue-600 font-semibold' : 'text-gray-400'}`}>{step}</span>
                    </div>
                    {i < steps.length - 1 && <div className={`flex-1 h-1 mx-1 rounded-full mb-4 ${i + 1 < currentStep ? 'bg-blue-600' : 'bg-gray-200'}`}></div>}
                </React.Fragment>
            ))}
        </div>
    );
};

const MyRequestsPage = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [phone, setPhone] = useState('');
    const [searched, setSearched] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSearched(false);
        try {
            const res = await axios.get(`${API}/requests`);
            const all = res.data.data || [];
            const myReqs = all.filter(r => r.phone === phone || r.email === user?.email);
            setRequests(myReqs);
            setSearched(true);
        } catch {
            setRequests([]);
        } finally {
            setLoading(false);
        }
    };

    // If user is logged in, try auto-loading by email
    useEffect(() => {
        if (user?.email) {
            setLoading(true);
            axios.get(`${API}/requests`).then(res => {
                const all = res.data.data || [];
                setRequests(all.filter(r => r.email === user.email));
                setSearched(true);
            }).catch(() => { }).finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    return (
        <div className="font-sans bg-gray-50 min-h-screen">
            <Navbar />

            <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-800 text-white py-16 pt-36">
                <div className="container mx-auto px-4 text-center">
                    <div className="flex items-center justify-center gap-2 text-blue-300 text-sm mb-3">
                        <Link to="/" className="hover:text-white">หน้าแรก</Link> <ChevronRight size={14} /> <span>ติดตามคำขอ</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold mb-3">📦 ติดตามสถานะคำขอ</h1>
                    <p className="text-blue-200 text-lg">ตรวจสอบความคืบหน้าของงานบริการ</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12 max-w-3xl">

                {/* Search by Phone */}
                {!user?.email && (
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
                        <h2 className="font-bold text-gray-800 mb-4">ค้นหาคำขอด้วยเบอร์โทร</h2>
                        <form onSubmit={handleSearch} className="flex gap-3">
                            <input
                                value={phone}
                                onChange={e => setPhone(e.target.value)}
                                placeholder="เบอร์โทรที่ใช้สมัคร เช่น 094-507-6062"
                                className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                            <button type="submit" className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition">ค้นหา</button>
                        </form>
                    </div>
                )}

                {/* Results */}
                {loading ? (
                    <div className="space-y-4">
                        {[1, 2].map(i => <div key={i} className="bg-white rounded-2xl h-40 animate-pulse border border-gray-100"></div>)}
                    </div>
                ) : searched && requests.length === 0 ? (
                    <div className="text-center py-16 text-gray-400">
                        <Package size={60} className="mx-auto mb-4 opacity-20" />
                        <p className="text-xl font-medium">ไม่พบคำขอบริการ</p>
                        <p className="text-sm mt-2">ยังไม่เคยส่งคำขอบริการ หรือข้อมูลไม่ตรงกัน</p>
                        <Link to="/contact" className="mt-5 inline-block bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700">ส่งคำขอบริการ →</Link>
                    </div>
                ) : (
                    <div className="space-y-5">
                        {requests.map((req, i) => {
                            const st = statusConfig[req.status] || statusConfig.pending;
                            const Icon = st.icon;
                            return (
                                <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <p className="text-xs text-gray-400 mb-1">คำขอ #REQ{String(req.id).padStart(4, '0')}</p>
                                            <h3 className="font-bold text-gray-900">{req.name}</h3>
                                            <p className="text-sm text-gray-500">{req.request_type || 'บริการทั่วไป'} • {req.phone}</p>
                                        </div>
                                        <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${st.color}`}>
                                            <Icon size={12} /> {st.label}
                                        </span>
                                    </div>

                                    <ProgressBar status={req.status} />

                                    {req.description && (
                                        <p className="mt-4 text-sm text-gray-500 bg-gray-50 rounded-xl p-3 border border-gray-100 line-clamp-2">
                                            📝 {req.description}
                                        </p>
                                    )}
                                    {req.admin_note && (
                                        <p className="mt-3 text-sm text-blue-700 bg-blue-50 rounded-xl p-3 border border-blue-100">
                                            💬 หมายเหตุจากทีมงาน: {req.admin_note}
                                        </p>
                                    )}

                                    <p className="text-xs text-gray-300 mt-3">
                                        {req.created_at ? new Date(req.created_at).toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' }) : ''}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                )}

                {!user && !searched && (
                    <div className="text-center mt-12">
                        <p className="text-gray-400 text-sm mb-3">หรือเข้าสู่ระบบเพื่อดูคำขอทั้งหมดของคุณ</p>
                        <Link to="/login" className="text-blue-600 font-semibold underline text-sm">เข้าสู่ระบบ →</Link>
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default MyRequestsPage;
