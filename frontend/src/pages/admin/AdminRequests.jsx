import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Clock, CheckCircle, XCircle, AlertCircle, Eye, Trash2, X, MessageSquare } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const statusConfig = {
    pending: { label: 'รอดำเนินการ', color: 'bg-amber-100 text-amber-700', icon: Clock },
    in_progress: { label: 'กำลังดำเนินการ', color: 'bg-blue-100 text-blue-700', icon: AlertCircle },
    completed: { label: 'เสร็จสิ้น', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
    cancelled: { label: 'ยกเลิก', color: 'bg-red-100 text-red-700', icon: XCircle },
};

const typeLabels = {
    evaluation: 'ประเมินราคา',
    renovation: 'รีโนเวท',
    construction: 'ก่อสร้าง',
};

const AdminRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [selected, setSelected] = useState(null);

    useEffect(() => { fetchRequests(); }, []);

    const fetchRequests = async () => {
        try {
            const res = await axios.get(`${API}/requests`);
            setRequests(res.data.data || []);
        } catch {
            setRequests([]);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await axios.put(`${API}/requests/${id}/status`, { status });
            fetchRequests();
            if (selected?.id === id) setSelected({ ...selected, status });
        } catch {
            alert('อัปเดตไม่สำเร็จ');
        }
    };

    const deleteRequest = async (id) => {
        if (!window.confirm('ยืนยันการลบคำขอนี้?')) return;
        try {
            await axios.delete(`${API}/requests/${id}`);
            fetchRequests();
            if (selected?.id === id) setSelected(null);
        } catch {
            alert('ลบไม่สำเร็จ');
        }
    };

    const filtered = filter === 'all' ? requests : requests.filter(r => r.status === filter);

    const countByStatus = (s) => requests.filter(r => r.status === s).length;

    return (
        <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { key: 'all', label: 'ทั้งหมด', count: requests.length, color: 'bg-slate-900 text-white' },
                    { key: 'pending', label: 'รอดำเนินการ', count: countByStatus('pending'), color: 'bg-amber-50 text-amber-700 border border-amber-200' },
                    { key: 'in_progress', label: 'กำลังดำเนินการ', count: countByStatus('in_progress'), color: 'bg-blue-50 text-blue-700 border border-blue-200' },
                    { key: 'completed', label: 'เสร็จสิ้น', count: countByStatus('completed'), color: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
                ].map(item => (
                    <button
                        key={item.key}
                        onClick={() => setFilter(item.key)}
                        className={`p-5 rounded-2xl text-left transition-all ${filter === item.key ? 'ring-2 ring-blue-500 ring-offset-2' : ''} ${item.color}`}
                    >
                        <p className="text-3xl font-black">{item.count}</p>
                        <p className="text-sm font-medium opacity-80 mt-1">{item.label}</p>
                    </button>
                ))}
            </div>

            {/* Table */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="p-20 text-center text-slate-400">กำลังโหลด...</div>
                    ) : filtered.length === 0 ? (
                        <div className="p-20 text-center">
                            <MessageSquare size={48} className="mx-auto text-slate-300 mb-4" />
                            <p className="text-slate-500 font-bold">ยังไม่มีคำขอบริการ</p>
                            <p className="text-slate-400 text-sm mt-1">เมื่อลูกค้าส่งฟอร์มจากหน้าเว็บ จะแสดงที่นี่</p>
                        </div>
                    ) : (
                        <table className="w-full">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-100">
                                    <th className="text-left px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">ชื่อ</th>
                                    <th className="text-left px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">ประเภท</th>
                                    <th className="text-left px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">เบอร์โทร</th>
                                    <th className="text-left px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">สถานะ</th>
                                    <th className="text-left px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">วันที่</th>
                                    <th className="px-6 py-4"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(req => {
                                    const sc = statusConfig[req.status] || statusConfig.pending;
                                    const StatusIcon = sc.icon;
                                    return (
                                        <tr key={req.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <p className="font-bold text-slate-800">{req.name}</p>
                                                <p className="text-xs text-slate-400">{req.email}</p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-sm text-slate-600">{typeLabels[req.request_type] || req.request_type || '-'}</span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">{req.phone || '-'}</td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${sc.color}`}>
                                                    <StatusIcon size={12} />
                                                    {sc.label}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-400">
                                                {req.created_at ? new Date(req.created_at).toLocaleDateString('th-TH') : '-'}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex gap-2 justify-end">
                                                    <button onClick={() => setSelected(req)} className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-blue-100 text-slate-500 hover:text-blue-600"><Eye size={14} /></button>
                                                    <button onClick={() => deleteRequest(req.id)} className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-red-100 text-slate-500 hover:text-red-600"><Trash2 size={14} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* ==================== Detail Modal ==================== */}
            {selected && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
                    <div className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-8" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-black text-slate-900">รายละเอียดคำขอ #{selected.id}</h2>
                            <button onClick={() => setSelected(null)} className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center hover:bg-slate-200"><X size={18} /></button>
                        </div>

                        <div className="space-y-4">
                            <InfoRow label="ชื่อ" value={selected.name} />
                            <InfoRow label="เบอร์โทร" value={selected.phone} />
                            <InfoRow label="Email" value={selected.email} />
                            <InfoRow label="LINE ID" value={selected.line_id} />
                            <InfoRow label="ที่อยู่" value={selected.address} />
                            <InfoRow label="โครงการ" value={selected.project} />
                            <InfoRow label="โซน" value={selected.zone} />
                            <InfoRow label="ประเภทบริการ" value={typeLabels[selected.request_type] || selected.request_type} />
                            <InfoRow label="รายละเอียด" value={selected.description} />
                        </div>

                        {/* Status Actions */}
                        <div className="mt-8 pt-6 border-t border-slate-100">
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">เปลี่ยนสถานะ</p>
                            <div className="flex flex-wrap gap-2">
                                {Object.entries(statusConfig).map(([key, cfg]) => (
                                    <button
                                        key={key}
                                        onClick={() => updateStatus(selected.id, key)}
                                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${selected.status === key ? 'ring-2 ring-offset-1 ring-blue-500' : ''
                                            } ${cfg.color}`}
                                    >
                                        {cfg.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const InfoRow = ({ label, value }) => (
    <div className="flex justify-between items-start gap-4">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap pt-1">{label}</span>
        <span className="text-sm text-slate-800 text-right">{value || '-'}</span>
    </div>
);

export default AdminRequests;
