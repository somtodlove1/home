import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Users, FileText, ClipboardList, Building2, ArrowRight, Settings, TrendingUp, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const statusMap = {
    pending: { label: 'รอดำเนินการ', color: 'bg-amber-100 text-amber-700', icon: Clock },
    in_progress: { label: 'กำลังดำเนินการ', color: 'bg-blue-100 text-blue-700', icon: TrendingUp },
    completed: { label: 'เสร็จสิ้น', color: 'bg-green-100 text-green-700', icon: CheckCircle2 },
    cancelled: { label: 'ยกเลิก', color: 'bg-red-100 text-red-700', icon: AlertCircle },
};

const AdminDashboard = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const [stats, setStats] = useState({ totalUsers: 0, totalRequests: 0, pendingRequests: 0 });
    const [houses, setHouses] = useState([]);
    const [recentRequests, setRecentRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAll = async () => {
            try {
                const [statsRes, housesRes, requestsRes] = await Promise.allSettled([
                    axios.get(`${API}/users/stats`),
                    axios.get(`${API}/houses`),
                    axios.get(`${API}/requests`),
                ]);
                if (statsRes.status === 'fulfilled') setStats(statsRes.value.data.data);
                if (housesRes.status === 'fulfilled') setHouses(housesRes.value.data.data || []);
                if (requestsRes.status === 'fulfilled') {
                    const all = requestsRes.value.data.data || [];
                    setRecentRequests(all.slice(0, 5));
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAll();
    }, []);

    const statCards = [
        { label: 'แบบบ้านทั้งหมด', value: houses.length, icon: Building2, color: 'from-blue-500 to-blue-700', lightColor: 'bg-blue-50 text-blue-600' },
        { label: 'ผู้ใช้ในระบบ', value: stats.totalUsers, icon: Users, color: 'from-emerald-500 to-emerald-700', lightColor: 'bg-emerald-50 text-emerald-600' },
        { label: 'คำขอบริการทั้งหมด', value: stats.totalRequests, icon: FileText, color: 'from-orange-500 to-orange-700', lightColor: 'bg-orange-50 text-orange-600' },
        { label: 'รอดำเนินการ', value: stats.pendingRequests, icon: ClipboardList, color: 'from-purple-500 to-purple-700', lightColor: 'bg-purple-50 text-purple-600' },
    ];

    return (
        <div className="space-y-8">

            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-800 rounded-3xl p-8 md:p-10 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-400/10 rounded-full -ml-10 -mb-10"></div>
                <div className="relative z-10">
                    <p className="text-blue-300 text-sm font-medium mb-1">ยินดีต้อนรับกลับมา 👋</p>
                    <h2 className="text-2xl md:text-3xl font-black mb-2">{user?.email || 'Admin'}</h2>
                    <p className="text-slate-300 text-sm max-w-lg">
                        นี่คือหน้า Dashboard สำหรับจัดการเว็บไซต์ สิทธิทองคำดี ก่อสร้าง
                        คุณสามารถจัดการเนื้อหา แบบบ้าน คำขอบริการ และผู้ใช้ได้จากเมนูทางด้านซ้าย
                    </p>
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <div key={index} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 duration-200">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.lightColor}`}>
                                    <Icon size={22} />
                                </div>
                                <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                                    <TrendingUp size={12} className="text-white" />
                                </div>
                            </div>
                            <p className="text-3xl font-black text-slate-900 mb-1">{loading ? '...' : stat.value}</p>
                            <p className="text-sm text-slate-500">{stat.label}</p>
                        </div>
                    );
                })}
            </div>

            {/* Content Row: Recent Requests + Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Recent Requests (2/3 width) */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="flex items-center justify-between p-6 pb-4 border-b border-slate-100">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-8 bg-orange-500 rounded-full"></div>
                            <h3 className="text-lg font-bold text-slate-900">คำขอบริการล่าสุด</h3>
                        </div>
                        <Link to="/admin/requests" className="text-sm text-blue-600 font-semibold hover:underline flex items-center gap-1">
                            ดูทั้งหมด <ArrowRight size={14} />
                        </Link>
                    </div>

                    {recentRequests.length === 0 ? (
                        <div className="p-10 text-center text-slate-400">
                            <ClipboardList size={40} className="mx-auto mb-3 opacity-30" />
                            <p className="font-medium">ยังไม่มีคำขอบริการ</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-50">
                            {recentRequests.map((req, idx) => {
                                const st = statusMap[req.status] || statusMap.pending;
                                const StIcon = st.icon;
                                return (
                                    <div key={idx} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50 transition-colors">
                                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${st.color} flex-shrink-0`}>
                                            <StIcon size={16} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold text-slate-800 truncate">{req.name || 'ไม่ระบุชื่อ'}</p>
                                            <p className="text-xs text-slate-400 truncate">{req.phone} • {req.request_type || 'ทั่วไป'}</p>
                                        </div>
                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${st.color}`}>
                                            {st.label}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Quick Actions (1/3 width) */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-1.5 h-8 bg-blue-600 rounded-full"></div>
                        <h3 className="text-lg font-bold text-slate-900">เมนูด่วน</h3>
                    </div>
                    <div className="space-y-3">
                        <QuickLink to="/admin/requests" icon={ClipboardList} label="คำขอบริการ" desc="ดูและจัดการคำขอ" hoverColor="amber" />
                        <QuickLink to="/admin/houses" icon={Building2} label="จัดการแบบบ้าน" desc="เพิ่ม แก้ไข ลบ" hoverColor="blue" />
                        <QuickLink to="/admin/users" icon={Users} label="จัดการผู้ใช้" desc="ดูและจัดการสมาชิก" hoverColor="emerald" />
                        <QuickLink to="/admin/about" icon={Settings} label="จัดการเนื้อหาเว็บ" desc="แก้ไข Home, About, Contact" hoverColor="purple" />
                        <div className="pt-3 border-t border-slate-100">
                            <Link to="/" className="flex items-center gap-3 p-3 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-all text-sm font-medium">
                                <ArrowRight size={16} className="rotate-180" />
                                กลับหน้าเว็บ
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

const QuickLink = ({ to, icon: Icon, label, desc, hoverColor }) => (
    <Link to={to} className={`group flex items-center gap-3 p-3 bg-slate-50 rounded-xl hover:bg-${hoverColor}-50 border border-transparent hover:border-${hoverColor}-200 transition-all`}>
        <div className={`w-10 h-10 bg-${hoverColor}-100 text-${hoverColor}-700 rounded-xl flex items-center justify-center group-hover:bg-${hoverColor}-600 group-hover:text-white transition-all flex-shrink-0`}>
            <Icon size={18} />
        </div>
        <div className="flex-1 min-w-0">
            <p className="font-bold text-slate-800 text-sm">{label}</p>
            <p className="text-[10px] text-slate-400">{desc}</p>
        </div>
        <ArrowRight size={14} className="text-slate-300 flex-shrink-0" />
    </Link>
);

export default AdminDashboard;
